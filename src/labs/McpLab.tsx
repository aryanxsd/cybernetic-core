import type { CSSProperties } from "react";
import type { BotKind } from "../three/Bot3D";
import { BotRow } from "../three/lazy";
import { useSteps } from "./useSteps";

const nodes: { name: string; note: string; bot: BotKind }[] = [
  { name: "You", note: "ask a question", bot: "user" }, { name: "AI app", note: "model + MCP client", bot: "chief" },
  { name: "MCP server", note: "offers tools", bot: "plug" }, { name: "Internal API", note: "real data", bot: "store" },
];
const rpc = (o: object) => JSON.stringify({ jsonrpc: "2.0", ...o }, null, 2);
const steps: { from: number; to: number; tag: string; say: string; body: string }[] = [
  { from: 1, to: 2, tag: "initialize", say: "The app connects first. Both sides agree on a protocol version and what each can do.", body: rpc({ id: 1, method: "initialize", params: { protocolVersion: "2025-11-25", capabilities: {}, clientInfo: { name: "workshop", version: "1.0.0" } } }) },
  { from: 2, to: 1, tag: "capabilities", say: "The server replies that it offers tools. The client then confirms it is ready.", body: rpc({ id: 1, result: { protocolVersion: "2025-11-25", capabilities: { tools: {} }, serverInfo: { name: "deployments", version: "1.0.0" } } }) },
  { from: 1, to: 2, tag: "tools/list", say: "What can you do? The app asks, so nobody has to hard-code the tools.", body: rpc({ id: 2, method: "tools/list" }) },
  { from: 2, to: 1, tag: "1 tool", say: "Each tool comes with a description and a schema. The model reads these to decide when to use it.", body: rpc({ id: 2, result: { tools: [{ name: "list_deployments", description: "List recent deployments", inputSchema: { type: "object", properties: { day: { type: "string", enum: ["today", "yesterday"] } } } }] } }) },
  { from: 0, to: 1, tag: "question", say: "Now a person asks something. The model sees that a tool can answer it.", body: "What did we deploy today?" },
  { from: 1, to: 2, tag: "tools/call", say: "The model picks the tool and fills in the arguments. The app sends the call.", body: rpc({ id: 3, method: "tools/call", params: { name: "list_deployments", arguments: { day: "today" } } }) },
  { from: 2, to: 3, tag: "GET", say: "The server does the real work with its own credentials. The model never sees them.", body: "GET /deployments?day=today\nAuthorization: Bearer (kept on the server)" },
  { from: 3, to: 1, tag: "result", say: "The data travels back through the server as plain content the model can read.", body: rpc({ id: 3, result: { content: [{ type: "text", text: "search-api at 10:42, healthy. web-app at 11:15, healthy" }], isError: false } }) },
  { from: 1, to: 0, tag: "answer", say: "The model turns the result into an answer. Any other MCP app could reuse the same server.", body: "Two today: search-api at 10:42 and web-app at 11:15. Both are healthy." },
];

export function McpLab({ motion }: { motion: boolean }) {
  const { step, controls } = useSteps(steps.length, motion);
  const s = steps[step];
  return (
    <>
      <div className="stage">
        <div className="wire" style={{ "--n": nodes.length } as CSSProperties}>
          <div key={step} className="packet" style={{ "--from": s.from, "--to": s.to } as CSSProperties}>{s.tag}</div>
          <BotRow motion={motion} label={`${nodes[s.from].name} sends a message to ${nodes[s.to].name}`} bots={nodes.map((n, i) => ({ kind: n.bot, on: i === s.from || i === s.to }))} packet={{ from: s.from, to: s.to, id: step }} />
          {nodes.map((n, i) => <div key={n.name} className={`node ${i === s.from || i === s.to ? "active" : ""}`}><strong>{n.name}</strong><span>{n.note}</span></div>)}
        </div>
      </div>
      <div className="explain">
        <h3>MCP: one plug for every tool</h3>
        <p className="say" aria-live="polite">{s.say}</p>
        <p className="cap">Example message, made up for this demo</p>
        <pre tabIndex={0} aria-label="Message sent in this step">{s.body}</pre>
        {controls}
        <p className="used">Where I use it: MCP connectors for internal tools and AWS at EagleView. The messages here are a made-up example.</p>
      </div>
    </>
  );
}
