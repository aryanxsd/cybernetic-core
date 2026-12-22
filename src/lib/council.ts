export type Claim = { text: string; indicators: string[]; challenge?: string };

export const claims: Claim[] = [
  { text: "Payments jumped far above this shop's normal level", indicators: ["Daily totals", "Card records"] },
  { text: "The owner is on a watchlist", indicators: ["Similar name"], challenge: "Only the name is similar. No ID or address matches." },
  { text: "Many cards were used from one device", indicators: ["Device log", "Card records"] },
  { text: "The shop moved money abroad to hide it", indicators: ["One wire transfer"], challenge: "One transfer is not a pattern. It could be a supplier." },
];

/** The Skeptic's rule: one weak signal is not enough to state a finding. */
export const survives = (c: Claim, skeptic: boolean) => !skeptic || c.indicators.length >= 2;
