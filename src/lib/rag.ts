// A small, real retriever: TF-IDF vectors compared by cosine similarity.
export type Chunk = { id: string; source: string; text: string };
export type Hit = Chunk & { score: number };

export const chunks: Chunk[] = [
  { id: "c1", source: "Résumé, EagleView", text: "At EagleView Priyanshu builds automations with Python, n8n workflows and MCP connectors that link internal tools and AWS services." },
  { id: "c2", source: "Résumé, Hodos360.ai", text: "At Hodos360.ai Priyanshu integrated AI voice agents into production apps and benchmarked a single prompt against multi-agent orchestration." },
  { id: "c3", source: "Résumé, Valaxia", text: "At Valaxia Priyanshu built an athlete discovery platform with React, Next.js, Node.js and PostgreSQL, deployed with Docker." },
  { id: "c4", source: "ORACLE X notes", text: "ORACLE X is a risk investigation platform with a council of six agents, where a Skeptic agent challenges every finding before synthesis." },
  { id: "c5", source: "SanskritAI notes", text: "SanskritAI scores Sanskrit pronunciation with XLS-R speech features and Goodness of Pronunciation, reaching 0.94 ROC-AUC on synthetic samples." },
  { id: "c6", source: "Résumé, education", text: "Priyanshu studied Electronics and Computer Engineering at Amrita Vishwa Vidyapeetham from 2022 to 2026." },
  { id: "c7", source: "Personal story", text: "Priyanshu played district level cricket and Delhi club cricket, which later led to the idea for SportsIn." },
  { id: "c8", source: "Mohalla Agent notes", text: "Mohalla Agent takes shop orders by voice in 11 languages; the model picks items and code sets the prices." },
];

const STOP = new Set("a an and are at be by can did do does for from has have he his how in is it its of on or that the to was what when where which who why with priyanshu priyanshus about tell me you your use used using project".split(" "));

export function tokenize(text: string): string[] {
  return (text.toLowerCase().match(/[a-z0-9][a-z0-9.+-]*/g) ?? [])
    .map((t) => t.replace(/[.\-+]+$/, "").replace(/(?<=[a-z]{3})s$/, ""))
    .filter((t) => t && !STOP.has(t));
}

export function retrieve(query: string, corpus: Chunk[] = chunks): Hit[] {
  const docs = corpus.map((c) => tokenize(`${c.source} ${c.text}`));
  const idf = (t: string) => Math.log((1 + docs.length) / (1 + docs.filter((d) => d.includes(t)).length)) + 1;
  const vec = (tokens: string[]) => {
    const v = new Map<string, number>();
    tokens.forEach((t) => v.set(t, (v.get(t) ?? 0) + 1));
    v.forEach((n, t) => v.set(t, n * idf(t)));
    return v;
  };
  const norm = (v: Map<string, number>) => Math.sqrt([...v.values()].reduce((s, x) => s + x * x, 0));
  const q = vec(tokenize(query));
  const qn = norm(q);
  return corpus
    .map((c, i) => {
      const d = vec(docs[i]);
      let dot = 0;
      q.forEach((x, t) => { dot += x * (d.get(t) ?? 0); });
      return { ...c, score: dot && qn ? dot / (qn * norm(d)) : 0 };
    })
    .sort((a, b) => b.score - a.score);
}

export const MIN_SCORE = 0.12;

/** Answers only from retrieved text, and says so when nothing is close enough. */
export function answer(hits: Hit[]): { text: string; source?: string } {
  const top = hits[0];
  if (!top || top.score < MIN_SCORE) return { text: "I don't have anything on that in my notes, so I won't guess." };
  return { text: top.text, source: top.source };
}
