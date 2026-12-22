// Where each demo result comes from. Keep these in step with the projects.

/** ORACLE X README, section 4: the documented demo case, M044. All synthetic. */
export const oracleCase = {
  name: "Harborview (M044)", band: "Elevated", first: 66.68, adjusted: 55.56,
  evidence: [
    { kind: "against", label: "Against the risk", n: 18 },
    { kind: "for", label: "For the risk", n: 14 },
    { kind: "missing", label: "Missing", n: 8 },
    { kind: "neutral", label: "Neutral", n: 2 },
  ],
};

/** SanskritAI, model/pronunciation_report.md: 35 sounds, two of them wrong. */
export const spoken: { sound: string; wrong?: true }[][] = [
  "m ā t ā p i t ṛ bh y ā m", "j a g a t o", "n a m o", "v ā m ā r dh! a j! ā n a y e",
].map((word) => word.split(" ").map((s) => (s.endsWith("!") ? { sound: s.slice(0, -1), wrong: true } : { sound: s })));

/** The same rule as compute_real_score in SanskritAI: correct sounds over all sounds, rounded down. */
export function score(words = spoken) {
  const all = words.flat(), right = all.filter((s) => !s.wrong).length;
  return { right, total: all.length, percent: Math.floor((right / all.length) * 100) };
}

/** Mohalla Agent: the order from its own test suite, with prices from catalog.py. */
export const order = {
  said: "2 kg atta aur 1 Amul butter bhej do, 7 baje tak",
  lines: [{ name: "Atta", qty: 2, unit: "kg", price: 48 }, { name: "Amul butter", qty: 1, unit: "packet", price: 58 }],
  soundbox: "नया ऑर्डर। 2 किलो आटा, 1 पैकेट अमूल बटर। डिलीवरी 7 बजे तक।",
};
export const billTotal = (lines = order.lines) => lines.reduce((sum, l) => sum + Math.round(l.qty * l.price), 0);
