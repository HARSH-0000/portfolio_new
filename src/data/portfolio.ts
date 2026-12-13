export interface ProjectArchitecture {
  pipeline: string[]
  tradeoffs: string
  highlights: string[]
}

export interface ProjectItem {
  id: string
  featured: boolean
  category: string
  title: string
  description: string
  tags: string[]
  metrics: string[]
  github: string
  architecture: ProjectArchitecture
}

export interface PipelineStageDetail {
  id: "data" | "model" | "deploy"
  stepLabel: string
  title: string
  summary: string
  projectRef: string
  tools: string[]
  metrics: { label: string; value: string }[]
  snippet: string
}

export const portfolio = {
  meta: {
    title: "Harsh Sharma — AI/ML Engineer",
    description:
      "AI/ML Engineer specializing in LangGraph multi-agent systems, Corrective RAG, PEFT/LoRA fine-tuning, and production FastAPI + Docker deployments.",
  },

  nav: {
    brand: "harsh.dev",
    links: [
      { label: "about", href: "#about" },
      { label: "experience", href: "#experience" },
      { label: "projects", href: "#projects" },
      { label: "skills", href: "#skills" },
      { label: "contact", href: "#contact" },
    ],
    hireMeEmail: "harsh.sharma4131@gmail.com",
  },

  hero: {
    availability: "Looking for 6-month internship · Available immediately",
    name: "Harsh Sharma",
    title: "AI/ML Engineer",
    tagline: "shipping multi-agent, RAG, vision systems and ML Models not just notebooks.",
    education:
      "Final-year B.Tech in Artificial Intelligence & Machine Learning at G.H. Raisoni College of Engineering and Management, Pune (2023–2027) · CGPA 8.6/10. Building ML models for predictions and AI models for providing reliable responses, along with creating agents for automating tasks.",
    cta: {
      projects: "#projects",
      resume: "/Harsh_SharmaResume.pdf",
      contact: "harsh.sharma4131@gmail.com",
    },
    location: "Pune, Maharashtra, India",
    phone: "+91 9767755630",
    linkedin: "https://www.linkedin.com/in/harsh-sharma4131",
    github: "https://github.com/HARSH-0000",
    leetcode: "https://leetcode.com/u/Inferr/",
  },

  about: {
    paragraphs: [
      "I'm a final-year AI/ML undergrad who builds across the full engineering path — data ingestion, model training or fine-tuning, LangGraph orchestration, FastAPI backends, and Dockerized deployment on AWS.",
      "On the GenAI side, I focus on  RAG (RAG) with grounding verification, multi-agent query routing, Model Context Protocol (MCP) tool servers, and PEFT/LoRA adapter routing. On the classic ML & vision side, I build PyTorch transfer-learning and image classification and recommendation systems.",
      "My goal is shipping measurable, reliable AI software.",
    ],
    stack: [
      { label: "role", value: "AI/ML Engineer" },
      { label: "focus", value: "Context Engineering, Harness Engineering, MLOPs" },
      { label: "degree", value: "B.Tech AI&ML (CGPA 8.6)" },
      { label: "leetcode", value: "200+ solved" },
      { label: "deploy", value: "Docker · AWS" },
    ],
  },

  pipelineStages: [
    {
      id: "data",
      stepLabel: "ingest · clean",
      title: "Ingestion, Chunking & Vector Indexing",
      summary:
        "Structured PDF/DOCX/image ingestion with MiniLM & Sentence-Transformer embeddings, approved-document metadata filtering, and Pinecone / ChromaDB / PostgreSQL persistence.",
      projectRef: "HR Enterprise Policy Assistant (CRAG)",
      tools: ["Sentence Transformers", "Pinecone", "ChromaDB", "PostgreSQL", "Pandas"],
      metrics: [
        { label: "Corpus gating", value: "Approved-only" },
        { label: "Citations", value: "Policy ID + Page" },
        { label: "MS COCO scale", value: "83k+ images" },
      ],
      snippet: `ingest(pdf) -> split_chunks(512, overlap=64)\n  |> embed("all-MiniLM-L6-v2")\n  |> upsert(pinecone, filter={"status": "approved"})`,
    },
    {
      id: "model",
      stepLabel: "train · eval",
      title: "Orchestration, Fine-Tuning & Grounding",
      summary:
        "LangGraph multi-agent routing (Simple / Verification / Complex), Corrective RAG relevance grading & reranking, plus PEFT/LoRA fine-tuning on frozen ViT-Base and ResNet-50 + LSTM transfer learning.",
      projectRef: "IRIUM · Vision Router · CRAG",
      tools: ["LangGraph", "PyTorch", "PEFT / LoRA", "Groq + Gemini", "VGG16 / ResNet-50"],
      metrics: [
        { label: "CRAG eval", value: "90% (40 Qs)" },
        { label: "LoRA footprint", value: "1.5 MB vs 350 MB" },
        { label: "Train speedup", value: "-40% time" },
      ],
      snippet: `route(query) -> ["simple" | "verify" | "complex"]\n  |> run_agents(planner, reader, evidence, writer, critic)\n  |> verify_grounding() or safe_fallback()`,
    },
    {
      id: "deploy",
      stepLabel: "serve · monitor",
      title: "Async FastAPI, SSE & Cloud Deployment",
      summary:
        "Async FastAPI endpoints with real-time SSE streaming, semantic caching, hot-swappable LoRA adapters, Docker containerization, Nginx reverse proxy, and AWS EC2 hosting.",
      projectRef: "IRIUM & VisionX ANPR",
      tools: ["FastAPI", "Docker", "AWS EC2", "Nginx", "GitHub Actions", "MCP"],
      metrics: [
        { label: "Complex latency", value: "<10s SSE" },
        { label: "Adapter swap", value: "~0ms overhead" },
        { label: "Live apps", value: "EC2 + Vercel" },
      ],
      snippet: `POST /api/research/stream (SSE)\n  -> semantic_cache.lookup() ?? langgraph.astream()\n  -> docker compose up -d @ aws-ec2 + nginx`,
    },
  ] satisfies PipelineStageDetail[],

  experience: {
    heading: "Industry experience building and shipping ML systems.",
    items: [
      {
        title: "Data Scientist Intern",
        period: "Aug 2025 — Oct 2025",
        duration: "3 mo",
        company: "Zidio Development",
        type: "Remote",
        bullets: [
          "Built an end-to-end image captioning pipeline using a CNN-LSTM encoder-decoder (ResNet-50 feature extraction + LSTM decoder) trained on the MS COCO dataset (83,000+ images).",
          "Engineered a transfer learning strategy by fine-tuning a pretrained ResNet-50 encoder while training the LSTM decoder from scratch, cutting training time by 40% without compromising caption quality.",
          "Deployed the model as an interactive Gradio web application supporting real-time image upload and caption generation.",
        ],
      },
    ],
    linkedinUrl: "https://www.linkedin.com/in/harsh-sharma4131",
  },

  projects: {
    heading: "Flagship AI/ML & Agentic Systems.",
    items: [
      {
        id: "irium",
        featured: true,
        category: "Agentic AI · Multi-Agent · FinTech",
        title: "IRIUM — Collaborative Multi-Agent Research System",
        description:
          "A FinTech research and document-analysis platform orchestrated with LangGraph. A router classifies queries into Simple, Verification, or Complex paths across an 8-agent pipeline with Tavily search, document parsing (PDF/DOCX/image), semantic caching, and real-time SSE responses under 10s.",
        tags: ["Python", "LangGraph", "FastAPI", "PostgreSQL", "Tavily", "Docker", "AWS EC2"],
        metrics: ["8-agent LangGraph", "<10s complex latency", "3-tier Groq/Gemini routing"],
        github: "https://github.com/HARSH-0000/FY_project",
        architecture: {
          pipeline: [
            "Query + File Upload (PDF/DOCX/Img)",
            "3-Tier Router (Simple / Verify / Complex)",
            "8-Agent LangGraph (Planner → Reader → Evidence → Writer → Critic)",
            "Groq Primary + Gemini Fallback + Semantic Cache",
            "FastAPI Async SSE + PostgreSQL Persistence",
          ],
          tradeoffs:
            "Routing simple queries away from the full 8-agent research loop and pairing Groq primary inference with Gemini fallback + semantic caching keeps complex research latency under 10s while controlling token cost.",
          highlights: [
            "Engineered LangGraph state workflows with PII detection, conversation memory, and observability modules.",
            "Built async FastAPI SSE streaming backed by PostgreSQL persistence and Tavily source attribution.",
            "Containerized with Docker and deployed behind Nginx on AWS EC2.",
          ],
        },
      },
      {
        id: "crag-hr",
        featured: true,
        category: "Corrective RAG · Enterprise AI",
        title: "HR Enterprise Policy Assistant (CRAG)",
        description:
          "A LangGraph Corrective RAG system that answers employee policy questions strictly from approved HR documents. Grades retrieval relevance, rewrites queries, reranks results, verifies grounding, and returns exact policy ID, page, and version citations—scoring 90% on a 40-question eval set.",
        tags: ["Python", "LangGraph", "LangChain", "Pinecone", "Groq", "FastAPI", "React", "Docker"],
        metrics: ["90% eval (40 Qs)", "Approved-doc filter", "Policy ID + page citations"],
        github: "https://github.com/HARSH-0000/HR-Enterprise-Policy-Assistant",
        architecture: {
          pipeline: [
            "PDF Ingestion (MiniLM Embeddings)",
            "Pinecone Store (status=approved filter)",
            "Retriever + Relevance Grader",
            "Query Rewriter & Reranker",
            "Grounding Verifier → Citation or Safe HR Fallback",
          ],
          tradeoffs:
            "Instead of letting the LLM answer from parametric memory on low-similarity retrievals, the CRAG graph rewrites/reranks and falls back to an explicit HR escalation message whenever grounding verification fails.",
          highlights: [
            "Scored 90% accuracy across a 40-question internal HR evaluation benchmark.",
            "Enforced metadata filtering so only `approved` policies enter the context window.",
            "Delivered a Dockerized FastAPI + React app with traceable policy ID, page, and version sources.",
          ],
        },
      },
      {
        id: "vision-router",
        featured: true,
        category: "Deep Learning · PEFT · Vision",
        title: "Multi-Tenant Vision Router (Hot-Swappable LoRA)",
        description:
          "An image-classification router built on a single frozen ViT-Base backbone with switchable 1.5 MB PEFT LoRA adapters across visual domains—replacing separate 350 MB fine-tuned checkpoints while preserving 90%+ accuracy and near-zero adapter switching overhead.",
        tags: ["Python", "PyTorch", "ViT-Base", "PEFT / LoRA", "FastAPI"],
        metrics: ["1.5 MB vs 350 MB", "90%+ domain accuracy", "1 shared base model"],
        github: "https://github.com/HARSH-0000/vision-router",
        architecture: {
          pipeline: [
            "Image + Domain Request",
            "Frozen google/vit-base-patch16-224",
            "LoRA Adapter Swap (Q/V Attention Projections)",
            "Domain-Masked Shared 10-Class Head",
            "FastAPI Low-Latency Inference",
          ],
          tradeoffs:
            "Retaining a unified 10-output classifier shape across domains while restricting logits at inference eliminates classifier head dimension mismatches when hot-swapping adapters in memory.",
          highlights: [
            "Targeted ViT query & value attention projections with isolated 1.5 MB PEFT LoRA modules.",
            "Served multiple domains (vehicles & animals on CIFAR-10 splits) from one base model in memory.",
            "Exposed domain-routed inference over FastAPI with near-zero adapter switch latency.",
          ],
        },
      },
      {
        id: "visionx-anpr",
        featured: true,
        category: "Computer Vision · Inference API",
        title: "VisionX — Automatic Number Plate Detection",
        description:
          "A FastAPI + Jinja2 web application for Automatic Number Plate Recognition supporting image uploads and webcam capture with runtime-configurable confidence, IoU, and image-size inference parameters.",
        tags: ["Python", "FastAPI", "YOLO", "OpenCV", "Jinja2", "JavaScript"],
        metrics: ["Live web + webcam", "Tunable conf / IoU / imgsz", "Deployed on DuckDNS"],
        github: "https://github.com/HARSH-0000/ANPR",
        architecture: {
          pipeline: [
            "Image Upload / Live Webcam",
            "FastAPI POST /predict",
            "Authenticated Upstream YOLO Endpoint",
            "Runtime Params (conf, iou, imgsz)",
            "Annotated Plate Response",
          ],
          tradeoffs:
            "Decoupling the FastAPI web layer from the hosted model inference endpoint via environment-secured API requests keeps the web app lightweight and lets users tune detection thresholds live.",
          highlights: [
            "Built `POST /predict` with configurable `conf`, `iou`, and `imgsz` parameters.",
            "Added Jinja2 frontend supporting both file uploads and live webcam frames.",
            "Deployed live at anpd.duckdns.org with backend API key isolation.",
          ],
        },
      },
      {
        id: "k8s-rag",
        featured: false,
        category: "RAG · DevOps · Langflow",
        title: "Kubernetes Troubleshooting Assistant",
        description:
          "A Langflow + ChromaDB RAG assistant grounded on curated Kubernetes documentation (Pods, Deployments, Services, Namespaces, and kubectl checks) that clearly separates verified evidence from assumptions.",
        tags: ["Python", "Langflow", "ChromaDB", "RAG", "Kubernetes"],
        metrics: ["Grounded kubectl help", "Chroma vector store"],
        github: "https://github.com/HARSH-0000/imesh-trouble-shooter",
        architecture: {
          pipeline: [
            "Curated K8s Knowledge Docs",
            "Text Splitter → Chroma Vector Store",
            "Semantic Retrieval",
            "Grounded Prompt → Concise Remediation",
          ],
          tradeoffs:
            "Restricts guidance to read-only diagnostic commands and explicitly refuses unsupported questions rather than guessing destructive cluster mutations.",
          highlights: [
            "One-time offline ingestion pipeline splitting local Kubernetes docs into Chroma embeddings.",
            "Prompt guardrails enforcing evidence-backed answers and safe `kubectl` troubleshooting steps.",
          ],
        },
      },
      {
        id: "mcp-tools",
        featured: false,
        category: "Agentic AI · MCP · Tooling",
        title: "Model Context Protocol (MCP) Tool Servers",
        description:
          "Hands-on Python 3.12 MCP servers exposing tools, resources, and prompts over stdio and Streamable HTTP transports, integrated with a Groq-powered multi-server agent and Docker packaging.",
        tags: ["Python", "MCP SDK", "Groq", "Streamable HTTP", "Docker", "uv"],
        metrics: ["stdio + Streamable HTTP", "Multi-server client group"],
        github: "https://github.com/HARSH-0000/mcp",
        architecture: {
          pipeline: [
            "Groq Natural-Language Agent",
            "MCP ClientSessionGroup",
            "stdio & Streamable HTTP Transports",
            "Calculator & Text Utilities MCP Servers",
          ],
          tradeoffs:
            "Implements both local stdio and networked Streamable HTTP transports in Docker so agents can compose multiple isolated tool servers cleanly.",
          highlights: [
            "Exposed calculator and text-utility tools, URI resources, and reusable prompt templates.",
            "Packaged the HTTP MCP server with Docker and `uv`.",
          ],
        },
      },
      {
        id: "neuroscan",
        featured: false,
        category: "Deep Learning · Medical CV",
        title: "Neuroscan — Brain Tumor Classification",
        description:
          "A PyTorch CNN classifier trained on brain MRI scans across four classes (glioma, meningioma, pituitary, no tumor), achieving 95%+ test accuracy via VGG16 transfer learning.",
        tags: ["Python", "PyTorch", "VGG16", "Transfer Learning", "Streamlit"],
        metrics: ["95%+ test accuracy", "4 MRI classes"],
        github: "https://github.com/HARSH-0000/brain_tumour",
        architecture: {
          pipeline: [
            "Brain MRI Upload",
            "Preprocessing & Normalization",
            "VGG16 Transfer-Learning Classifier",
            "4-Class Prediction + Confidence",
          ],
          tradeoffs:
            "Fine-tuned pretrained VGG16 convolutional features to converge accurately on limited medical MRI training data.",
          highlights: [
            "Achieved 95%+ test accuracy across 4 tumor classes.",
            "Deployed an interactive web UI returning real-time predictions with confidence scores.",
          ],
        },
      },
      {
        id: "medical-rag",
        featured: false,
        category: "AI · RAG · Healthcare",
        title: "Medical Assistant — LLM RAG Chatbot",
        description:
          "An end-to-end Retrieval-Augmented Generation chatbot pairing OpenAI LLMs with a Pinecone vector database to answer questions on medicines and drug interactions.",
        tags: ["Python", "LangChain", "Pinecone", "OpenAI", "Streamlit"],
        metrics: ["Pinecone vector retrieval", "Medical encyclopedia grounding"],
        github: "https://github.com/HARSH-0000/medical-chatbot",
        architecture: {
          pipeline: [
            "Medical Encyclopedia PDFs",
            "Chunking & Embeddings → Pinecone",
            "LangChain Retrieval Chain",
            "Streamlit Chat Interface",
          ],
          tradeoffs:
            "Grounded responses strictly in indexed medical encyclopedia passages to reduce unverified LLM claims.",
          highlights: [
            "Built end-to-end Pinecone ingestion and LangChain retrieval pipeline.",
            "Delivered a real-time Streamlit Q&A interface.",
          ],
        },
      },
    ] satisfies ProjectItem[],
  },

  marquee: [
    "LangGraph",
    "Corrective RAG",
    "Multi-Agent Systems",
    "PyTorch",
    "PEFT / LoRA",
    "FastAPI",
    "Model Context Protocol",
    "Pinecone",
    "PostgreSQL",
    "Docker",
    "AWS EC2",
    "Computer Vision",
  ],

  skills: {
    heading: "The stack, grouped how I actually use it.",
    groups: [
      {
        label: "Programming & Databases",
        items: ["Python", "SQL", "Java", "MySQL", "PostgreSQL"],
      },
      {
        label: "Generative AI & Agents",
        items: [
          "LangGraph",
          "LangChain",
          "RAG",
          "Corrective RAG (CRAG)",
          "Multi-Agent Systems",
          "Model Context Protocol (MCP)",
          "LoRA / QLoRA / PEFT",
          "Prompt Engineering",
          "Embeddings",
        ],
      },
      {
        label: "Deep Learning & Vision",
        items: ["PyTorch", "TensorFlow", "ViT-Base", "ResNet-50 / VGG16", "CNNs", "LSTMs", "Transformers", "YOLO", "OpenCV"],
      },
      {
        label: "Data Science & ML",
        items: ["XGBoost", "scikit-learn", "Classification & Regression", "Feature Engineering", "Transfer Learning", "Model Evaluation", "NumPy", "Pandas"],
      },
      {
        label: "Backend & Vector Stores",
        items: ["FastAPI", "Flask", "SSE Streaming", "Pinecone", "ChromaDB", "FAISS", "Sentence Transformers"],
      },
      {
        label: "Cloud & DevOps",
        items: ["Docker", "AWS (EC2, Security Groups)", "Nginx (Reverse Proxy)", "GitHub Actions", "Git", "Streamlit / Gradio"],
      },
    ],
  },

  credentials: {
    heading: "DSA, Certifications & Recognition",
    items: [
      "207 DSA problems solved on LeetCode (113 Easy · 90 Medium · 4 Hard)",
      "Generative AI — IBM",
      "Introduction to Data Science — Cisco",
      "Claude 101 — Anthropic",
      "Cloud Computing — Infosys",
    ],
  },

  contact: {
    heading: "Open to AI/ML roles and impactful collaborations — let's talk.",
    email: "harsh.sharma4131@gmail.com",
    resume: "/Harsh_SharmaResume.pdf",
    social: [
      { label: "GitHub", url: "https://github.com/HARSH-0000" },
      { label: "LinkedIn", url: "https://www.linkedin.com/in/harsh-sharma4131" },
      { label: "LeetCode", url: "https://leetcode.com/u/Inferr/" },
    ],
  },

  footer: {
    name: "Harsh Sharma",
  },
} as const

export type Portfolio = typeof portfolio
