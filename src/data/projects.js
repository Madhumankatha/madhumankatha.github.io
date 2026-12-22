export const projects = [
  {
    title: "AI DevOps Assistant – Agentic Incident Investigation",
    description:
      "Self-contained FastAPI service where a local LLM agent investigates production incidents using 7 read-only diagnostic tools and outputs root-cause analysis as validated JSON. Runs 100% on CPU with zero external APIs, featuring health/readiness probes, structured logging, and a 13-test pytest suite.",
    tech: ["Python", "FastAPI", "Pydantic", "llama.cpp", "Docker", "pytest"],
    repo: "https://github.com/Madhumankatha/ai-devops-assistant",
    demo: "",
  },
  {
    title: "Enterprise SOAP-to-MCP AI Agent Server",
    description:
      "Production Model Context Protocol (MCP) server exposing D&B Direct Data Blocks SOAP services as structured AI agent tools, enforced with WS-Security authentication and strict PII isolation.",
    tech: ["Python", "MCP", "WS-Security", "SOAP", "PII Isolation"],
    repo: "",
    demo: "",
  },
  {
    title: "Self-Hosted Quantized Gemma LLM & RAG Platform",
    description:
      "CPU-optimized inference and retrieval platform running a quantized Gemma GGUF model across a 3-node RHEL 9 cluster, paired with a RAG pipeline and MCP tool execution for internal enterprise workflows.",
    tech: ["Python", "llama.cpp", "Gemma GGUF", "RAG", "RHEL 9"],
    repo: "",
    demo: "",
  },
  {
    title: "D&B CDI & DaaS 360 High-Throughput Connectors",
    description:
      "Enterprise Informatica IDMC and Spring Boot data connectors delivering 30%–50% throughput gains via adaptive back-off rate limiting and CompletableFuture async execution, deployed across 10 Kubernetes microservices via Helm and Argo CD.",
    tech: [
      "Java",
      "Spring Boot",
      "CompletableFuture",
      "Kubernetes",
      "Helm",
      "Argo CD",
    ],
    repo: "",
    demo: "",
  },
];
