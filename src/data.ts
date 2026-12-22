// All site content lives here. Edit this file to update the portfolio.

export const links = {
  email: "aryan602591@gmail.com",
  github: "https://github.com/aryanxsd",
  linkedin: "https://www.linkedin.com/in/priyanshu-aaryan-563b73254/",
  whatsapp: "https://wa.me/919934705658",
  valaxia: "https://valaxia.co.in",
  resume: "/resume.pdf",
};

const repo = (name: string) => `${links.github}/${name}`;

export type Job = {
  role: string; company: string; when: string; url?: string;
  scene: "platform" | "voice" | "build"; points: string[]; tools: string[];
};

export const jobs: Job[] = [
  {
    role: "Platform Engineer (Intern)", company: "EagleView", when: "Oct 2026 to now", scene: "platform",
    points: [
      "Build automations with Python, n8n and MCP connectors that link internal tools and AWS services into the team's daily work.",
      "Support deployment and maintenance on AWS and the platform team's Kubernetes setup, working under senior engineers.",
      "Debug and improve those automations from team feedback so daily operations run reliably.",
    ],
    tools: ["Python", "MCP", "n8n", "AWS", "Kubernetes"],
  },
  {
    role: "GenAI Engineer (Intern)", company: "Hodos360.ai", when: "Aug to Oct 2026", scene: "voice",
    points: [
      "Added AI voice agents to production apps and websites, connected to existing services through REST APIs.",
      "Benchmarked a single prompt against multi-agent orchestration on latency, reliability and output quality to choose what went to production.",
      "Turned product requirements into features that could ship, and raised technical risks early.",
    ],
    tools: ["Voice agents", "LLMs", "Agent orchestration", "REST APIs"],
  },
  {
    role: "Full Stack Developer (Intern)", company: "Valaxia LLP", when: "Dec 2025 to Aug 2026", url: links.valaxia, scene: "build",
    points: [
      "Designed and built an AI-powered athlete discovery platform with React, Next.js, Node.js and PostgreSQL.",
      "Wrote the REST API contracts and database schema that kept frontend and backend consistent.",
      "Built authentication and validation middleware, then shipped the services with Docker and CI/CD.",
    ],
    tools: ["Next.js", "Node.js", "PostgreSQL", "Docker"],
  },
];

export type Project = { name: string; what: string; body: string; tools: string[]; code?: string; live?: string };

export const featured: Project[] = [
  {
    name: "ORACLE X", what: "Risk investigation run by a council of AI agents",
    body: "Agents often reach conflicting conclusions. ORACLE X puts six of them in a council on Snowflake Cortex, where a Skeptic challenges every finding before the report is written. Disagreements are shown, not averaged away. All data in the demo is synthetic.",
    tools: ["Snowflake Cortex Agents", "Next.js", "TypeScript", "Parameterised SQL"],
    code: repo("oracle-x"), live: "https://oracle-x-two.vercel.app",
  },
  {
    name: "SanskritAI", what: "A pronunciation tutor that listens",
    body: "Record a Sanskrit sentence and get feedback on each sound. A FastAPI speech engine compares what you said with what was expected, using XLS-R features and Goodness of Pronunciation scoring.",
    tools: ["XLS-R", "FastAPI", "React", "Node.js"],
    code: repo("Sanskrit-Ai-learning-platform"),
  },
];

export const projects: Project[] = [
  {
    name: "Mohalla Agent", what: "WhatsApp-style ordering for corner shops",
    body: "Customers order by text or voice in 11 languages and the shop's soundbox reads the order aloud. The model picks items and quantities; plain code sets every price. Hackathon prototype.",
    tools: ["Sarvam AI", "Speech to text", "Python"], code: repo("Mohalla.agent"),
  },
  {
    name: "Candidate screening RAG", what: "Interview questions grounded in a résumé",
    body: "Parses a résumé, retrieves role-specific notes from a small vector store I wrote, and asks questions that trace back to the text they came from.",
    tools: ["RAG", "FastAPI", "SQLite", "React"], code: repo("RAG_based_Resume_check"),
  },
  {
    name: "GPT-2 unlearning", what: "Making a fine-tuned model smaller",
    body: "Finds low-importance weights in a fine-tuned GPT-2, removes them, and compares the result with a distilled student model on IMDb reviews.",
    tools: ["Fine-tuning", "Pruning", "Distillation"], code: repo("-selective-unlearning-gpt2"),
  },
  {
    name: "Phantom Read", what: "A cross-chain bridge attack, simulated",
    body: "Independent security research. Shows how a malicious relayer can pass off data from a forked chain, then tests defences such as canonical block-hash checks.",
    tools: ["Solidity", "Anvil", "Node.js"],
  },
];

export const skills: { name: string; items: string[]; proof: string }[] = [
  { name: "LLMs and agents", items: ["LLM integration", "Multi-agent orchestration", "MCP connectors", "Tool calling", "RAG", "Voice agents", "Prompt design", "Snowflake Cortex Agents"], proof: "Used at EagleView and Hodos360.ai, and in ORACLE X" },
  { name: "Models and evaluation", items: ["PyTorch", "XLS-R", "GOP scoring", "GPT-2 fine-tuning", "Pruning and distillation", "Eval suites", "AI-judge scoring", "ROC-AUC"], proof: "Used in SanskritAI, ORACLE X and the GPT-2 work" },
  { name: "Backend and data", items: ["Python", "FastAPI", "Node.js", "Express", "Go", "REST APIs", "Microservices", "Auth middleware", "PostgreSQL", "MySQL", "SQL"], proof: "Used in every internship" },
  { name: "Cloud and delivery", items: ["AWS EC2, S3, IAM", "ECS and EKS", "Docker", "Kubernetes", "CI/CD", "n8n", "Monitoring and logging", "Linux"], proof: "Used at EagleView and Valaxia" },
  { name: "Frontend and testing", items: ["React", "Next.js", "TypeScript", "JavaScript", "Vitest", "Code review", "Git"], proof: "282 passing tests in ORACLE X" },
];

// Move an item into `skills` once you have built something with it.
export const bench: { name: string; items: string[] }[] = [
  { name: "Agents", items: ["Context engineering", "Agent memory", "LangGraph", "A2A protocol", "Computer-use agents"] },
  { name: "Retrieval", items: ["Vector databases (pgvector)", "Hybrid search and reranking", "GraphRAG", "Multimodal RAG"] },
  { name: "Models", items: ["LoRA and QLoRA", "Serving with vLLM", "Quantisation", "Small language models"] },
  { name: "Running it safely", items: ["LLMOps", "LLM observability (OpenTelemetry)", "Guardrails", "Prompt-injection defences", "Cost and latency tuning", "Terraform"] },
];

export const research = [
  { kind: "IEEE paper", title: "Sanskrit Mispronunciation Detection" },
  { kind: "IEEE paper", title: "Blockchain-Based Secure E-Voting" },
  { kind: "Patent, published", title: "Secure Network Framework Using Machine Learning for Intrusion Prevention" },
];

/** What the hero machine can make: a problem goes in, three steps happen, a real project comes out. */
export type Run = { problem: string; card: string; steps: [string, string, string]; crate: string; result: string; href: string; link: string };
export const runs: Run[] = [
  { problem: "AI agents disagree on a risk case", card: "Who is right?", steps: ["Six agents investigate", "A Skeptic tests each claim", "One report is written"], crate: "ORACLE X", result: "ORACLE X, a risk report that keeps disagreements visible.", href: "#oracle-x", link: "See ORACLE X" },
  { problem: "Did I pronounce that right?", card: "Did I say it right?", steps: ["Listens to a sentence", "Compares every sound", "Marks what to fix"], crate: "SanskritAI", result: "SanskritAI, a tutor that gives feedback on each sound.", href: "#sanskritai", link: "See SanskritAI" },
  { problem: "My shop takes orders by voice", card: "2 milk, 1 bread", steps: ["Turns speech into text", "Model picks the items", "Code sets the price"], crate: "Mohalla", result: "Mohalla Agent, voice ordering in 11 languages.", href: "#mohalla-agent", link: "See Mohalla Agent" },
  { problem: "Our tools don't talk to each other", card: "Connect our tools", steps: ["Wraps a tool in MCP", "AI app finds the tool", "Calls it when needed"], crate: "MCP", result: "MCP connectors, like the ones I build at EagleView.", href: "#labs", link: "Try the MCP demo" },
];
export const slug = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
