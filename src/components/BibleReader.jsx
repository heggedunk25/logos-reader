import { useState } from "react";

/* ───────────────────────── SAMPLE DATA — John 1:1–5 ───────────────────────── */

const GREEK = {
  1: [
    { w: "Ἐν", strongs: "G1722", lemma: "ἐν", morph: "PREP", gloss: "in" },
    { w: "ἀρχῇ", strongs: "G746", lemma: "ἀρχή", morph: "N-DSF", gloss: "beginning" },
    { w: "ἦν", strongs: "G1510", lemma: "εἰμί", morph: "V-IAI-3S", gloss: "was" },
    { w: "ὁ", strongs: "G3588", lemma: "ὁ", morph: "T-NSM", gloss: "the" },
    { w: "Λόγος,", strongs: "G3056", lemma: "λόγος", morph: "N-NSM", gloss: "Word" },
    { w: "καὶ", strongs: "G2532", lemma: "καί", morph: "CONJ", gloss: "and" },
    { w: "ὁ", strongs: "G3588", lemma: "ὁ", morph: "T-NSM", gloss: "the" },
    { w: "Λόγος", strongs: "G3056", lemma: "λόγος", morph: "N-NSM", gloss: "Word" },
    { w: "ἦν", strongs: "G1510", lemma: "εἰμί", morph: "V-IAI-3S", gloss: "was" },
    { w: "πρὸς", strongs: "G4314", lemma: "πρός", morph: "PREP", gloss: "with" },
    { w: "τὸν", strongs: "G3588", lemma: "ὁ", morph: "T-ASM", gloss: "the" },
    { w: "Θεόν,", strongs: "G2316", lemma: "θεός", morph: "N-ASM", gloss: "God" },
    { w: "καὶ", strongs: "G2532", lemma: "καί", morph: "CONJ", gloss: "and" },
    { w: "Θεὸς", strongs: "G2316", lemma: "θεός", morph: "N-NSM", gloss: "God" },
    { w: "ἦν", strongs: "G1510", lemma: "εἰμί", morph: "V-IAI-3S", gloss: "was" },
    { w: "ὁ", strongs: "G3588", lemma: "ὁ", morph: "T-NSM", gloss: "the" },
    { w: "Λόγος.", strongs: "G3056", lemma: "λόγος", morph: "N-NSM", gloss: "Word" },
  ],
  2: [
    { w: "Οὗτος", strongs: "G3778", lemma: "οὗτος", morph: "D-NSM", gloss: "this one" },
    { w: "ἦν", strongs: "G1510", lemma: "εἰμί", morph: "V-IAI-3S", gloss: "was" },
    { w: "ἐν", strongs: "G1722", lemma: "ἐν", morph: "PREP", gloss: "in" },
    { w: "ἀρχῇ", strongs: "G746", lemma: "ἀρχή", morph: "N-DSF", gloss: "beginning" },
    { w: "πρὸς", strongs: "G4314", lemma: "πρός", morph: "PREP", gloss: "with" },
    { w: "τὸν", strongs: "G3588", lemma: "ὁ", morph: "T-ASM", gloss: "the" },
    { w: "Θεόν.", strongs: "G2316", lemma: "θεός", morph: "N-ASM", gloss: "God" },
  ],
  3: [
    { w: "πάντα", strongs: "G3956", lemma: "πᾶς", morph: "A-NPN", gloss: "all things" },
    { w: "δι’", strongs: "G1223", lemma: "διά", morph: "PREP", gloss: "through" },
    { w: "αὐτοῦ", strongs: "G846", lemma: "αὐτός", morph: "P-GSM", gloss: "him" },
    { w: "ἐγένετο,", strongs: "G1096", lemma: "γίνομαι", morph: "V-2ADI-3S", gloss: "came into being" },
    { w: "καὶ", strongs: "G2532", lemma: "καί", morph: "CONJ", gloss: "and" },
    { w: "χωρὶς", strongs: "G5565", lemma: "χωρίς", morph: "ADV", gloss: "apart from" },
    { w: "αὐτοῦ", strongs: "G846", lemma: "αὐτός", morph: "P-GSM", gloss: "him" },
    { w: "ἐγένετο", strongs: "G1096", lemma: "γίνομαι", morph: "V-2ADI-3S", gloss: "came into being" },
    { w: "οὐδὲ", strongs: "G3761", lemma: "οὐδέ", morph: "CONJ-N", gloss: "not even" },
    { w: "ἕν", strongs: "G1520", lemma: "εἷς", morph: "A-NSN", gloss: "one thing" },
    { w: "ὃ", strongs: "G3739", lemma: "ὅς", morph: "R-NSN", gloss: "which" },
    { w: "γέγονεν.", strongs: "G1096", lemma: "γίνομαι", morph: "V-2RAI-3S", gloss: "has come into being" },
  ],
  4: [
    { w: "ἐν", strongs: "G1722", lemma: "ἐν", morph: "PREP", gloss: "in" },
    { w: "αὐτῷ", strongs: "G846", lemma: "αὐτός", morph: "P-DSM", gloss: "him" },
    { w: "ζωὴ", strongs: "G2222", lemma: "ζωή", morph: "N-NSF", gloss: "life" },
    { w: "ἦν,", strongs: "G1510", lemma: "εἰμί", morph: "V-IAI-3S", gloss: "was" },
    { w: "καὶ", strongs: "G2532", lemma: "καί", morph: "CONJ", gloss: "and" },
    { w: "ἡ", strongs: "G3588", lemma: "ὁ", morph: "T-NSF", gloss: "the" },
    { w: "ζωὴ", strongs: "G2222", lemma: "ζωή", morph: "N-NSF", gloss: "life" },
    { w: "ἦν", strongs: "G1510", lemma: "εἰμί", morph: "V-IAI-3S", gloss: "was" },
    { w: "τὸ", strongs: "G3588", lemma: "ὁ", morph: "T-NSN", gloss: "the" },
    { w: "φῶς", strongs: "G5457", lemma: "φῶς", morph: "N-NSN", gloss: "light" },
    { w: "τῶν", strongs: "G3588", lemma: "ὁ", morph: "T-GPM", gloss: "of the" },
    { w: "ἀνθρώπων.", strongs: "G444", lemma: "ἄνθρωπος", morph: "N-GPM", gloss: "men" },
  ],
  5: [
    { w: "καὶ", strongs: "G2532", lemma: "καί", morph: "CONJ", gloss: "and" },
    { w: "τὸ", strongs: "G3588", lemma: "ὁ", morph: "T-NSN", gloss: "the" },
    { w: "φῶς", strongs: "G5457", lemma: "φῶς", morph: "N-NSN", gloss: "light" },
    { w: "ἐν", strongs: "G1722", lemma: "ἐν", morph: "PREP", gloss: "in" },
    { w: "τῇ", strongs: "G3588", lemma: "ὁ", morph: "T-DSF", gloss: "the" },
    { w: "σκοτίᾳ", strongs: "G4653", lemma: "σκοτία", morph: "N-DSF", gloss: "darkness" },
    { w: "φαίνει,", strongs: "G5316", lemma: "φαίνω", morph: "V-PAI-3S", gloss: "shines" },
    { w: "καὶ", strongs: "G2532", lemma: "καί", morph: "CONJ", gloss: "and" },
    { w: "ἡ", strongs: "G3588", lemma: "ὁ", morph: "T-NSF", gloss: "the" },
    { w: "σκοτία", strongs: "G4653", lemma: "σκοτία", morph: "N-NSF", gloss: "darkness" },
    { w: "αὐτὸ", strongs: "G846", lemma: "αὐτός", morph: "P-ASN", gloss: "it" },
    { w: "οὐ", strongs: "G3756", lemma: "οὐ", morph: "PRT-N", gloss: "not" },
    { w: "κατέλαβεν.", strongs: "G2638", lemma: "καταλαμβάνω", morph: "V-2AAI-3S", gloss: "overcame" },
  ],
};

/* NLT is licensed (Tyndale House). In production, fetch via the official
   NLT API (api.nlt.to) with a developer key. Placeholder shown here. */
const NLT_PLACEHOLDER = {
  name: "New Living Translation",
  licensed: true,
  verses: {
    1: "[NLT text loads here via api.nlt.to — licensed translation]",
    2: "[NLT text loads here via api.nlt.to]",
    3: "[NLT text loads here via api.nlt.to]",
    4: "[NLT text loads here via api.nlt.to]",
    5: "[NLT text loads here via api.nlt.to]",
  },
};

const TRANSLATIONS = {
  NLT: NLT_PLACEHOLDER,
  KJV: {
    name: "King James Version",
    verses: {
      1: "In the beginning was the Word, and the Word was with God, and the Word was God.",
      2: "The same was in the beginning with God.",
      3: "All things were made by him; and without him was not any thing made that was made.",
      4: "In him was life; and the life was the light of men.",
      5: "And the light shineth in darkness; and the darkness comprehended it not.",
    },
  },
  WEB: {
    name: "World English Bible",
    verses: {
      1: "In the beginning was the Word, and the Word was with God, and the Word was God.",
      2: "The same was in the beginning with God.",
      3: "All things were made through him. Without him, nothing was made that has been made.",
      4: "In him was life, and the life was the light of men.",
      5: "The light shines in the darkness, and the darkness hasn’t overcome it.",
    },
  },
  YLT: {
    name: "Young's Literal Translation",
    verses: {
      1: "In the beginning was the Word, and the Word was with God, and the Word was God;",
      2: "this one was in the beginning with God;",
      3: "all things through him did happen, and without him happened not even one thing that hath happened.",
      4: "In him was life, and the life was the light of men,",
      5: "and the light in the darkness did shine, and the darkness did not perceive it.",
    },
  },
  ASV: {
    name: "American Standard Version",
    verses: {
      1: "In the beginning was the Word, and the Word was with God, and the Word was God.",
      2: "The same was in the beginning with God.",
      3: "All things were made through him; and without him was not anything made that hath been made.",
      4: "In him was life; and the life was the light of men.",
      5: "And the light shineth in the darkness; and the darkness apprehended it not.",
    },
  },
};

const LEXICON = {
  G3056: {
    lemma: "λόγος", translit: "logos", pos: "Noun, Masculine",
    def: "A word, speech, divine utterance, reason. In John's prologue, the eternal Word — the second Person of the Trinity — who was with God and was God, through whom all things were made.",
    usage: "330 occurrences in the NT",
    refs: ["John 1:1", "John 1:14", "1 John 1:1", "Rev 19:13"],
  },
  G746: {
    lemma: "ἀρχή", translit: "archē", pos: "Noun, Feminine",
    def: "Beginning, origin, first cause; also rule or authority. Echoes Genesis 1:1 LXX (ἐν ἀρχῇ), deliberately framing the Logos as present before creation.",
    usage: "55 occurrences in the NT",
    refs: ["Gen 1:1 (LXX)", "Mark 1:1", "Col 1:18", "Rev 22:13"],
  },
  G2316: {
    lemma: "θεός", translit: "theos", pos: "Noun, Masculine",
    def: "God, the one true God. In John 1:1c, the anarthrous θεός preceding the verb is qualitative — affirming the Word's full deity while maintaining personal distinction from the Father.",
    usage: "1,317 occurrences in the NT",
    refs: ["John 1:1", "John 20:28", "Rom 9:5", "Titus 2:13"],
  },
  G1510: {
    lemma: "εἰμί", translit: "eimi", pos: "Verb",
    def: "To be, to exist. The imperfect ἦν ('was') denotes continuous existence — contrasted sharply with ἐγένετο ('came into being') used of creation in v.3.",
    usage: "2,462 occurrences in the NT",
    refs: ["John 1:1", "John 8:58", "Exod 3:14 (LXX)"],
  },
  G1096: {
    lemma: "γίνομαι", translit: "ginomai", pos: "Verb",
    def: "To come into being, become, happen. Used of created things in contrast to the eternal being (εἰμί) of the Logos.",
    usage: "669 occurrences in the NT",
    refs: ["John 1:3", "John 1:14", "Gen 1:3 (LXX)"],
  },
  G5457: {
    lemma: "φῶς", translit: "phōs", pos: "Noun, Neuter",
    def: "Light, both literal and figurative — divine illumination, truth, and life. A major Johannine theme contrasting with darkness (σκοτία).",
    usage: "73 occurrences in the NT",
    refs: ["John 1:4-9", "John 8:12", "1 John 1:5"],
  },
  G2222: {
    lemma: "ζωή", translit: "zōē", pos: "Noun, Feminine",
    def: "Life — in John, especially divine, eternal life resident in the Son and given to believers.",
    usage: "135 occurrences in the NT",
    refs: ["John 1:4", "John 14:6", "John 17:3"],
  },
  G4653: {
    lemma: "σκοτία", translit: "skotia", pos: "Noun, Feminine",
    def: "Darkness — in John, the moral and spiritual condition of the world apart from God.",
    usage: "16 occurrences in the NT",
    refs: ["John 1:5", "John 8:12", "1 John 2:8"],
  },
  G2638: {
    lemma: "καταλαμβάνω", translit: "katalambanō", pos: "Verb",
    def: "To seize, grasp, overtake, or comprehend. In John 1:5 a deliberate double sense: the darkness neither understood nor overcame the light.",
    usage: "15 occurrences in the NT",
    refs: ["John 1:5", "John 12:35"],
  },
  G4314: {
    lemma: "πρός", translit: "pros", pos: "Preposition",
    def: "With, toward, in the presence of. With the accusative, denotes intimate personal relationship — the Word was face-to-face with God.",
    usage: "700 occurrences in the NT",
    refs: ["John 1:1-2", "1 John 1:2"],
  },
};

/* ── Commentary corpus tagged by era + tradition ──
   ERAS: fathers (100–600), medieval (600–1500), reformers (1500–1600),
   earlyprot (1600–1800), modern (1800+)
   TRADITIONS: patristic, catholic, orthodox, lutheran, reformed,
   anglican, baptist, methodist, jesuit, dominican, etc. */

const ERAS = {
  fathers: { label: "Early Church Fathers", range: "AD 100–600" },
  medieval: { label: "Middle Ages", range: "AD 600–1500" },
  reformers: { label: "Reformers", range: "AD 1500–1600" },
  earlyprot: { label: "Early Protestantism", range: "AD 1600–1800" },
  modern: { label: "Modern Era", range: "AD 1800–present" },
};

const TRADITIONS = {
  patristic: "Patristic / Undivided Church",
  catholic: "Roman Catholic",
  dominican: "Catholic — Dominican",
  jesuit: "Catholic — Jesuit",
  orthodox: "Eastern Orthodox",
  lutheran: "Lutheran",
  reformed: "Reformed / Presbyterian",
  anglican: "Anglican",
  baptist: "Baptist",
  methodist: "Methodist / Wesleyan",
};

const COMMENTARY = {
  1: [
    { src: "Chrysostom, Homilies on John II", era: "fathers", trad: "patristic", year: "c. 390", text: "While all the other Evangelists begin with the Incarnation, John passes over conception, birth, education, and growth, and speaks immediately of the Eternal Generation." },
    { src: "Augustine, Tractates on John I", era: "fathers", trad: "patristic", year: "c. 407", text: "In the beginning was the Word — what is said of the Word is not bound by time, for the Word was not made: all things were made by Him." },
    { src: "Thomas Aquinas, Catena Aurea on John", era: "medieval", trad: "dominican", year: "c. 1263", text: "John, wishing to declare the divine generation of the Word, fittingly begins from the eternity of the Word: In the beginning was the Word." },
    { src: "Luther, Sermons on the Gospel of John", era: "reformers", trad: "lutheran", year: "1537", text: "Here the evangelist climbs above all creatures and declares the Word eternal, before the world, with God, true God — against all who would make Christ a mere creature." },
    { src: "Calvin, Commentary on John", era: "reformers", trad: "reformed", year: "1553", text: "The Speech is here exalted as God, that we might know the eternal essence of Christ before He was manifested in the flesh." },
    { src: "Matthew Henry, Complete Commentary", era: "earlyprot", trad: "reformed", year: "1708", text: "The plainest reason why the Son of God is called the Word seems to be, that as our words explain our minds to others, so was the Son of God sent in order to reveal his Father's mind to the world." },
    { src: "John Gill, Exposition of the NT", era: "earlyprot", trad: "baptist", year: "1746", text: "By the Word is meant the second Person in the Trinity; not a divine attribute, but a divine Person, who was with God the Father from all eternity." },
    { src: "John Wesley, Explanatory Notes", era: "earlyprot", trad: "methodist", year: "1755", text: "The Word — so termed Psalm 33:6, and frequently by the seventy, and in the Chaldee paraphrase. So that St. John did not borrow this expression from Philo." },
  ],
  3: [
    { src: "Irenaeus, Against Heresies III", era: "fathers", trad: "patristic", year: "c. 180", text: "The Father made all things by Him, whether visible or invisible — for the Word was the framer of all, not a deficient emanation as the heretics dream." },
    { src: "Calvin, Commentary on John", era: "reformers", trad: "reformed", year: "1553", text: "Having affirmed that the Speech is God, and having asserted his eternal essence, he now proves his Divinity from his works." },
    { src: "Cornelius à Lapide, Great Commentary", era: "earlyprot", trad: "jesuit", year: "1639", text: "All things were made by Him as by the Art and Wisdom of the Father — creation is the common work of the Trinity, wrought through the Son." },
  ],
  4: [
    { src: "Cyril of Alexandria, Commentary on John", era: "fathers", trad: "patristic", year: "c. 428", text: "The Son is life by nature, not by participation; in Him was life essentially, and from Him life flows to all things that live." },
    { src: "Aquinas, Commentary on John", era: "medieval", trad: "dominican", year: "c. 1270", text: "In Him was life — in the Word were all things as in their causal and life-giving principle; and that life was the light of men, for it enlightens the rational creature." },
  ],
  5: [
    { src: "Augustine, Tractates on John I", era: "fathers", trad: "patristic", year: "c. 407", text: "The darkness comprehended it not — as the blind man in the sun, the sun present to him, but he absent from the sun." },
    { src: "Theophylact of Ohrid, Explanation of John", era: "medieval", trad: "orthodox", year: "c. 1090", text: "The light shines even in the darkness of this life and of death itself, and was not overcome, for it is unconquerable." },
    { src: "Matthew Poole, Annotations", era: "earlyprot", trad: "reformed", year: "1685", text: "Natural men neither understood nor received the light shining in the works of creation and providence; the darkness admitted not its beams." },
    { src: "J.C. Ryle, Expository Thoughts on John", era: "modern", trad: "anglican", year: "1865", text: "Christ is to the souls of men what the sun is to the world: yet man by nature neither sees nor receives the light. This is the corruption the Gospel meets." },
  ],
};

/* ── Greek → English transliteration (SBL-style) ── */
const translitGreek = (word) => {
  const map = {
    "α":"a","ά":"a","ἀ":"a","ἁ":"ha","ἄ":"a","ἅ":"ha","ᾳ":"a","ᾷ":"a","ᾶ":"a","ἆ":"a",
    "β":"b","γ":"g","δ":"d",
    "ε":"e","έ":"e","ἐ":"e","ἑ":"he","ἔ":"e","ἕ":"he",
    "ζ":"z","η":"ē","ή":"ē","ἠ":"ē","ἡ":"hē","ἤ":"ē","ἥ":"hē","ῆ":"ē","ῇ":"ē","ἦ":"ē","ἧ":"hē","ῃ":"ē",
    "θ":"th","ι":"i","ί":"i","ἰ":"i","ἱ":"hi","ἴ":"i","ἵ":"hi","ῖ":"i","ἶ":"i","ϊ":"i",
    "κ":"k","λ":"l","μ":"m","ν":"n","ξ":"x",
    "ο":"o","ό":"o","ὀ":"o","ὁ":"ho","ὄ":"o","ὅ":"ho",
    "π":"p","ρ":"r","ῥ":"rh","σ":"s","ς":"s","τ":"t",
    "υ":"y","ύ":"y","ὐ":"u","ὑ":"hy","ὔ":"u","ὕ":"hy","ῦ":"y","ϋ":"y",
    "φ":"ph","χ":"ch","ψ":"ps",
    "ω":"ō","ώ":"ō","ὠ":"ō","ὡ":"hō","ὤ":"ō","ὥ":"hō","ῶ":"ō","ῷ":"ō","ὦ":"ō","ὧ":"hō","ῳ":"ō",
    "Ἐ":"E","Ἑ":"He","Ἀ":"A","Ἁ":"Ha","Ὁ":"Ho","Ὀ":"O","Θ":"Th","Λ":"L","Κ":"K","Π":"P","Σ":"S","Τ":"T","Χ":"Ch","Φ":"Ph","Ψ":"Ps","Ω":"Ō","Ο":"O","Ν":"N","Μ":"M","Δ":"D","Γ":"G","Β":"B","Ζ":"Z","Η":"Ē","Ἠ":"Ē","Ἡ":"Hē","Ι":"I","Ἰ":"I","Ἱ":"Hi","Ρ":"R","Υ":"Y","Ε":"E","Οὗ":"Hou",
  };
  // gamma nasal: γγ/γκ/γξ/γχ → ng/nk/nx/nch
  let w = word.replace(/[.,;·]/g, "");
  w = w.replace(/γ(?=[γκξχ])/g, "n");
  // rough breathing on diphthongs starting with Ο/ο + ὗ etc.
  w = w.replace(/Οὗ/g, "Hou").replace(/οὗ/g, "hou").replace(/αὐ/g, "au").replace(/εὐ/g, "eu").replace(/οὐ/g, "ou");
  let out = "";
  for (const ch of w) out += map[ch] ?? ch;
  return out;
};

/* ── Canon metadata: 66 books, chapter counts ── */
const CANON = {
  OT: [
    ["Genesis",50],["Exodus",40],["Leviticus",27],["Numbers",36],["Deuteronomy",34],
    ["Joshua",24],["Judges",21],["Ruth",4],["1 Samuel",31],["2 Samuel",24],
    ["1 Kings",22],["2 Kings",25],["1 Chronicles",29],["2 Chronicles",36],["Ezra",10],
    ["Nehemiah",13],["Esther",10],["Job",42],["Psalms",150],["Proverbs",31],
    ["Ecclesiastes",12],["Song of Solomon",8],["Isaiah",66],["Jeremiah",52],["Lamentations",5],
    ["Ezekiel",48],["Daniel",12],["Hosea",14],["Joel",3],["Amos",9],
    ["Obadiah",1],["Jonah",4],["Micah",7],["Nahum",3],["Habakkuk",3],
    ["Zephaniah",3],["Haggai",2],["Zechariah",14],["Malachi",4],
  ],
  NT: [
    ["Matthew",28],["Mark",16],["Luke",24],["John",21],["Acts",28],
    ["Romans",16],["1 Corinthians",16],["2 Corinthians",13],["Galatians",6],["Ephesians",6],
    ["Philippians",4],["Colossians",4],["1 Thessalonians",5],["2 Thessalonians",3],["1 Timothy",6],
    ["2 Timothy",4],["Titus",3],["Philemon",1],["Hebrews",13],["James",5],
    ["1 Peter",5],["2 Peter",3],["1 John",5],["2 John",1],["3 John",1],
    ["Jude",1],["Revelation",22],
  ],
};

const GREEK_TITLES = { John: "ΚΑΤΑ ΙΩΑΝΝΗΝ", Matthew: "ΚΑΤΑ ΜΑΘΘΑΙΟΝ", Mark: "ΚΑΤΑ ΜΑΡΚΟΝ", Luke: "ΚΑΤΑ ΛΟΥΚΑΝ" };

/* ───────────────────────── COMPONENT ───────────────────────── */

const C = {
  ink: "#1a1812",
  paper: "#faf7f0",
  paperDark: "#f2ede1",
  rule: "#d8d0bd",
  oxblood: "#7a2e2e",
  gold: "#9c7c38",
  faded: "#6b6353",
  greekBg: "#f5f1e6",
};

export default function BibleReader() {
  const [mode, setMode] = useState("menu"); // "menu" | "read" | "study"
  const [book, setBook] = useState("John");
  const [chapter, setChapter] = useState(1);
  const [navOpen, setNavOpen] = useState(false);
  const [navTestament, setNavTestament] = useState("NT");
  const [navBook, setNavBook] = useState(null); // book selected in nav, awaiting chapter pick
  const [activeStrongs, setActiveStrongs] = useState(null);
  const [primary, setPrimary] = useState("NLT");
  const [shownTranslations, setShownTranslations] = useState(["KJV"]);
  const [showGreek, setShowGreek] = useState(true);
  const [showCommentary, setShowCommentary] = useState(true);
  const [interlinear, setInterlinear] = useState(false);
  const [panelTab, setPanelTab] = useState("lexicon");
  const [notes, setNotes] = useState({});
  const [noteDraft, setNoteDraft] = useState("");
  const [notingVerse, setNotingVerse] = useState(null);
  /* Study notes — long-form, passage-anchored (sermons/studies) */
  const [studyNotes, setStudyNotes] = useState([]);
  const [editorOpen, setEditorOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [snTitle, setSnTitle] = useState("");
  const [snFrom, setSnFrom] = useState(1);
  const [snTo, setSnTo] = useState(5);
  const [snTags, setSnTags] = useState("");
  const [snBody, setSnBody] = useState("");
  const [snKind, setSnKind] = useState("study"); // study | sermon
  const [snPastor, setSnPastor] = useState("");
  const [snChurch, setSnChurch] = useState("");
  const [snSeries, setSnSeries] = useState("");
  /* Notes tab filters */
  const [nfKind, setNfKind] = useState("all");
  const [nfPastor, setNfPastor] = useState("all");
  const [nfChurch, setNfChurch] = useState("all");
  const [nfSeries, setNfSeries] = useState("all");

  /* Insert a quote + citation into a study note: appends if the editor is
     open, otherwise opens a new note pre-filled with the quote. */
  const insertIntoNote = (text, citation) => {
    const block = `\n> ${text}\n*— ${citation}*\n`;
    if (editorOpen) {
      setSnBody((b) => b + block);
    } else {
      setEditingId(null); setSnTitle(""); setSnFrom(1); setSnTo(5); setSnTags("");
      setSnKind("study"); setSnPastor(""); setSnChurch(""); setSnSeries("");
      setSnBody(block.trimStart());
      setEditorOpen(true);
    }
    setPanelTab("notes");
  };

  const openEditor = (note = null) => {
    if (note) {
      setEditingId(note.id); setSnTitle(note.title); setSnFrom(note.from); setSnTo(note.to);
      setSnTags(note.tags.join(", ")); setSnBody(note.body); setSnKind(note.kind);
      setSnPastor(note.pastor || ""); setSnChurch(note.church || ""); setSnSeries(note.series || "");
    } else {
      setEditingId(null); setSnTitle(""); setSnFrom(1); setSnTo(5); setSnTags(""); setSnBody(""); setSnKind("study");
      setSnPastor(""); setSnChurch(""); setSnSeries("");
    }
    setEditorOpen(true);
  };
  const saveStudyNote = () => {
    if (!snTitle.trim() && !snBody.trim()) return;
    const tags = snTags.split(",").map((t) => t.trim()).filter(Boolean);
    const note = { id: editingId ?? Date.now(), title: snTitle.trim() || "Untitled", book, from: Math.min(snFrom, snTo), to: Math.max(snFrom, snTo), chapter, tags, body: snBody, kind: snKind, updated: new Date().toLocaleDateString(),
      pastor: snKind === "sermon" ? snPastor.trim() : "", church: snKind === "sermon" ? snChurch.trim() : "", series: snKind === "sermon" ? snSeries.trim() : "" };
    setStudyNotes((p) => editingId ? p.map((n) => n.id === editingId ? note : n) : [note, ...p]);
    setEditorOpen(false);
  };
  const deleteStudyNote = (id) => setStudyNotes((p) => p.filter((n) => n.id !== id));
  const md = (txt) => txt // minimal markdown render: bold, italic, verse refs, quotes
    .split("\n").map((line, i) => {
      let html = line
        .replace(/&/g, "&amp;").replace(/</g, "&lt;")
        .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
        .replace(/\*(.+?)\*/g, "<em>$1</em>")
        .replace(/((?:[1-3]\s)?[A-Z][a-z]+\.?\s\d+:\d+(?:[–-]\d+)?)/g, '<span style="color:#7a2e2e;border-bottom:1px dotted #7a2e2e">$1</span>');
      if (line.startsWith("> ")) return `<blockquote style="margin:4px 0;padding:4px 12px;border-left:2px solid #9c7c38;font-style:italic">${html.slice(5)}</blockquote>`;
      if (line.startsWith("## ")) return `<div style="font-weight:700;font-size:15px;margin:8px 0 2px">${html.slice(3)}</div>`;
      return `<div style="min-height:1em">${html}</div>`;
    }).join("");
  const [showFilters, setShowFilters] = useState(false);
  const [activeEras, setActiveEras] = useState(Object.keys(ERAS));
  const [activeTrads, setActiveTrads] = useState(Object.keys(TRADITIONS));

  const toggleEra = (k) => setActiveEras((p) => p.includes(k) ? p.filter((x) => x !== k) : [...p, k]);
  const toggleTrad = (k) => setActiveTrads((p) => p.includes(k) ? p.filter((x) => x !== k) : [...p, k]);
  const filterComments = (list) => (list || []).filter((c) => activeEras.includes(c.era) && activeTrads.includes(c.trad));

  const verses = [1, 2, 3, 4, 5];
  const lex = activeStrongs ? LEXICON[activeStrongs] : null;

  const toggleTranslation = (key) =>
    setShownTranslations((prev) =>
      prev.includes(key) ? prev.filter((t) => t !== key) : [...prev, key]
    );

  const saveNote = (v) => {
    if (!noteDraft.trim()) return;
    setNotes((p) => ({ ...p, [v]: [...(p[v] || []), noteDraft.trim()] }));
    setNoteDraft("");
    setNotingVerse(null);
  };

  const study = mode === "study";

  /* ── Navigation helpers ── */
  const hasData = book === "John" && chapter === 1; // prototype: only Jn 1 loaded
  const allBooks = [...CANON.OT, ...CANON.NT];
  const bookChapters = (b) => (allBooks.find(([n]) => n === b) || [null, 1])[1];
  const goTo = (b, c) => { setBook(b); setChapter(c); setNavOpen(false); setNavBook(null); window.scrollTo?.(0, 0); };
  const step = (dir) => {
    const idx = allBooks.findIndex(([n]) => n === book);
    let b = book, c = chapter + dir;
    if (c < 1) { if (idx > 0) { b = allBooks[idx - 1][0]; c = allBooks[idx - 1][1]; } else c = 1; }
    else if (c > bookChapters(book)) { if (idx < allBooks.length - 1) { b = allBooks[idx + 1][0]; c = 1; } else c = bookChapters(book); }
    goTo(b, c);
  };

  /* ───────── MAIN MENU ───────── */
  if (mode === "menu") {
    return (
      <div style={{ minHeight: "100vh", background: C.paper, color: C.ink, fontFamily: "'Gentium Plus', 'Palatino Linotype', Palatino, Georgia, serif", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 24 }}>
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Gentium+Plus:ital@0;1&family=Spectral:wght@500;700&family=IBM+Plex+Mono:wght@400;500&display=swap');
          .modecard { border: 1px solid ${C.rule}; background: ${C.paperDark}; padding: 34px 30px; width: 280px; cursor: pointer; transition: all .18s ease; text-align: left; }
          .modecard:hover { border-color: ${C.oxblood}; transform: translateY(-3px); box-shadow: 0 8px 24px rgba(26,24,18,.08); }
        `}</style>
        <div style={{ fontFamily: "'Spectral', serif", fontWeight: 700, fontSize: 30, letterSpacing: ".02em", marginBottom: 4 }}>
          LOGOS<span style={{ color: C.oxblood }}>·</span>READER
        </div>
        <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 11, color: C.faded, letterSpacing: ".22em", marginBottom: 48 }}>
          ἐν ἀρχῇ ἦν ὁ λόγος
        </div>
        <div style={{ display: "flex", gap: 20, flexWrap: "wrap", justifyContent: "center" }}>
          <button className="modecard" onClick={() => setMode("read")} style={{ fontFamily: "inherit", color: C.ink }}>
            <div style={{ fontFamily: "'Spectral', serif", fontWeight: 700, fontSize: 24, marginBottom: 8 }}>Read</div>
            <div style={{ width: 28, height: 2, background: C.oxblood, marginBottom: 12 }} />
            <p style={{ fontSize: 14, lineHeight: 1.6, margin: 0, color: "#3d382c" }}>
              Just the text. Your primary translation, distraction-free — no apparatus, no panels, no commentary.
            </p>
          </button>
          <button className="modecard" onClick={() => setMode("study")} style={{ fontFamily: "inherit", color: C.ink }}>
            <div style={{ fontFamily: "'Spectral', serif", fontWeight: 700, fontSize: 24, marginBottom: 8 }}>Study</div>
            <div style={{ width: 28, height: 2, background: C.gold, marginBottom: 12 }} />
            <p style={{ fontSize: 14, lineHeight: 1.6, margin: 0, color: "#3d382c" }}>
              The full workbench — Greek text, lexicon, parallel translations, commentary filters, notes, and AI exegesis.
            </p>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: "100vh", background: C.paper, color: C.ink, fontFamily: "'Gentium Plus', 'Palatino Linotype', Palatino, Georgia, serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Gentium+Plus:ital@0;1&family=Spectral:wght@500;700&family=IBM+Plex+Mono:wght@400;500&display=swap');
        .gw { cursor: pointer; border-bottom: 1px dotted transparent; transition: all .12s ease; border-radius: 2px; padding: 0 1px; }
        .gw:hover { background: #ece4d0; border-bottom-color: ${C.gold}; }
        .gw.active { background: ${C.gold}22; border-bottom: 1px solid ${C.gold}; }
        .tbtn { font-family: 'IBM Plex Mono', monospace; font-size: 11px; letter-spacing: .08em; padding: 5px 10px; border: 1px solid ${C.rule}; background: transparent; color: ${C.faded}; cursor: pointer; transition: all .12s; }
        .tbtn.on { background: ${C.ink}; color: ${C.paper}; border-color: ${C.ink}; }
        .tbtn:hover:not(.on) { border-color: ${C.ink}; color: ${C.ink}; }
        .ptab { font-family: 'IBM Plex Mono', monospace; font-size: 11px; letter-spacing: .1em; text-transform: uppercase; padding: 8px 0; background: none; border: none; border-bottom: 2px solid transparent; color: ${C.faded}; cursor: pointer; }
        .ptab.on { color: ${C.oxblood}; border-bottom-color: ${C.oxblood}; }
        .vnum { font-family: 'IBM Plex Mono', monospace; font-size: 10px; color: ${C.oxblood}; vertical-align: super; margin-right: 6px; user-select: none; }
        .notebtn { opacity: 0; font-family: 'IBM Plex Mono', monospace; font-size: 10px; color: ${C.gold}; background: none; border: none; cursor: pointer; transition: opacity .15s; }
        .vrow:hover .notebtn { opacity: 1; }
        @media (max-width: 900px) { .layout { flex-direction: column !important; } .panel { width: 100% !important; border-left: none !important; border-top: 1px solid ${C.rule}; } }
      `}</style>

      {/* HEADER */}
      <header style={{ borderBottom: `1px solid ${C.rule}`, padding: "14px 28px", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 16 }}>
          <span onClick={() => setMode("menu")} title="Back to main menu" style={{ fontFamily: "'Spectral', serif", fontWeight: 700, fontSize: 17, letterSpacing: ".02em", cursor: "pointer" }}>
            LOGOS<span style={{ color: C.oxblood }}>·</span>READER
          </span>
          <button onClick={() => setNavOpen(!navOpen)} style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 11, color: navOpen ? C.paper : C.faded, letterSpacing: ".12em", background: navOpen ? C.oxblood : "transparent", border: `1px solid ${navOpen ? C.oxblood : C.rule}`, padding: "4px 10px", cursor: "pointer" }}>
            {(GREEK_TITLES[book] ? GREEK_TITLES[book] + " — " : "")}{book.toUpperCase()} {chapter} ▾
          </button>
        </div>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}>
          {/* READ ⇄ STUDY toggle — always visible */}
          <div style={{ display: "flex", border: `1px solid ${C.ink}` }}>
            <button onClick={() => setMode("read")} style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 11, letterSpacing: ".08em", padding: "5px 12px", border: "none", cursor: "pointer", background: !study ? C.ink : "transparent", color: !study ? C.paper : C.ink }}>READ</button>
            <button onClick={() => setMode("study")} style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 11, letterSpacing: ".08em", padding: "5px 12px", border: "none", cursor: "pointer", background: study ? C.oxblood : "transparent", color: study ? C.paper : C.ink }}>STUDY</button>
          </div>
          <span style={{ width: 1, background: C.rule, margin: "0 4px", alignSelf: "stretch" }} />
          <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 9, color: C.faded, letterSpacing: ".12em" }}>PRIMARY</span>
          <select value={primary} onChange={(e) => setPrimary(e.target.value)}
            style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 11, padding: "4px 6px", border: `1px solid ${C.ink}`, background: C.ink, color: C.paper, letterSpacing: ".08em" }}>
            {Object.keys(TRANSLATIONS).map((k) => <option key={k} value={k}>{k}</option>)}
          </select>
          {study && (
            <>
              <span style={{ width: 1, background: C.rule, margin: "0 4px", alignSelf: "stretch" }} />
              {Object.keys(TRANSLATIONS).filter((k) => k !== primary).map((k) => (
                <button key={k} className={`tbtn ${shownTranslations.includes(k) ? "on" : ""}`} onClick={() => toggleTranslation(k)}>{k}</button>
              ))}
              <span style={{ width: 1, background: C.rule, margin: "0 4px" }} />
              <button className={`tbtn ${showGreek ? "on" : ""}`} onClick={() => setShowGreek(!showGreek)}>NA28 ΕΛΛ</button>
              <button className={`tbtn ${interlinear ? "on" : ""}`} onClick={() => setInterlinear(!interlinear)} disabled={!showGreek} style={{ opacity: showGreek ? 1 : 0.35 }}>INTERLINEAR</button>
              <button className={`tbtn ${showCommentary ? "on" : ""}`} onClick={() => setShowCommentary(!showCommentary)}>COMMENTARY</button>
              <button className={`tbtn ${showFilters ? "on" : ""}`} onClick={() => setShowFilters(!showFilters)} style={{ borderColor: C.oxblood, color: showFilters ? C.paper : C.oxblood, background: showFilters ? C.oxblood : "transparent" }}>
                ⚙ FILTERS
              </button>
            </>
          )}
        </div>
      </header>

      {/* BOOK / CHAPTER NAVIGATOR */}
      {navOpen && (
        <div style={{ borderBottom: `1px solid ${C.rule}`, background: C.paperDark, padding: "20px 28px" }}>
          {!navBook ? (
            <>
              <div style={{ display: "flex", gap: 16, marginBottom: 14 }}>
                <button className={`ptab ${navTestament === "OT" ? "on" : ""}`} onClick={() => setNavTestament("OT")}>Old Testament</button>
                <button className={`ptab ${navTestament === "NT" ? "on" : ""}`} onClick={() => setNavTestament("NT")}>New Testament</button>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(132px, 1fr))", gap: 4 }}>
                {CANON[navTestament].map(([name, ch]) => (
                  <button key={name} onClick={() => ch === 1 ? goTo(name, 1) : setNavBook(name)}
                    style={{ fontFamily: "inherit", fontSize: 13.5, textAlign: "left", padding: "6px 10px", border: `1px solid ${name === book ? C.oxblood : "transparent"}`, background: name === book ? "#f3e7e7" : "transparent", color: C.ink, cursor: "pointer" }}>
                    {name} <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 9, color: C.faded }}>{ch}</span>
                  </button>
                ))}
              </div>
            </>
          ) : (
            <>
              <div style={{ display: "flex", alignItems: "baseline", gap: 14, marginBottom: 14 }}>
                <button className="tbtn" onClick={() => setNavBook(null)}>← BOOKS</button>
                <span style={{ fontFamily: "'Spectral', serif", fontWeight: 700, fontSize: 18 }}>{navBook}</span>
                <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 10, color: C.faded, letterSpacing: ".1em" }}>SELECT CHAPTER</span>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(44px, 1fr))", gap: 4, maxWidth: 720 }}>
                {Array.from({ length: bookChapters(navBook) }, (_, i) => i + 1).map((c) => (
                  <button key={c} onClick={() => goTo(navBook, c)}
                    style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 12, padding: "8px 0", border: `1px solid ${navBook === book && c === chapter ? C.oxblood : C.rule}`, background: navBook === book && c === chapter ? C.oxblood : C.paper, color: navBook === book && c === chapter ? C.paper : C.ink, cursor: "pointer" }}>
                    {c}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      )}

      {/* COMMENTARY FILTER PANEL */}
      {study && showFilters && (
        <div style={{ borderBottom: `1px solid ${C.rule}`, background: C.paperDark, padding: "18px 28px", display: "flex", gap: 48, flexWrap: "wrap" }}>
          <div>
            <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 10, letterSpacing: ".14em", color: C.oxblood, marginBottom: 10 }}>HISTORICAL ERA</div>
            {Object.entries(ERAS).map(([k, e]) => (
              <label key={k} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13.5, padding: "3px 0", cursor: "pointer" }}>
                <input type="checkbox" checked={activeEras.includes(k)} onChange={() => toggleEra(k)} style={{ accentColor: C.oxblood }} />
                {e.label} <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 9, color: C.faded }}>{e.range}</span>
              </label>
            ))}
          </div>
          <div style={{ columns: 2, columnGap: 36 }}>
            <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 10, letterSpacing: ".14em", color: C.oxblood, marginBottom: 10, columnSpan: "all" }}>TRADITION</div>
            {Object.entries(TRADITIONS).map(([k, label]) => (
              <label key={k} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13.5, padding: "3px 0", cursor: "pointer", breakInside: "avoid" }}>
                <input type="checkbox" checked={activeTrads.includes(k)} onChange={() => toggleTrad(k)} style={{ accentColor: C.oxblood }} />
                {label}
              </label>
            ))}
          </div>
          <div style={{ alignSelf: "flex-end", display: "flex", gap: 8 }}>
            <button className="tbtn" onClick={() => { setActiveEras(Object.keys(ERAS)); setActiveTrads(Object.keys(TRADITIONS)); }}>SELECT ALL</button>
            <button className="tbtn" onClick={() => { setActiveEras([]); setActiveTrads([]); }}>CLEAR</button>
          </div>
        </div>
      )}

      <div className="layout" style={{ display: "flex", minHeight: "calc(100vh - 56px)" }}>
        {/* READER COLUMN */}
        <main style={{ flex: 1, padding: "36px 40px", maxWidth: 860, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
            <div>
              <h1 style={{ fontFamily: "'Spectral', serif", fontWeight: 500, fontSize: 13, letterSpacing: ".3em", textTransform: "uppercase", color: C.faded, margin: "0 0 4px" }}>
                {CANON.NT.some(([n]) => n === book) ? (["Matthew","Mark","Luke","John"].includes(book) ? "The Gospel According to" : "") : ""}
              </h1>
              <h2 style={{ fontFamily: "'Spectral', serif", fontWeight: 700, fontSize: 42, margin: "0 0 6px", lineHeight: 1 }}>
                {book} <span style={{ color: C.oxblood }}>{chapter}</span>
              </h2>
            </div>
            <div style={{ display: "flex", gap: 6, paddingBottom: 8 }}>
              <button className="tbtn" onClick={() => step(-1)}>← PREV</button>
              <button className="tbtn" onClick={() => step(1)}>NEXT →</button>
            </div>
          </div>
          <div style={{ width: 56, height: 2, background: C.oxblood, margin: "14px 0 32px" }} />

          {!hasData ? (
            <div style={{ border: `1px dashed ${C.rule}`, background: C.paperDark, padding: "40px 32px", textAlign: "center" }}>
              <div style={{ fontFamily: "'Spectral', serif", fontSize: 20, fontWeight: 700, marginBottom: 8 }}>{book} {chapter}</div>
              <p style={{ fontSize: 14.5, lineHeight: 1.65, color: C.faded, maxWidth: 460, margin: "0 auto 16px" }}>
                This prototype only has John 1 loaded as sample data. In the full build, this chapter loads from the translation database (public domain texts) and licensed APIs (NLT, ESV), with Greek/Hebrew source text where applicable.
              </p>
              <button className="tbtn on" onClick={() => goTo("John", 1)}>GO TO JOHN 1</button>
            </div>
          ) : (
          <>
          {verses.map((v) => (
            <article key={v} className="vrow" style={{ marginBottom: study ? 30 : 6, paddingBottom: study ? 22 : 0, borderBottom: study ? `1px solid ${C.rule}` : "none" }}>
              {/* Greek */}
              {study && showGreek && (
                <div style={{ background: C.greekBg, border: `1px solid ${C.rule}`, borderLeft: `3px solid ${C.gold}`, padding: "12px 16px", marginBottom: 12 }}>
                  <div style={{ fontSize: interlinear ? 17 : 19, lineHeight: interlinear ? 1.3 : 1.7, display: "flex", flexWrap: "wrap", gap: interlinear ? "10px 16px" : "0 5px", alignItems: "flex-start" }}>
                    {GREEK[v].map((word, i) =>
                      interlinear ? (
                        <span key={i} style={{ display: "inline-flex", flexDirection: "column", alignItems: "center" }}>
                          <span className={`gw ${activeStrongs === word.strongs ? "active" : ""}`} onClick={() => { setActiveStrongs(word.strongs); setPanelTab("lexicon"); }}>{word.w}</span>
                          <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 9.5, color: C.gold, fontStyle: "italic", lineHeight: 1.4 }}>{translitGreek(word.w)}</span>
                          <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 9, color: C.faded, lineHeight: 1.4 }}>{word.gloss}</span>
                        </span>
                      ) : (
                        <span key={i} className={`gw ${activeStrongs === word.strongs ? "active" : ""}`} onClick={() => { setActiveStrongs(word.strongs); setPanelTab("lexicon"); }}>{word.w}</span>
                      )
                    )}
                  </div>
                </div>
              )}

              {/* Primary translation — featured */}
              <p style={{ margin: "0 0 10px", fontSize: study ? 18 : 20, lineHeight: study ? 1.7 : 1.85, fontWeight: 400 }}>
                <span className="vnum" style={{ fontSize: 11 }}>{v} {primary}</span>
                {TRANSLATIONS[primary].licensed
                  ? <span style={{ color: C.faded, fontStyle: "italic" }}>{TRANSLATIONS[primary].verses[v]}</span>
                  : TRANSLATIONS[primary].verses[v]}
              </p>

              {/* Secondary parallels */}
              {study && shownTranslations.filter((t) => t !== primary).map((t) => (
                <p key={t} style={{ margin: "0 0 6px", fontSize: 14.5, lineHeight: 1.6, color: "#4a4438" }}>
                  <span className="vnum">{v} {t}</span>
                  {TRANSLATIONS[t].verses[v]}
                </p>
              ))}

              {/* Commentary — filtered by era + tradition */}
              {study && showCommentary && filterComments(COMMENTARY[v]).map((c, i) => (
                <blockquote key={i} style={{ margin: "10px 0 0", padding: "8px 14px", borderLeft: `2px solid ${C.oxblood}`, fontSize: 13.5, fontStyle: "italic", color: "#3d382c", lineHeight: 1.55 }}>
                  {c.text}
                  <footer style={{ fontStyle: "normal", fontFamily: "'IBM Plex Mono', monospace", fontSize: 10, color: C.oxblood, marginTop: 5, letterSpacing: ".05em", display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
                    <span>— {c.src} ({c.year})</span>
                    <span style={{ background: "#e9e2d0", color: C.faded, padding: "1px 7px", fontSize: 9, letterSpacing: ".1em" }}>{ERAS[c.era].label.toUpperCase()}</span>
                    <span style={{ background: "#e9e2d0", color: C.faded, padding: "1px 7px", fontSize: 9, letterSpacing: ".1em" }}>{TRADITIONS[c.trad].toUpperCase()}</span>
                    <button onClick={(e) => { e.stopPropagation(); insertIntoNote(c.text, `${c.src} (${c.year}), on ${book} ${chapter}:${v}`); }}
                      style={{ marginLeft: "auto", fontFamily: "inherit", fontSize: 9, letterSpacing: ".1em", padding: "2px 8px", border: `1px solid ${C.gold}`, background: "transparent", color: C.gold, cursor: "pointer" }}>
                      + NOTE
                    </button>
                  </footer>
                </blockquote>
              ))}

              {/* Study notes anchored to this verse */}
              {study && studyNotes.filter((n) => n.book === book && n.chapter === chapter && v >= n.from && v <= n.to && v === n.from).map((n) => (
                <div key={n.id} onClick={() => openEditor(n)} style={{ margin: "10px 0", padding: "8px 14px", background: n.kind === "sermon" ? "#f6ecec" : "#f4efdf", border: `1px solid ${n.kind === "sermon" ? "#d8b8b8" : "#ddd2a8"}`, cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 10 }}>
                  <span style={{ fontSize: 13.5 }}>
                    <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 8.5, letterSpacing: ".1em", color: C.paper, background: n.kind === "sermon" ? C.oxblood : C.gold, padding: "1px 6px", marginRight: 8 }}>{n.kind.toUpperCase()}</span>
                    <strong>{n.title}</strong>
                  </span>
                  <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 9.5, color: C.faded, whiteSpace: "nowrap" }}>v.{n.from}–{n.to} →</span>
                </div>
              ))}

              {/* Annotations — quick inline thoughts */}
              {study && (notes[v] || []).map((n, i) => (
                <div key={i} style={{ marginTop: 10, padding: "8px 14px", background: "#fdf9e8", border: `1px solid #e6dba8`, fontSize: 13.5, lineHeight: 1.5 }}>
                  <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 9, color: C.gold, letterSpacing: ".12em", display: "block", marginBottom: 3 }}>ANNOTATION</span>
                  {n}
                </div>
              ))}
              {study && (notingVerse === v ? (
                <div style={{ marginTop: 10 }}>
                  <textarea value={noteDraft} onChange={(e) => setNoteDraft(e.target.value)} autoFocus rows={3}
                    placeholder={`Quick annotation on ${book} ${chapter}:${v}…`}
                    style={{ width: "100%", boxSizing: "border-box", padding: 10, border: `1px solid ${C.gold}`, background: "#fdfbf3", fontFamily: "inherit", fontSize: 14, resize: "vertical", outline: "none" }} />
                  <div style={{ display: "flex", gap: 8, marginTop: 6 }}>
                    <button className="tbtn on" onClick={() => saveNote(v)}>SAVE NOTE</button>
                    <button className="tbtn" onClick={() => { setNotingVerse(null); setNoteDraft(""); }}>CANCEL</button>
                  </div>
                </div>
              ) : (
                <span style={{ display: "flex", gap: 14 }}>
                  <button className="notebtn" onClick={() => setNotingVerse(v)}>+ annotate v.{v}</button>
                  <button className="notebtn" onClick={() => { openEditor(); setSnFrom(v); setSnTo(v); }}>+ study note from v.{v}</button>
                </span>
              ))}
            </article>
          ))}

          {study && (
            <p style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 10, color: C.faded, letterSpacing: ".08em", marginTop: 30 }}>
              GREEK TEXT: NA28 STRUCTURE (SBLGNT SAMPLE) · TAP ANY GREEK WORD FOR LEXICON ENTRY
            </p>
          )}
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 28 }}>
            <button className="tbtn" onClick={() => step(-1)}>← PREVIOUS CHAPTER</button>
            <button className="tbtn" onClick={() => step(1)}>NEXT CHAPTER →</button>
          </div>
          </>
          )}
        </main>

        {/* STUDY PANEL */}
        {study && (
        <aside className="panel" style={{ width: 340, flexShrink: 0, borderLeft: `1px solid ${C.rule}`, background: C.paperDark, padding: "28px 24px" }}>
          <div style={{ display: "flex", gap: 20, borderBottom: `1px solid ${C.rule}`, marginBottom: 20 }}>
            <button className={`ptab ${panelTab === "lexicon" ? "on" : ""}`} onClick={() => setPanelTab("lexicon")}>Lexicon</button>
            <button className={`ptab ${panelTab === "exegesis" ? "on" : ""}`} onClick={() => setPanelTab("exegesis")}>AI Exegesis</button>
            <button className={`ptab ${panelTab === "notes" ? "on" : ""}`} onClick={() => setPanelTab("notes")}>Notes</button>
          </div>

          {panelTab === "notes" && (() => {
            const uniq = (key) => [...new Set(studyNotes.map((n) => n[key]).filter(Boolean))];
            const pastors = uniq("pastor"), churches = uniq("church"), seriesList = uniq("series");
            const filtered = studyNotes.filter((n) =>
              (nfKind === "all" || n.kind === nfKind) &&
              (nfPastor === "all" || n.pastor === nfPastor) &&
              (nfChurch === "all" || n.church === nfChurch) &&
              (nfSeries === "all" || n.series === nfSeries)
            );
            const selStyle = { fontFamily: "'IBM Plex Mono', monospace", fontSize: 10, padding: "4px 5px", border: `1px solid ${C.rule}`, background: C.paper, maxWidth: "100%" };
            return (
            <div>
              <button className="tbtn on" style={{ width: "100%", padding: "10px 0", marginBottom: 12 }} onClick={() => openEditor()}>
                + NEW STUDY NOTE
              </button>

              {studyNotes.length > 0 && (
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6, marginBottom: 14 }}>
                  <select value={nfKind} onChange={(e) => setNfKind(e.target.value)} style={selStyle}>
                    <option value="all">TYPE: ALL</option><option value="study">STUDY</option><option value="sermon">SERMON</option>
                  </select>
                  <select value={nfPastor} onChange={(e) => setNfPastor(e.target.value)} style={selStyle} disabled={pastors.length === 0}>
                    <option value="all">PASTOR: ALL</option>
                    {pastors.map((p) => <option key={p} value={p}>{p}</option>)}
                  </select>
                  <select value={nfChurch} onChange={(e) => setNfChurch(e.target.value)} style={selStyle} disabled={churches.length === 0}>
                    <option value="all">CHURCH: ALL</option>
                    {churches.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                  <select value={nfSeries} onChange={(e) => setNfSeries(e.target.value)} style={selStyle} disabled={seriesList.length === 0}>
                    <option value="all">SERIES: ALL</option>
                    {seriesList.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
              )}

              {studyNotes.length === 0 ? (
                <div style={{ color: C.faded, fontSize: 13.5, fontStyle: "italic", lineHeight: 1.6 }}>
                  Long-form notes anchored to passages — for sermon prep, teaching outlines, studies, and notes taken while listening to sermons (with pastor, church, and series recorded for sorting later). Quick verse annotations live inline in the text.
                </div>
              ) : filtered.length === 0 ? (
                <div style={{ color: C.faded, fontSize: 13, fontStyle: "italic" }}>No notes match the current filters.</div>
              ) : (
                filtered.map((n) => (
                  <div key={n.id} onClick={() => openEditor(n)} style={{ border: `1px solid ${C.rule}`, background: C.paper, padding: "12px 14px", marginBottom: 10, cursor: "pointer" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 8 }}>
                      <span style={{ fontFamily: "'Spectral', serif", fontWeight: 700, fontSize: 15 }}>{n.title}</span>
                      <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 8.5, letterSpacing: ".1em", color: C.paper, background: n.kind === "sermon" ? C.oxblood : C.gold, padding: "1px 6px" }}>{n.kind.toUpperCase()}</span>
                    </div>
                    <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 10, color: C.oxblood, margin: "4px 0" }}>
                      {n.book} {n.chapter}:{n.from}–{n.to} · {n.updated}
                    </div>
                    {n.kind === "sermon" && (n.pastor || n.church || n.series) && (
                      <div style={{ fontSize: 12, color: "#3d382c", margin: "2px 0" }}>
                        {[n.pastor, n.church, n.series].filter(Boolean).join(" · ")}
                      </div>
                    )}
                    {n.tags.length > 0 && (
                      <div style={{ display: "flex", gap: 4, flexWrap: "wrap", marginTop: 4 }}>
                        {n.tags.map((t) => <span key={t} style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 9, background: "#e9e2d0", color: C.faded, padding: "1px 6px" }}>#{t}</span>)}
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
            );
          })()}

          {panelTab === "lexicon" && (
            lex ? (
              <div>
                <div style={{ fontSize: 34, fontWeight: 400, lineHeight: 1 }}>{lex.lemma}</div>
                <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 11, color: C.oxblood, letterSpacing: ".1em", margin: "6px 0 2px" }}>
                  {activeStrongs} · {lex.translit}
                </div>
                <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 10, color: C.faded, letterSpacing: ".08em", marginBottom: 14 }}>
                  {lex.pos} · {lex.usage}
                </div>
                <div style={{ width: 32, height: 2, background: C.gold, marginBottom: 14 }} />
                <p style={{ fontSize: 14, lineHeight: 1.65, margin: "0 0 16px" }}>{lex.def}</p>
                <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 10, letterSpacing: ".12em", color: C.faded, marginBottom: 8 }}>KEY OCCURRENCES</div>
                {lex.refs.map((r) => (
                  <div key={r} style={{ fontSize: 13, padding: "6px 0", borderBottom: `1px solid ${C.rule}`, color: C.oxblood, cursor: "pointer" }}>{r}</div>
                ))}
              </div>
            ) : (
              <div style={{ color: C.faded, fontSize: 14, fontStyle: "italic", lineHeight: 1.6 }}>
                Tap any Greek word in the text to open its lexicon entry — lemma, parsing, definition, and key occurrences.
              </div>
            )
          )}

          {panelTab === "exegesis" && (() => {
            // Corpus in scope = commentary sources passing the active era/tradition filters
            const inScope = [...new Set(
              Object.values(COMMENTARY).flat()
                .filter((c) => activeEras.includes(c.era) && activeTrads.includes(c.trad))
                .map((c) => `${c.src.split(",")[0]} (${TRADITIONS[c.trad]})`)
            )];
            const calvinIn = activeEras.includes("reformers") && activeTrads.includes("reformed");
            const chrysIn = activeEras.includes("fathers") && activeTrads.includes("patristic");
            return (
              <div>
                <div style={{ border: `1px solid ${C.rule}`, background: C.paper, padding: 16, marginBottom: 14 }}>
                  <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 10, letterSpacing: ".12em", color: C.gold, marginBottom: 8 }}>
                    EXEGETICAL COMPILER · SOURCE-CITED
                  </div>
                  <p style={{ fontSize: 13.5, lineHeight: 1.6, margin: 0 }}>
                    The compiler only retrieves and cites sources matching your commentary filters. Lexical and grammatical data (Greek text, morphology, Strong's) is always in scope.
                  </p>
                </div>

                <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 10, letterSpacing: ".12em", color: C.faded, marginBottom: 8 }}>
                  COMMENTARY CORPUS IN SCOPE ({inScope.length})
                </div>
                {inScope.length === 0 ? (
                  <div style={{ border: `1px dashed ${C.oxblood}`, padding: "10px 12px", fontSize: 13, color: C.oxblood, marginBottom: 16 }}>
                    All commentary sources are filtered out. The compiler will produce a grammatical-lexical analysis only, with no interpretive synthesis. Adjust ⚙ FILTERS to widen the corpus.
                  </div>
                ) : (
                  <div style={{ marginBottom: 16 }}>
                    {inScope.map((s) => (
                      <div key={s} style={{ fontSize: 12, padding: "4px 0", borderBottom: `1px solid ${C.rule}`, color: "#3d382c" }}>{s}</div>
                    ))}
                  </div>
                )}

                <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 10, letterSpacing: ".12em", color: C.faded, marginBottom: 8, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span>SAMPLE OUTPUT — JOHN 1:1</span>
                  <button onClick={() => insertIntoNote(
                    `The imperfect ἦν (G1510) in all three clauses asserts the Word's continuous, eternal existence — contrasted with ἐγένετο (G1096) used of creation in v.3. The anarthrous θεός in 1:1c is qualitative: the Word is fully divine yet personally distinct from the Father.`,
                    `AI Exegesis on John 1:1 [Lexicon G1510, G2316, G4314${calvinIn ? "; Calvin on Jn 1:3" : ""}${chrysIn ? "; Chrysostom, Hom. II" : ""}]`
                  )} style={{ fontFamily: "inherit", fontSize: 9, letterSpacing: ".1em", padding: "2px 8px", border: `1px solid ${C.gold}`, background: "transparent", color: C.gold, cursor: "pointer" }}>
                    + NOTE
                  </button>
                </div>
                <p style={{ fontSize: 13.5, lineHeight: 1.65 }}>
                  The imperfect <em>ἦν</em> (G1510) in all three clauses asserts the Word's continuous, eternal existence — deliberately contrasted with <em>ἐγένετο</em> (G1096, "came into being") used of creation in v.3 <span style={{ color: C.oxblood }}>[Lexicon G1510{calvinIn ? "; Calvin on Jn 1:3" : ""}]</span>. The anarthrous <em>θεός</em> in 1:1c is qualitative: the Word is fully divine yet personally distinct from the Father, whom He is <em>πρός</em> — face-to-face with <span style={{ color: C.oxblood }}>[Lexicon G2316, G4314{chrysIn ? "; Chrysostom, Hom. II" : ""}]</span>.
                  {!calvinIn && !chrysIn && inScope.length > 0 && (
                    <span style={{ display: "block", marginTop: 8, fontSize: 12, color: C.faded, fontStyle: "italic" }}>
                      Interpretive citations limited to your selected corpus; this sample's full citations draw on sources currently filtered out.
                    </span>
                  )}
                </p>
              </div>
            );
          })()}
        </aside>
        )}
      </div>

      {/* STUDY NOTE EDITOR — full overlay */}
      {editorOpen && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(26,24,18,.45)", zIndex: 50, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }} onClick={() => setEditorOpen(false)}>
          <div onClick={(e) => e.stopPropagation()} style={{ background: C.paper, border: `1px solid ${C.ink}`, width: "100%", maxWidth: 760, maxHeight: "90vh", display: "flex", flexDirection: "column", boxShadow: "0 24px 60px rgba(26,24,18,.35)" }}>
            {/* Editor header */}
            <div style={{ padding: "16px 22px", borderBottom: `1px solid ${C.rule}`, display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
              <input value={snTitle} onChange={(e) => setSnTitle(e.target.value)} placeholder="Note title — e.g. 'The Eternal Word: Sermon Outline'"
                style={{ flex: 1, minWidth: 220, fontFamily: "'Spectral', serif", fontWeight: 700, fontSize: 19, border: "none", background: "transparent", outline: "none", color: C.ink }} />
              <div style={{ display: "flex", border: `1px solid ${C.rule}` }}>
                {["study", "sermon"].map((k) => (
                  <button key={k} onClick={() => setSnKind(k)} style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 10, letterSpacing: ".1em", padding: "5px 10px", border: "none", cursor: "pointer", background: snKind === k ? (k === "sermon" ? C.oxblood : C.gold) : "transparent", color: snKind === k ? C.paper : C.faded }}>{k.toUpperCase()}</button>
                ))}
              </div>
            </div>

            {/* Sermon metadata — pastor, church, series */}
            {snKind === "sermon" && (
              <div style={{ padding: "10px 22px", borderBottom: `1px solid ${C.rule}`, background: "#f9f1f1", display: "flex", gap: 14, alignItems: "center", flexWrap: "wrap", fontFamily: "'IBM Plex Mono', monospace", fontSize: 11 }}>
                <span style={{ color: C.oxblood, letterSpacing: ".1em", fontSize: 9 }}>SERMON INFO</span>
                <input value={snPastor} onChange={(e) => setSnPastor(e.target.value)} placeholder="Pastor / Speaker"
                  style={{ flex: 1, minWidth: 130, fontFamily: "inherit", fontSize: 11, padding: "4px 8px", border: `1px solid ${C.rule}`, background: C.paper, outline: "none" }} />
                <input value={snChurch} onChange={(e) => setSnChurch(e.target.value)} placeholder="Church"
                  style={{ flex: 1, minWidth: 130, fontFamily: "inherit", fontSize: 11, padding: "4px 8px", border: `1px solid ${C.rule}`, background: C.paper, outline: "none" }} />
                <input value={snSeries} onChange={(e) => setSnSeries(e.target.value)} placeholder="Sermon series"
                  style={{ flex: 1, minWidth: 130, fontFamily: "inherit", fontSize: 11, padding: "4px 8px", border: `1px solid ${C.rule}`, background: C.paper, outline: "none" }} />
              </div>
            )}

            {/* Passage anchor + tags */}
            <div style={{ padding: "10px 22px", borderBottom: `1px solid ${C.rule}`, display: "flex", gap: 16, alignItems: "center", flexWrap: "wrap", fontFamily: "'IBM Plex Mono', monospace", fontSize: 11 }}>
              <span style={{ color: C.faded, letterSpacing: ".1em", fontSize: 9 }}>PASSAGE</span>
              <span style={{ color: C.oxblood }}>{book} {chapter}:</span>
              <select value={snFrom} onChange={(e) => setSnFrom(+e.target.value)} style={{ fontFamily: "inherit", fontSize: 11, padding: "3px 5px", border: `1px solid ${C.rule}`, background: C.paper }}>
                {verses.map((v) => <option key={v} value={v}>{v}</option>)}
              </select>
              <span style={{ color: C.faded }}>to</span>
              <select value={snTo} onChange={(e) => setSnTo(+e.target.value)} style={{ fontFamily: "inherit", fontSize: 11, padding: "3px 5px", border: `1px solid ${C.rule}`, background: C.paper }}>
                {verses.map((v) => <option key={v} value={v}>{v}</option>)}
              </select>
              <span style={{ width: 1, background: C.rule, alignSelf: "stretch" }} />
              <span style={{ color: C.faded, letterSpacing: ".1em", fontSize: 9 }}>TAGS</span>
              <input value={snTags} onChange={(e) => setSnTags(e.target.value)} placeholder="christology, advent, week-3"
                style={{ flex: 1, minWidth: 160, fontFamily: "inherit", fontSize: 11, padding: "3px 6px", border: `1px solid ${C.rule}`, background: C.paper, outline: "none" }} />
            </div>

            {/* Toolbar */}
            <div style={{ padding: "8px 22px", borderBottom: `1px solid ${C.rule}`, display: "flex", gap: 6, alignItems: "center" }}>
              {[["**", "**", "B"], ["*", "*", "I"], ["> ", "", "❝"], ["## ", "", "H"]].map(([pre, post, label]) => (
                <button key={label} className="tbtn" style={{ fontWeight: label === "B" ? 700 : 400, fontStyle: label === "I" ? "italic" : "normal" }}
                  onClick={() => setSnBody((b) => b + (b && !b.endsWith("\n") && !post ? "\n" : "") + pre + (post ? "text" + post : ""))}>{label}</button>
              ))}
              <button className="tbtn" onClick={() => setSnBody((b) => b + `${book} ${chapter}:${snFrom}${snTo !== snFrom ? "–" + snTo : ""}`)}>+ VERSE REF</button>
              <span style={{ marginLeft: "auto", fontFamily: "'IBM Plex Mono', monospace", fontSize: 9, color: C.faded, letterSpacing: ".08em" }}>MARKDOWN: **bold** *italic* &gt; quote ## heading</span>
            </div>

            {/* Split: write + preview */}
            <div style={{ flex: 1, display: "flex", minHeight: 280, overflow: "hidden" }}>
              <textarea value={snBody} onChange={(e) => setSnBody(e.target.value)} placeholder={"## I. The Word Was (v.1a)\nThe imperfect ἦν asserts continuous existence…\n\n> Key quote from Chrysostom here\n\n**Application:** …"}
                style={{ flex: 1, padding: "16px 22px", border: "none", borderRight: `1px solid ${C.rule}`, background: "#fdfbf3", fontFamily: "'IBM Plex Mono', monospace", fontSize: 13, lineHeight: 1.7, resize: "none", outline: "none", color: C.ink }} />
              <div style={{ flex: 1, padding: "16px 22px", overflowY: "auto", fontSize: 14, lineHeight: 1.65 }} dangerouslySetInnerHTML={{ __html: md(snBody) || '<span style="color:#6b6353;font-style:italic">Live preview…</span>' }} />
            </div>

            {/* Footer */}
            <div style={{ padding: "12px 22px", borderTop: `1px solid ${C.rule}`, display: "flex", gap: 8, justifyContent: "space-between" }}>
              <div>
                {editingId && <button className="tbtn" style={{ borderColor: C.oxblood, color: C.oxblood }} onClick={() => { deleteStudyNote(editingId); setEditorOpen(false); }}>DELETE</button>}
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <button className="tbtn" onClick={() => setEditorOpen(false)}>CANCEL</button>
                <button className="tbtn on" onClick={saveStudyNote}>SAVE NOTE</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
