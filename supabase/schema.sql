-- Logos Reader — initial schema
-- Run via: supabase db push  (or psql)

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
