# Bible App — Data Layer Architecture

Stack: **Supabase (Postgres + pgvector)** · TypeScript data-access layer · licensed-text API adapters

---

## 1. Postgres Schema

```sql
-- ============ CANON STRUCTURE ============
create table books (
  id          smallint primary key,          -- 1=Genesis … 66=Revelation
  name        text not null,                 -- "John"
  osis_id     text not null unique,          -- "John" (OSIS standard IDs)
  testament   char(2) not null check (testament in ('OT','NT')),
  chapters    smallint not null,
  greek_title text                           -- "ΚΑΤΑ ΙΩΑΝΝΗΝ"
);

create table verses (
  id        int primary key,                 -- deterministic: book*1e6 + chap*1e3 + verse
  book_id   smallint references books(id),
  chapter   smallint not null,
  verse     smallint not null,
  unique (book_id, chapter, verse)
);

-- ============ TRANSLATIONS ============
create table translations (
  id        text primary key,                -- 'KJV','WEB','NLT','SBLGNT','WLC'
  name      text not null,
  language  text not null,                   -- 'en','grc','hbo'
  licensed  boolean default false,           -- true → text not stored, fetched via API
  api_provider text                          -- 'tyndale','crossway', null
);

create table translation_verses (
  translation_id text references translations(id),
  verse_id       int references verses(id),
  text           text not null,
  primary key (translation_id, verse_id)
);
-- Licensed translations (NLT, ESV) have NO rows here.
-- Their text is fetched at runtime and cached per license terms (see §4).

-- ============ ORIGINAL-LANGUAGE TAGGING ============
create table lexicon (
  strongs   text primary key,                -- 'G3056','H7225'
  lemma     text not null,                   -- 'λόγος'
  translit  text not null,                   -- 'logos'
  pos       text,                            -- part of speech
  gloss     text,                            -- short gloss
  definition text,                           -- full entry (Strong's/Thayer/BDB)
  occurrences int
);

create table verse_words (
  id        bigserial primary key,
  verse_id  int references verses(id),
  position  smallint not null,               -- word order in verse
  surface   text not null,                   -- 'Λόγος,' as printed
  lemma     text,
  strongs   text references lexicon(strongs),
  morph     text,                            -- 'N-NSM' (Robinson) / OSHB parsing
  gloss     text,                            -- contextual English gloss
  unique (verse_id, position)
);

-- ============ COMMENTARY CORPUS (the AI's citable universe) ============
create table commentary_sources (
  id          serial primary key,
  author      text not null,                 -- 'John Chrysostom'
  work        text not null,                 -- 'Homilies on John'
  year_approx smallint,                      -- 390
  era         text not null check (era in
    ('fathers','medieval','reformers','earlyprot','modern')),
  tradition   text not null,                 -- 'patristic','reformed','dominican',…
  subtradition text,                         -- 'puritan','franciscan', optional depth
  license     text default 'public_domain'
);

create table commentary_chunks (
  id          bigserial primary key,
  source_id   int references commentary_sources(id),
  verse_start int references verses(id),     -- passage range the chunk addresses
  verse_end   int references verses(id),
  content     text not null,
  embedding   vector(1024)                   -- pgvector, voyage-3 embeddings
);
create index on commentary_chunks using hnsw (embedding vector_cosine_ops);
create index on commentary_chunks (verse_start, verse_end);

-- Doctrinal anchor documents — highest-priority retrieval tier
create table anchor_documents (
  id        serial primary key,
  name      text not null,                   -- 'Nicene Creed','Westminster Confession'
  tradition text,                            -- null = ecumenical
  content   text not null,
  embedding vector(1024)
);

-- ============ USER DATA ============
create table profiles (
  user_id   uuid primary key references auth.users(id),
  primary_translation text references translations(id) default 'NLT',
  last_mode text default 'read',
  last_book smallint, last_chapter smallint,
  commentary_eras  text[] default array['fathers','medieval','reformers','earlyprot','modern'],
  commentary_trads text[],                   -- null = all
  denominational_lens text                   -- optional AI lens
);

create table notes (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid references auth.users(id),
  verse_start int references verses(id),
  verse_end   int,
  strongs_ref text references lexicon(strongs),  -- word-anchored notes
  body        jsonb not null,                -- TipTap JSON document
  tags        text[] default '{}',
  created_at  timestamptz default now(),
  updated_at  timestamptz default now()
);
create index on notes (user_id, verse_start);
create index on notes using gin (tags);

-- Backlinks: verse references inside a note body, extracted on save
create table note_refs (
  note_id  uuid references notes(id) on delete cascade,
  verse_id int references verses(id),
  primary key (note_id, verse_id)
);

create table highlights (
  user_id  uuid references auth.users(id),
  verse_id int references verses(id),
  color    text not null,
  primary key (user_id, verse_id)
);

create table study_sessions (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid references auth.users(id),
  passage    int4range,                      -- verse_id range
  exegesis   jsonb,                          -- full AI output w/ citations
  filters    jsonb,                          -- era/tradition scope used
  created_at timestamptz default now()
);

-- Row Level Security on all user tables
alter table notes enable row level security;
create policy "own notes" on notes using (auth.uid() = user_id);
-- (same pattern for highlights, study_sessions, profiles)
```

---

## 2. TypeScript Data-Access Layer

```typescript
// lib/bible.ts
import { supabase } from "./supabase";
import { fetchLicensed } from "./licensed";   // §4

export interface ChapterPayload {
  book: string; chapter: number;
  verses: {
    verse: number;
    primary: string;                          // primary translation text
    parallels: Record<string, string>;        // secondary translations
    words?: TaggedWord[];                     // Greek/Hebrew (study mode)
  }[];
}

export async function getChapter(
  bookOsis: string,
  chapter: number,
  opts: {
    primary: string;                          // 'NLT'
    parallels?: string[];                     // ['KJV','YLT']
    includeOriginal?: boolean;                // study mode
  }
): Promise<ChapterPayload> {
  // 1. Resolve verse ids for the chapter
  const { data: verses } = await supabase
    .from("verses")
    .select("id, verse, books!inner(osis_id)")
    .eq("books.osis_id", bookOsis)
    .eq("chapter", chapter)
    .order("verse");

  const verseIds = verses!.map(v => v.id);

  // 2. Split requested translations: stored vs licensed
  const requested = [opts.primary, ...(opts.parallels ?? [])];
  const { data: meta } = await supabase
    .from("translations").select("id, licensed").in("id", requested);

  const stored   = meta!.filter(t => !t.licensed).map(t => t.id);
  const licensed = meta!.filter(t =>  t.licensed).map(t => t.id);

  // 3. Stored texts: one query
  const { data: texts } = await supabase
    .from("translation_verses")
    .select("translation_id, verse_id, text")
    .in("translation_id", stored)
    .in("verse_id", verseIds);

  // 4. Licensed texts: API adapters w/ edge cache
  const licensedTexts = await Promise.all(
    licensed.map(id => fetchLicensed(id, bookOsis, chapter))
  );

  // 5. Original-language words (study mode only)
  const words = opts.includeOriginal
    ? await supabase.from("verse_words")
        .select("verse_id, position, surface, strongs, morph, gloss")
        .in("verse_id", verseIds).order("position")
    : null;

  return assemble(verses!, texts!, licensedTexts, words?.data);
}

export async function getLexiconEntry(strongs: string) {
  return supabase.from("lexicon").select("*").eq("strongs", strongs).single();
}
```

---

## 3. RAG Retrieval Contract (filters → AI corpus)

The same era/tradition filters from the UI **scope the retrieval query**.
This is the mechanical enforcement of the user's chosen lens:

```typescript
// lib/exegesis.ts
export async function retrieveCorpus(
  verseStart: number, verseEnd: number,
  query: string,
  scope: { eras: string[]; traditions: string[] }
) {
  const embedding = await embed(query);       // voyage-3

  // Tier 1 — doctrinal anchors (always retrieved, ranked first)
  const anchors = await supabase.rpc("match_anchors", {
    query_embedding: embedding, match_count: 3,
  });

  // Tier 2 — commentary, RESTRICTED to the user's filter scope
  const commentary = await supabase.rpc("match_commentary", {
    query_embedding: embedding,
    v_start: verseStart, v_end: verseEnd,
    eras: scope.eras,                         -- SQL: where era = any(eras)
    traditions: scope.traditions,
    match_count: 8,
  });

  // Tier 3 — lexical/grammatical data (always in scope, not filterable)
  const words = await getVerseWords(verseStart, verseEnd);
  const lexicon = await getLexiconEntries(words.map(w => w.strongs));

  return { anchors, commentary, words, lexicon };
}
```

```sql
-- match_commentary: pgvector similarity restricted by filter scope + passage
create function match_commentary(
  query_embedding vector(1024),
  v_start int, v_end int,
  eras text[], traditions text[],
  match_count int
) returns table (content text, author text, work text, similarity float)
language sql stable as $$
  select c.content, s.author, s.work,
         1 - (c.embedding <=> query_embedding) as similarity
  from commentary_chunks c
  join commentary_sources s on s.id = c.source_id
  where s.era = any(eras)
    and s.tradition = any(traditions)
    and c.verse_start <= v_end and c.verse_end >= v_start
  order by c.embedding <=> query_embedding
  limit match_count;
$$;
```

The exegesis prompt then receives **only** this retrieved set, with the rule:
*every interpretive claim must cite a retrieved chunk by source; lexical claims
cite lexicon entries; anything uncitable is omitted.* If the filtered corpus is
empty, the compiler degrades gracefully to grammatical-lexical analysis only —
exactly what the prototype's exegesis tab now shows.

---

## 4. Licensed-Text Adapters

```typescript
// lib/licensed.ts — never store licensed text beyond cache terms
const ADAPTERS = {
  NLT: async (book: string, ch: number) => {
    const r = await fetch(
      `https://api.nlt.to/api/passages?ref=${book}.${ch}&version=NLT&key=${process.env.NLT_KEY}`
    );
    return parseNlt(await r.text());
  },
  ESV: async (book: string, ch: number) => {
    const r = await fetch(
      `https://api.esv.org/v3/passage/text/?q=${book}+${ch}`,
      { headers: { Authorization: `Token ${process.env.ESV_KEY}` } }
    );
    return (await r.json()).passages[0];
  },
};

// Edge cache (Vercel KV / Supabase edge) with TTL per provider license:
// ESV permits caching up to 500 verses; NLT terms similar. Verify per
// agreement before launch and key TTLs/limits in config, not code.
export const fetchLicensed = withCache(
  (id: string, book: string, ch: number) => ADAPTERS[id](book, ch),
  { ttl: "24h", maxVersesPerUser: providerLimit }
);
```

---

## 5. Seed Data Pipeline (one-time ETL)

| Step | Source | Target tables |
|---|---|---|
| 1 | OSIS canon metadata | `books`, `verses` (31,102 rows) |
| 2 | scrollmapper/bible_databases (KJV, WEB, ASV, YLT…) | `translation_verses` |
| 3 | MorphGNT SBLGNT (tagged Greek NT) | `verse_words`, `translations('SBLGNT')` |
| 4 | OpenScriptures Hebrew Bible (WLC + OSHB morphology) | `verse_words`, `translations('WLC')` |
| 5 | Strong's + Thayer + BDB (open editions) | `lexicon` |
| 6 | CCEL / NPNF / public-domain commentaries → chunk (~500 tokens, verse-ranged) → embed | `commentary_sources`, `commentary_chunks` |
| 7 | Creeds & confessions → embed | `anchor_documents` |

Write each step as an idempotent Node script (`scripts/seed/01_canon.ts` …) so
the corpus can be rebuilt or extended (new commentary sets, subtraditions)
without touching user data.

---

## 6. Offline Strategy (mobile)

- Public domain translations + lexicon ship as a bundled SQLite db (~50 MB
  for 4 translations + Greek NT + Strong's).
- User notes/highlights sync via Supabase realtime with last-write-wins and
  a local outbox for offline edits.
- Licensed translations and AI exegesis require connectivity (license + API
  constraints); Read mode falls back to a public domain primary offline.
