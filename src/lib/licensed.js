// src/lib/licensed.js — licensed-translation API adapters
// IMPORTANT: route these through a server (Supabase Edge Function / API route)
// in production so API keys never ship to the client, and respect each
// provider's caching limits. Client-side here only for prototype clarity.

const LICENSED = new Set(["NLT", "ESV"]);
export const isLicensed = (id) => LICENSED.has(id);

const cache = new Map(); // key: `${id}:${book}:${ch}` → { [verse]: text }

export async function fetchLicensed(id, bookOsis, chapter) {
  const key = `${id}:${bookOsis}:${chapter}`;
  if (cache.has(key)) return cache.get(key);

  let result;
  switch (id) {
    case "NLT": {
      // Tyndale NLT API — https://api.nlt.to (free dev key; commercial terms for launch)
      const r = await fetch(
        `https://api.nlt.to/api/passages?ref=${bookOsis}.${chapter}&version=NLT&key=${import.meta.env.VITE_NLT_KEY ?? ""}`
      );
      result = parseNltHtml(await r.text());
      break;
    }
    case "ESV": {
      // Crossway ESV API — https://api.esv.org
      const r = await fetch(
        `https://api.esv.org/v3/passage/text/?q=${bookOsis}+${chapter}&include-verse-numbers=true&include-footnotes=false`,
        { headers: { Authorization: `Token ${import.meta.env.VITE_ESV_KEY ?? ""}` } }
      );
      const json = await r.json();
      result = parseEsvText(json.passages?.[0] ?? "");
      break;
    }
    default:
      throw new Error(`No adapter for licensed translation ${id}`);
  }

  cache.set(key, result);
  return result;
}

function parseNltHtml(html) {
  // NLT API returns HTML; extract verse-number → text map.
  const out = {};
  const re = /<verse_number[^>]*>(\d+)<\/verse_number>([\s\S]*?)(?=<verse_number|$)/g;
  let m;
  while ((m = re.exec(html))) out[+m[1]] = m[2].replace(/<[^>]+>/g, "").trim();
  return out;
}

function parseEsvText(text) {
  const out = {};
  const re = /\[(\d+)\]\s*([^[]*)/g;
  let m;
  while ((m = re.exec(text))) out[+m[1]] = m[2].trim();
  return out;
}
