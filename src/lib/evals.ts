export type Sample = { score: number; good: boolean };

// Sample scores for the demo. `good` is the human label: pronounced correctly or not.
export const samples: Sample[] = [
  [0.08, 0], [0.15, 0], [0.22, 0], [0.27, 0], [0.33, 0], [0.38, 1], [0.42, 0], [0.47, 0], [0.52, 1], [0.56, 0],
  [0.61, 1], [0.66, 1], [0.7, 0], [0.74, 1], [0.79, 1], [0.84, 1], [0.88, 1], [0.93, 1], [0.97, 1],
].map(([score, good]) => ({ score, good: !!good }));

export function measure(data: Sample[], threshold: number) {
  const n = (good: boolean, pass: boolean) => data.filter((s) => s.good === good && s.score >= threshold === pass).length;
  const tp = n(true, true), fp = n(false, true), fn = n(true, false), tn = n(false, false);
  return { tp, fp, fn, tn, precision: tp + fp ? tp / (tp + fp) : null, recall: tp + fn ? tp / (tp + fn) : null };
}

/** Chance that a random good sample outscores a random bad one. */
export function rocAuc(data: Sample[]) {
  const good = data.filter((s) => s.good), bad = data.filter((s) => !s.good);
  let wins = 0;
  good.forEach((g) => bad.forEach((b) => { wins += g.score > b.score ? 1 : g.score === b.score ? 0.5 : 0; }));
  return wins / (good.length * bad.length);
}
