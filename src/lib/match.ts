import { bench, skills } from "../data";

export type Level = "have" | "bench" | "gap";
export type Found = { name: string; level: Level; proof: string };

// What to look for in a job post. `name` must be an item in data.ts, or it counts as a gap.
export const terms: [name: string, find: RegExp][] = [
  ["LLM integration", /\bLLMs?\b|large language model|generative ai|\bgen ?ai\b/i], ["Multi-agent orchestration", /multi-?agent|agentic|\bai agents?\b|agent orchestration/i],
  ["MCP connectors", /\bMCP\b|model context protocol/i], ["Tool calling", /tool[- ](calling|use)|function[- ]calling/i], ["RAG", /\bRAG\b|retrieval[- ]augmented/i],
  ["Voice agents", /voice (agent|ai|bot|assistant)|speech[- ]to[- ]text/i], ["Prompt design", /prompt (design|engineering)|prompting/i], ["Eval suites", /\bevals?\b|evaluation/i],
  ["PyTorch", /pytorch/i], ["GPT-2 fine-tuning", /fine-?tun/i], ["Python", /\bpython\b/i], ["FastAPI", /fast ?api/i], ["Node.js", /node\.?js|\bnode\b/i], ["Express", /express\.?js|\bExpress\b/],
  ["Go", /\bgolang\b|\bGo\b(?=\s*[,/).;]|\s+(and|or)\b)/], ["REST APIs", /\brest(ful)?\b[ -]?(api|service)?|\bapis?\b/i], ["Microservices", /micro-?services?/i], ["PostgreSQL", /postgres/i], ["MySQL", /mysql/i], ["SQL", /\bsql\b/i],
  ["AWS EC2, S3, IAM", /\baws\b|amazon web services/i], ["Docker", /docker|container/i], ["Kubernetes", /kubernetes|\bk8s\b/i], ["CI/CD", /ci ?\/ ?cd|continuous integration/i], ["n8n", /\bn8n\b/i], ["Monitoring and logging", /monitoring|logging/i], ["Linux", /linux|\bunix\b/i],
  ["React", /\breact\b/i], ["Next.js", /next\.?js/i], ["TypeScript", /typescript/i], ["JavaScript", /javascript/i], ["Git", /\bgit\b/i], ["Code review", /code reviews?/i],
  ["Context engineering", /context engineering/i], ["Agent memory", /agent memory/i], ["LangGraph", /langgraph/i], ["A2A protocol", /\bA2A\b/], ["Vector databases (pgvector)", /vector (db|database|store)s?|pgvector|pinecone|weaviate|qdrant|milvus|chroma/i],
  ["Hybrid search and reranking", /hybrid search|re-?rank/i], ["GraphRAG", /graph ?rag/i], ["LoRA and QLoRA", /\bq?lora\b/i], ["Serving with vLLM", /\bvllm\b/i], ["Quantisation", /quanti[sz]ation/i], ["LLMOps", /llm ?ops/i],
  ["LLM observability (OpenTelemetry)", /observability|opentelemetry|langfuse|langsmith/i], ["Guardrails", /guardrails?/i], ["Prompt-injection defences", /prompt[- ]injection/i], ["Terraform", /terraform|infrastructure as code/i],
  ["LangChain", /langchain/i], ["LlamaIndex", /llama ?index/i], ["TensorFlow", /tensorflow/i], ["scikit-learn", /scikit|sklearn/i], ["Java", /\bjava\b/i], ["C++", /\bc\+\+/i], ["C#", /\bc#|\.net\b/i], ["Rust", /\brust\b/i], ["Azure", /\bazure\b/i], ["Google Cloud", /\bgcp\b|google cloud|vertex ai/i],
  ["Kafka", /kafka/i], ["Redis", /redis/i], ["MongoDB", /mongo ?db/i], ["Spark", /\bspark\b/i], ["GraphQL", /graphql/i], ["Django", /django/i], ["Airflow", /airflow/i], ["MLflow", /mlflow/i],
];

export function matchJob(post: string): Found[] {
  return terms.filter(([, find]) => find.test(post)).map(([name]) => {
    const group = skills.find((s) => s.items.includes(name));
    if (group) return { name, level: "have", proof: group.proof };
    return { name, level: bench.some((b) => b.items.includes(name)) ? "bench" : "gap", proof: "" };
  });
}
