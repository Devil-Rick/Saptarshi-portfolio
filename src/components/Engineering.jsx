const expertise = [
  [
    "AI systems",
    "I connect model providers, agents and retrieval services through a shared gateway.",
  ],
  [
    "Backend development",
    "I build Python and FastAPI services with OpenAI-compatible interfaces.",
  ],
  [
    "Testing and reliability",
    "I check model responses and data transformations against regression baselines.",
  ],
  [
    "Deployment and monitoring",
    "I monitor Docker workers and track token usage, provider costs and latency.",
  ],
];
const stack = [
  [
    "Models",
    "Expose Azure OpenAI and other providers through LiteLLM using Chat Completions and Responses APIs.",
  ],
  [
    "Routing",
    "Match requests to Fast, Smart and Power tiers with regex, LLM and hybrid classifiers. Identify which knowledge sources a query needs.",
  ],
  [
    "Agents and tools",
    "Register MCP servers with authentication and access controls. Discover A2A agents by their advertised capabilities and endpoints.",
  ],
  [
    "Knowledge and retrieval",
    "Chunk documents, create embeddings and rerank vector search results from Azure AI Search and Milvus before adding context to the prompt.",
  ],
  [
    "Evaluation",
    "Validate outputs against expected results and measure throughput, P50 and P90 latency under concurrent load.",
  ],
];
const process = [
  [
    "Build reliable APIs",
    "I use consistent request formats across providers and check access before connecting tools.",
  ],
  [
    "Validate model behavior",
    "I review edge cases, remove duplicates and turn verified examples into reusable Pytest fixtures.",
  ],
  [
    "Measure and improve",
    "I compare routing results, response times and worker resource usage to identify bottlenecks.",
  ],
];
const toolkit = [
  [
    "AI and protocols",
    "LiteLLM · Azure OpenAI · RAG · MCP · A2A · Prompt engineering",
  ],
  [
    "Backend and data",
    "Python · FastAPI · Flask · REST · SQL · Redis · Pandas · NumPy · ETL",
  ],
  ["Vector search", "Embeddings · Milvus · Azure AI Search"],
  ["Delivery", "Docker · Kubernetes · Azure Container Registry · Git · CI/CD"],
  [
    "Quality",
    "Pytest · Selenium · Playwright (basic) · Regression and load testing",
  ],
];
export function Expertise() {
  return (
    <section className="expertise">
      <h2>Engineering expertise</h2>
      {expertise.map(([title, body]) => (
        <div key={title}>
          <h3>{title}</h3>
          <p>{body}</p>
        </div>
      ))}
    </section>
  );
}
export function Practice() {
  return (
    <>
      <section className="method">
        <h2>How I build</h2>
        <div className="steps">
          {process.map(([title, body], i) => (
            <div key={title}>
              <span>0{i + 1}</span>
              <h3>{title}</h3>
              <p>{body}</p>
            </div>
          ))}
        </div>
      </section>
      <div className="stack-columns">
        {[
          ["The AI stack I build", stack],
          ["Skills and tools", toolkit],
        ].map(([heading, items]) => (
          <section key={heading}>
            <h2>{heading}</h2>
            <dl>
              {items.map(([label, text]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{text}</dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
      </div>
    </>
  );
}
