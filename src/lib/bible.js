// src/lib/bible.js — chapter/text data access
// See docs/data-layer.md for the schema this targets.
import { supabase } from "./supabase.js";
import { fetchLicensed, isLicensed } from "./licensed.js";

/**
 * Load a chapter with primary + parallel translations and (optionally)
 * tagged original-language words for study mode.
 */
export async function getChapter(bookOsis, chapter, opts) {
  const { primary, parallels = [], includeOriginal = false } = opts;

  const { data: verses, error } = await supabase
    .from("verses")
    .select("id, verse, books!inner(osis_id, name)")
    .eq("books.osis_id", bookOsis)
    .eq("chapter", chapter)
    .order("verse");
  if (error) throw error;
  const verseIds = verses.map((v) => v.id);

  const requested = [primary, ...parallels];
  const stored = requested.filter((t) => !isLicensed(t));
  const licensed = requested.filter((t) => isLicensed(t));

  const { data: texts } = await supabase
    .from("translation_verses")
    .select("translation_id, verse_id, text")
    .in("translation_id", stored)
    .in("verse_id", verseIds);

  const licensedTexts = Object.fromEntries(
    await Promise.all(
      licensed.map(async (id) => [id, await fetchLicensed(id, bookOsis, chapter)])
    )
  );

  let words = null;
  if (includeOriginal) {
    const { data } = await supabase
      .from("verse_words")
      .select("verse_id, position, surface, strongs, morph, gloss")
      .in("verse_id", verseIds)
      .order("position");
    words = data;
  }

  return verses.map((v) => ({
    verse: v.verse,
    verseId: v.id,
    texts: Object.fromEntries(
      requested.map((t) => [
        t,
        isLicensed(t)
          ? licensedTexts[t]?.[v.verse] ?? null
          : texts.find((x) => x.translation_id === t && x.verse_id === v.id)?.text ?? null,
      ])
    ),
    words: words?.filter((w) => w.verse_id === v.id) ?? null,
  }));
}

export async function getLexiconEntry(strongs) {
  const { data, error } = await supabase
    .from("lexicon").select("*").eq("strongs", strongs).single();
  if (error) throw error;
  return data;
}

export async function getCommentary(verseStart, verseEnd, { eras, traditions }) {
  const { data, error } = await supabase
    .from("commentary_chunks")
    .select("content, verse_start, verse_end, commentary_sources!inner(author, work, year_approx, era, tradition)")
    .lte("verse_start", verseEnd)
    .gte("verse_end", verseStart)
    .in("commentary_sources.era", eras)
    .in("commentary_sources.tradition", traditions);
  if (error) throw error;
  return data;
}
