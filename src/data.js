export const projects = [
  [
    "Enterprise AI gateway",
    "ai",
    "Multi-provider LLM access behind one API",
    "Part of the team building an enterprise AI gateway that unifies multiple LLM providers behind OpenAI-compatible APIs, with intelligent model routing.",
    [
      "Python",
      "FastAPI",
      "LiteLLM"
    ],
    0,
    "Rytqlk Technologies",
    "office",
    [
      "Unified multiple LLM providers (Azure OpenAI and others) behind OpenAI-compatible Chat Completions and Responses APIs.",
      "Designed intelligent model routing across Fast, Smart and Power tiers using regex-based, LLM-based and hybrid classifiers.",
      "Implemented an LLM-powered knowledge classifier that routes queries to the right knowledge sources."
    ],
    "2026 – now"
  ],
  [
    "MCP and A2A integrations",
    "ai",
    "Secure tool and agent connectivity",
    "Server registration, agent discovery and access controls so AI tools and agents can connect securely.",
    [
      "MCP",
      "A2A",
      "FastAPI"
    ],
    2,
    "Rytqlk Technologies",
    "office",
    [
      "Drove MCP server registration and management with authentication, credential handling and access controls.",
      "Built A2A agent discovery and registration using capabilities and connection metadata, preserving advertised invocation endpoints."
    ],
    "2026 – now"
  ],
  [
    "RAG pipeline prototypes",
    "ai data",
    "Retrieval on two vector stores",
    "Prototype retrieval pipelines covering ingestion, chunking, embeddings, retrieval, reranking and context injection.",
    [
      "Azure AI Search",
      "Milvus",
      "Embeddings"
    ],
    1,
    "Rytqlk Technologies",
    "office",
    [
      "Prototyped end-to-end RAG pipelines with Azure AI Search and Milvus.",
      "Covered document ingestion, chunking, embeddings, vector retrieval, reranking and LLM context injection."
    ],
    "2026 – now"
  ],
  [
    "LLM load-testing framework",
    "test",
    "P50 and P90 latency reporting",
    "A Python framework that simulates concurrent requests to validate routing and report latency percentiles and throughput.",
    [
      "Python",
      "Docker",
      "Load testing"
    ],
    1,
    "Rytqlk Technologies",
    "office",
    [
      "Built a Python mock-LLM framework for concurrent requests and routing validation.",
      "Reported P50 and P90 latency and throughput while monitoring Docker worker CPU and memory."
    ],
    "2026 – now"
  ],
  [
    "Pytest automation framework",
    "test",
    "110+ automated tests · 30% less manual effort",
    "A framework built from scratch for backend output and data validation, with reusable fixtures, parameterized datasets and regression baselines.",
    [
      "Python",
      "Pytest",
      "Pandas",
      "SQL"
    ],
    2,
    "Infosys",
    "office",
    [
      "Built the framework from scratch with reusable fixtures, parameterized datasets, expected-vs-actual assertions and regression baselines across 110+ test cases.",
      "Automated 50+ backend validation scenarios, cutting manual verification effort by 30% per release cycle.",
      "Created reusable utilities for test data, batch execution, logging and HTML reporting, improving framework stability by 20%."
    ],
    "2022 – 2026"
  ],
  [
    "AI-assisted test generation",
    "ai test",
    "150+ test cases generated",
    "Structured prompt engineering used to create functional, edge-case and negative scenarios, reviewed and validated before joining the suite.",
    [
      "Prompt engineering",
      "Generative AI",
      "Pytest"
    ],
    0,
    "Infosys",
    "office",
    [
      "Used generative AI with structured prompts to create 150+ test cases in batches.",
      "Covered functional, edge-case and negative scenarios.",
      "Reviewed and validated every generated case for accuracy and duplication before adding it to the Pytest suite."
    ],
    "2022 – 2026"
  ],
  [
    "Billing data-quality checks",
    "data test",
    "25% fewer escaped defects",
    "Pandas and SQL checks that clean, reconcile and verify billing-data transformations and referential integrity.",
    [
      "Pandas",
      "SQL",
      "Data validation"
    ],
    1,
    "Infosys",
    "office",
    [
      "Built Pandas and SQL checks to clean, reconcile and verify billing-data transformations.",
      "Verified referential integrity, reducing escaped data defects by 25%."
    ],
    "2022 – 2026"
  ],
  [
    "AI-designed portfolio website",
    "ai",
    "Designed with Claude · coded with Codex",
    "The original version of this website: designed with Claude and built with Codex through prompt engineering, iterative refinement and human-in-the-loop review.",
    [
      "Claude",
      "Codex",
      "Prompt engineering",
      "Generative UI",
      "HTML/CSS/JS"
    ],
    2,
    "Personal project",
    "personal",
    [
      "Briefed the design with structured prompts covering goals, audience and colour palette.",
      "Designed layouts, typography and copy with Claude, refining through conversation.",
      "Built the HTML, CSS and JavaScript with Codex, then reviewed every page, animation and detail myself."
    ],
    "2026"
  ],
  [
    "PostWave AI",
    "ai",
    "Multi-LLM routing",
    "A Python application that routes prompts across multiple LLMs, structures each request and formats the generated LinkedIn posts.",
    [
      "Python",
      "LLM APIs",
      "NLP", "React", "FastAPI", "LangChain", "LangGraph"
    ],
    0,
    "Personal project",
    "personal",
    [
      "Routes prompts across multiple LLMs.",
      "Structures each request and formats the generated LinkedIn posts.",
      "I built a React editor and FastAPI backend. A LangGraph workflow generates drafts with Gemini and Groq in parallel and can return a single successful draft.",
      "A Gemini judge compares the drafts. The author can preview refinements and decide what to keep before sharing."
    ],
    ""
  ],
  [
    "EDA on the AMEO 2015 dataset",
    "data",
    "50,000+ records · 10+ visual reports",
    "Exploratory analysis checking nulls, anomalies, transformations and statistical validity, presented as stakeholder-ready reports.",
    [
      "Python",
      "Pandas",
      "NumPy",
      "Seaborn"
    ],
    1,
    "Personal project",
    "personal",
    [
      "Analysed 50,000+ records for nulls, anomalies, transformations and statistical validity.",
      "Produced 10+ stakeholder-ready visual reports."
    ],
    ""
  ],
  [
    "Reusable ETL scripts",
    "data",
    "25% faster preprocessing",
    "Python ETL scripts that clean, transform and validate 50,000+ records, plus ML models deployed through Flask.",
    [
      "Python",
      "Pandas",
      "NumPy",
      "Flask"
    ],
    2,
    "Innomatics Research Labs",
    "personal",
    [
      "Cleaned, transformed and validated 50,000+ records with Pandas and NumPy.",
      "Cut preprocessing time by 25% with reusable ETL scripts.",
      "Deployed machine learning models through Flask and validated end-to-end data flow."
    ],
    "2020 – 21"
  ]
];
export const filters = [["all","All"],["office","Office work"],["personal","Personal"],["ai","AI"],["test","Testing"],["data","Data"]];
export const matchesFilter = (project, filter) => filter === "all" || `${project[1]} ${project[7]}`.split(" ").includes(filter);
