import { matchJob } from "../lib/match";
import { claims, survives } from "../lib/council";
import { measure, rocAuc, samples } from "../lib/evals";
import { answer, retrieve } from "../lib/rag";
import { runToolCall } from "../lib/tools";

describe("retrieval", () => {
  it.each([["Which projects use voice?", ["c8", "c2"]], ["What does the Skeptic agent do?", ["c4"]], ["Did he play cricket?", ["c7"]]])("finds the right note for %s", (q, ids) => {
    const hits = retrieve(q);
    expect(ids).toContain(hits[0].id);
    expect(answer(hits).source).toBe(hits[0].source);
  });
  it.each(["What is his salary?", "", "???", "the of and"])("refuses to guess for %j", (q) => {
    expect(answer(retrieve(q)).source).toBeUndefined();
  });
});

describe("tool calls", () => {
  it("prices a valid call in code", () => expect(runToolCall('{"item":"milk","qty":2}')).toEqual({ ok: true, item: "milk", qty: 2, total: 56 }));
  it("reports broken JSON as a parse failure", () => expect(runToolCall("{")).toMatchObject({ ok: false, stage: "parse" }));
  it.each(['{"item":"milk","qty":"two"}', '{"item":"moon rice","qty":1}', '{"item":"tea","qty":1,"price":1}', '{"item":"toString","qty":1}', '{"item":"milk","qty":0}', "[]", "null"])("rejects %s", (raw) => {
    expect(runToolCall(raw)).toMatchObject({ ok: false, stage: "schema" });
  });
});

describe("evals", () => {
  it("counts every sample once", () => { const m = measure(samples, 0.5); expect(m.tp + m.fp + m.fn + m.tn).toBe(samples.length); });
  it("has no precision when nothing passes", () => expect(measure(samples, 1.1).precision).toBeNull());
  it("scores perfect and reversed rankings", () => {
    const s = [{ score: 0.9, good: true }, { score: 0.1, good: false }];
    expect(rocAuc(s)).toBe(1);
    expect(rocAuc(s.map((x) => ({ ...x, good: !x.good })))).toBe(0);
  });
});

it("the Skeptic drops single-signal claims", () => {
  expect(claims.filter((c) => survives(c, true))).toHaveLength(2);
  expect(claims.filter((c) => survives(c, false))).toHaveLength(4);
});

it("does not mistake JavaScript for Java, or going for Go", () => {
  expect(matchJob("JavaScript developer, always going places. Go above and beyond.").map((f) => f.name)).toEqual(["JavaScript"]);
});

it("never claims a skill that is missing from the site", () => {
  const levels = Object.fromEntries(matchJob("Go, Rust, Terraform").map((f) => [f.name, f.level]));
  expect(levels).toEqual({ Go: "have", Terraform: "bench", Rust: "gap" });
});
