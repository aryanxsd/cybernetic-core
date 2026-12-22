// The rule from Mohalla Agent: the model chooses items and quantities, code sets prices.
export const catalog: Record<string, number> = { milk: 28, bread: 45, rice: 62, tea: 140 };

export type CallResult = { ok: true; total: number; item: string; qty: number } | { ok: false; stage: "parse" | "schema"; errors: string[] };

export function runToolCall(raw: string): CallResult {
  let args: unknown;
  try { args = JSON.parse(raw); } catch { return { ok: false, stage: "parse", errors: ["This isn't valid JSON"] }; }
  if (typeof args !== "object" || args === null || Array.isArray(args)) return { ok: false, stage: "schema", errors: ["Arguments must be an object"] };
  const a = args as Record<string, unknown>;
  const errors: string[] = [];
  if (typeof a.item !== "string" || !Object.hasOwn(catalog, a.item)) errors.push(`item must be one of: ${Object.keys(catalog).join(", ")}`);
  if (typeof a.qty !== "number" || !Number.isInteger(a.qty) || a.qty < 1 || a.qty > 20) errors.push("qty must be a whole number from 1 to 20");
  Object.keys(a).filter((k) => k !== "item" && k !== "qty").forEach((k) => errors.push(`${k} is not allowed`));
  if (errors.length) return { ok: false, stage: "schema", errors };
  const item = a.item as string, qty = a.qty as number;
  return { ok: true, item, qty, total: catalog[item] * qty };
}
