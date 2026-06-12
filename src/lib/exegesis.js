// src/lib/exegesis.js — the exegetical compiler pipeline
// Retrieval → payload assembly → Claude → validation (see validate.js).
// PRODUCTION NOTE: run this server-side (Supabase Edge Function); the system
// prompt must be immutable and the Anthropic key must never reach the client.
import { supabase } from "./supabase.js";
import { validateExegesis } from "./validate.js";

import SYSTEM_PROMPT from "../../prompts/exegesis-system.txt?raw";

/** Tier 1+2+3 retrieval, scoped by the user's commentary filters. */
export async function retrieveCorpus(verseStart, verseEnd, question, scope) {
  // Tier 1 — doctrinal anchors (always retrieved)
  const { data: anchors } = await supabase.rpc("match_anchors", {
    query_text: question,
    match_count: 3,
  });

  // Tier 2 — commentary, hard-scoped in SQL by era/tradition filters
  const { data: commentary } = await supabase.rpc("match_commentary", {
    query_text: question,
    v_start: verseStart,
    v_end: verseEnd,
    eras: scope.eras,
    traditions: scope.traditions,
    match_count: 8,
  });

  // Tier 3 — lexical/grammatical (never filterable)
  const { data: words } = await supabase
    .from("verse_words")
    .select("verse_id, position, surface, strongs, morph, gloss")
    .gte("verse_id", verseStart)
    .lte("verse_id", verseEnd)
    .order("verse_id, position");

  const strongsIds = [...new Set(words?.map((w) => w.strongs).filter(Boolean))];
  const { data: lexicon } = await supabase
    .from("lexicon").select("*").in("strongs", strongsIds);

  return { anchors: anchors ?? [], commentary: commentary ?? [], words: words ?? [], lexicon: lexicon ?? [] };
}

/** Build the tagged retrieval payload the system prompt expects. */
export function buildPayload(passageRef, question, scripture, corpus, lens) {
  const lines = [];
  lines.push("═══ USER REQUEST ═══", question, `Passage in focus: ${passageRef}`,
    `Lens: ${lens ?? "none — present all traditions in corpus"}`, "");

  lines.push("═══ SCRIPTURE ═══");
  for (const [trans, text] of Object.entries(scripture))
    lines.push(`[SCRIPTURE:${trans}] ${text}`);

  lines.push("", "═══ MORPHOLOGY ═══");
  for (const w of corpus.words)
    lines.push(`[MORPH:${w.verse_id}-${w.position}] ${w.surface} — ${w.morph}, gloss "${w.gloss}"`);

  lines.push("", "═══ LEXICON ═══");
  for (const l of corpus.lexicon)
    lines.push(`[LEX:${l.strongs}] ${l.lemma} (${l.translit}) — ${l.definition}`);

  lines.push("", "═══ DOCTRINAL ANCHORS ═══");
  for (const a of corpus.anchors)
    lines.push(`[ANCHOR:${a.id}] ${a.content}`);

  lines.push("", "═══ COMMENTARY (scoped to user filters) ═══");
  for (const c of corpus.commentary)
    lines.push(`[COM:${c.id}] ${c.author}, ${c.work} (${c.year_approx}): ${c.content}`);

  return lines.join("\n");
}

/** Full pipeline: retrieve → call Claude → validate → retry once → degrade. */
export async function compileExegesis({ passageRef, verseStart, verseEnd, question, scripture, scope, lens }) {
  const corpus = await retrieveCorpus(verseStart, verseEnd, question, scope);
  const payload = buildPayload(passageRef, question, scripture, corpus, lens);
  const providedRefs = collectRefIds(corpus);

  let output = await callClaude(payload);
  let check = validateExegesis(output, providedRefs);

  if (!check.ok) {
    // One retry with errors attached
    const retryPayload = payload +
      "\n\n═══ VALIDATION ERRORS IN YOUR PREVIOUS RESPONSE — CORRECT THEM ═══\n" +
      check.errors.map((e) => `- ${e}`).join("\n");
    output = await callClaude(retryPayload);
    check = validateExegesis(output, providedRefs);
  }

  if (!check.ok) {
    // Degrade: strip all sections except grammatical analysis
    output.sections = output.sections.filter((s) => s.heading === "Grammatical Analysis");
    output.degraded = true;
    output.degradeReason = check.errors;
  }
  return output;
}

async function callClaude(userPayload) {
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1000,
      system: SYSTEM_PROMPT,
      messages: [{ role: "user", content: userPayload }],
      temperature: 0, // deterministic for exegesis
    }),
  });
  const data = await res.json();
  const text = data.content.filter((b) => b.type === "text").map((b) => b.text).join("\n");
  return JSON.parse(text.replace(/```json|```/g, "").trim());
}

function collectRefIds(corpus) {
  const refs = new Set();
  corpus.words.forEach((w) => refs.add(`MORPH:${w.verse_id}-${w.position}`));
  corpus.lexicon.forEach((l) => refs.add(`LEX:${l.strongs}`));
  corpus.anchors.forEach((a) => refs.add(`ANCHOR:${a.id}`));
  corpus.commentary.forEach((c) => refs.add(`COM:${c.id}`));
  return refs;
}
