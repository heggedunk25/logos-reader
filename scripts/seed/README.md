# Seed Pipeline

Idempotent ETL scripts — run in order. See docs/data-layer.md §5.

1. `01_canon.ts`    — OSIS canon → books, verses (31,102 rows)
2. `02_texts.ts`    — scrollmapper/bible_databases → translation_verses (KJV, WEB, ASV, YLT)
3. `03_morphgnt.ts` — MorphGNT SBLGNT → verse_words (Greek NT, tagged)
4. `04_oshb.ts`     — OpenScriptures Hebrew Bible → verse_words (WLC, tagged)
5. `05_lexicon.ts`  — Strong's / Thayer / BDB → lexicon
6. `06_commentary.ts` — CCEL/NPNF public-domain commentaries → chunk → embed → commentary_chunks
7. `07_anchors.ts`  — creeds & confessions → embed → anchor_documents
