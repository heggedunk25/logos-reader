// src/lib/validate.js — the third lock: code-level citation enforcement.
// The prompt asks; this verifies. No unvalidated synthesis reaches the user.

export function validateExegesis(output, providedRefs) {
  const errors = [];

  if (!output?.sections?.length) {
    return { ok: false, errors: ["Malformed output: no sections"] };
  }

  for (const section of output.sections) {
    for (const claim of section.claims ?? []) {
      // 1. Every claim must carry refs
      if (!claim.refs || claim.refs.length === 0) {
        errors.push(`Uncited claim: "${String(claim.text).slice(0, 60)}…"`);
        continue;
      }
      // 2. Refs must exist in the payload — no hallucinated citations
      for (const ref of claim.refs) {
        if (!providedRefs.has(ref)) errors.push(`Hallucinated citation ${ref}`);
      }
      // 3. Claim-type ↔ ref-type agreement
      if (
        claim.type === "interpretive" &&
        !claim.refs.some((r) => r.startsWith("COM:") || r.startsWith("ANCHOR:"))
      ) {
        errors.push(
          `Interpretive claim cites only non-interpretive sources: "${String(claim.text).slice(0, 50)}…"`
        );
      }
      if (claim.type === "textual" && !claim.refs.some((r) => r.startsWith("TEXT:"))) {
        errors.push(`Textual claim without apparatus citation`);
      }
    }
  }

  // 4. Empty-corpus rule
  const hasInterpretiveCorpus = [...providedRefs].some(
    (r) => r.startsWith("COM:") || r.startsWith("ANCHOR:")
  );
  if (
    !hasInterpretiveCorpus &&
    output.sections.some((s) => s.heading === "Interpretive Synthesis")
  ) {
    errors.push("Interpretive synthesis produced from empty corpus");
  }

  return errors.length ? { ok: false, errors } : { ok: true, errors: [] };
}
