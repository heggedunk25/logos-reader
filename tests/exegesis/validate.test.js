import { describe, it, expect } from "vitest";
import { validateExegesis } from "../../src/lib/validate.js";

const refs = new Set(["LEX:G1510", "COM:calvin-jn-1.1", "ANCHOR:nicene", "MORPH:43001001-3"]);
const claim = (text, type, r) => ({ text, type, refs: r });
const out = (sections) => ({ passage: "John 1:1", sections });

describe("validateExegesis", () => {
  it("passes a fully cited output", () => {
    const o = out([{ heading: "Grammatical Analysis", claims: [claim("ἦν is imperfect", "lexical", ["LEX:G1510"])] },
                   { heading: "Interpretive Synthesis", claims: [claim("The Word is eternal", "interpretive", ["COM:calvin-jn-1.1"])] }]);
    expect(validateExegesis(o, refs).ok).toBe(true);
  });

  it("rejects uncited claims", () => {
    const o = out([{ heading: "Interpretive Synthesis", claims: [claim("uncited", "interpretive", [])] }]);
    const r = validateExegesis(o, refs);
    expect(r.ok).toBe(false);
    expect(r.errors[0]).toMatch(/Uncited/);
  });

  it("rejects hallucinated citations", () => {
    const o = out([{ heading: "Interpretive Synthesis", claims: [claim("x", "interpretive", ["COM:made-up-source"])] }]);
    expect(validateExegesis(o, refs).errors.some(e => e.includes("Hallucinated"))).toBe(true);
  });

  it("rejects interpretive claims citing only lexical sources", () => {
    const o = out([{ heading: "Interpretive Synthesis", claims: [claim("x", "interpretive", ["LEX:G1510"])] }]);
    expect(validateExegesis(o, refs).errors.some(e => e.includes("non-interpretive"))).toBe(true);
  });

  it("rejects interpretive synthesis from an empty corpus", () => {
    const lexOnly = new Set(["LEX:G1510"]);
    const o = out([{ heading: "Interpretive Synthesis", claims: [claim("x", "interpretive", ["LEX:G1510"]) ] }]);
    expect(validateExegesis(o, lexOnly).errors.some(e => e.includes("empty corpus"))).toBe(true);
  });
});
