export const resume = {
  name: "Thirumal Mahendra",
  shortName: "Mahendra T",
  title: "Java Full Stack Engineer | Spring Boot, React, Python & GenAI",
  location: "Bengaluru, India",
  email: "madhumankatha@gmail.com",
  profileImage: "/images/profile.jpg",
  resumePdf: "/assets/resume.pdf",
  summary:
    "Java Full Stack Engineer with 5+ years of experience shipping Spring Boot microservices, REST/SOAP APIs, event-driven Kafka/JMS pipelines, and React front ends—plus 1 year engineering production GenAI systems with LangChain, LangGraph, MCP servers, and self-hosted RAG.",
  about:
    "I architect and deliver resilient backend services and modern web applications using Java 8/17/21, Spring Boot, Hibernate/JPA, and React. Across 5+ years at Globalsoft Inc., I drove 30%–50% throughput gains on enterprise data connectors, containerized and deployed 10 microservices to Kubernetes via Helm and Argo CD, and built event-driven integrations across Oracle and Elasticsearch. Over the past year, I have focused on applied GenAI—shipping a WS-Security-authenticated MCP server for internal AI agents, deploying CPU-optimized quantized LLMs with llama.cpp and RAG pipelines, and pairing GitHub Copilot with rigorous code review and automated testing.",
  social: [
    {
      label: "GitHub",
      icon: "github",
      url: "https://github.com/madhumankatha/",
    },
    {
      label: "LinkedIn",
      icon: "linkedin",
      url: "https://www.linkedin.com/in/mahendra-t-bit/",
    },
    {
      label: "X",
      icon: "twitter",
      url: "https://x.com/t_mahendra11048",
    },
    {
      label: "Google Dev",
      icon: "badge",
      url: "https://g.dev/madhumankatha",
    },
  ],
  badges: [
    {
      title: "Google Developer Program",
      issuer: "Google Developers · g.dev/madhumankatha",
      image: "/images/badges/gdev-member.svg",
      url: "https://g.dev/madhumankatha",
    },
    {
      title: "Android & Web Ecosystem",
      issuer: "Google Developers · Learning Pathways",
      image: "/images/badges/android-badge.svg",
      url: "https://g.dev/madhumankatha",
    },
    {
      title: "Cloud & GenAI Pathways",
      issuer: "Google Developers · Applied AI",
      image: "/images/badges/cloud-ai-badge.svg",
      url: "https://g.dev/madhumankatha",
    },
  ],
  experience: [
    {
      role: "Software Engineer",
      company: "Globalsoft Inc.",
      period: "Aug 2023 – Present",
      location: "Bengaluru, India",
      highlights: [
        "Accelerated D&B CDI Connector throughput by 50% by diagnosing an API throttling bottleneck and engineering an adaptive back-off rate limiter with automated retries.",
        "Delivered the D&B CDI Connector for Informatica IDMC in Java within 7 months using the Informatica ICT SDK, authoring API contracts and validating in the INFAConnect sandbox.",
        "Built the DaaS 360 Connector Admin UI backend in 7 months with Spring Boot REST APIs, Spring Security, JPA, centralized exception handling, and automated test coverage.",
        "Containerized 10 Spring Boot microservices with Docker and shipped 100% of them to on-prem Kubernetes via Helm, Argo CD, Istio, and a 4-stage CI/CD pipeline.",
        "Engineered a production MCP server exposing D&B Direct Data Blocks SOAP services as AI agent tools with WS-Security authentication and strict PII isolation.",
        "Deployed a quantized Gemma GGUF LLM across a 3-node RHEL 9 CPU cluster in Python, integrated with a RAG pipeline and MCP tool execution.",
      ],
    },
    {
      role: "Associate Software Engineer",
      company: "Globalsoft Inc.",
      period: "Jul 2021 – Jul 2023",
      location: "Bengaluru, India",
      highlights: [
        "Implemented event-driven JMS messaging in the SOAP/REST integration layer (WSDL, JAX-RS), streaming D&B data to 3 Informatica MDM products (C360, E360, S360) on JBoss/Tomcat with Oracle and Elasticsearch.",
        "Increased D&B DaaS 360 Connector throughput by 30% by replacing sequential API calls with concurrent, asynchronous execution via CompletableFuture.",
        "Built REST/CRUD services and batch-processing jobs for the D&B Data Blocks Monitor using Spring Boot and JPA/Hibernate within 6 months, resolving key application security vulnerabilities.",
        "Developed JUnit/Mockito unit tests and mock REST services across 2 products to catch integration regressions prior to release.",
      ],
    },
  ],
  skills: [
    {
      category: "Backend & Microservices",
      icon: "server",
      items: [
        "Java 8/17/21",
        "Spring Boot",
        "Spring Security",
        "Spring Data JPA",
        "Hibernate",
        "REST & SOAP / JAX-RS",
        "Apache Kafka & JMS",
        "CompletableFuture",
      ],
    },
    {
      category: "Generative AI & Python",
      icon: "layers",
      items: [
        "Python",
        "FastAPI & Pydantic",
        "LangChain & LangGraph",
        "MCP Servers",
        "RAG & pgvector",
        "llama.cpp (GGUF)",
        "Multi-Agent Systems",
      ],
    },
    {
      category: "Frontend, Data & DevOps",
      icon: "code",
      items: [
        "React & JavaScript",
        "Docker & Kubernetes",
        "Helm & Argo CD",
        "Istio",
        "Oracle & PostgreSQL",
        "Elasticsearch",
        "GitHub Actions & Jenkins",
        "JUnit, Mockito & pytest",
      ],
    },
  ],
  education: [
    {
      degree: "Master of Computer Applications (MCA)",
      period: "2018 – 2021",
      institution: "Bangalore Institute of Technology, Bengaluru",
    },
    {
      degree: "Bachelor of Computer Applications (BCA)",
      period: "2015 – 2018",
      institution: "Surana Degree College, Bengaluru",
    },
  ],
};
