import { useState } from "react";
const layers = [
  [
    "Python & APIs",
    "Python · FastAPI · Flask",
    "The API validates requests and gives clients one entry point to the gateway.",
  ],
  [
    "Model access",
    "LiteLLM · Azure OpenAI",
    "Classifiers match the request to a model tier before calling a provider.",
  ],
  [
    "Agentic AI",
    "MCP · A2A · LangGraph",
    "Agents discover tools and coordinate actions. In PostWave, a graph coordinates draft generation and review.",
  ],
  [
    "Retrieval",
    "Milvus · Azure AI Search",
    "Find relevant passages and rerank them before passing context to a model.",
  ],
  [
    "Data & caching",
    "SQL · Redis · Pandas",
    "Database checks validate records. A cache can avoid repeating expensive lookups.",
  ],
  [
    "Infrastructure",
    "Docker · Kubernetes · Azure Container Registry",
    "Containers package API and model services for repeatable deployment.",
  ],
  [
    "Reliability",
    "Pytest · Regression tests · Load testing",
    "Compare outputs with baselines and monitor latency under concurrent requests.",
  ],
];
export default function Ecosystem() {
  const [active, set] = useState(0);
  const [title, tools, note] = layers[active];
  return (
    <div className="ecosystem">
      <div className="modules">
        {layers.map(([name], i) => (
          <button key={name} aria-pressed={active === i} onClick={() => set(i)}>
            <span>0{i + 1}</span>
            {name}
          </button>
        ))}
      </div>
      <div className="module-detail" aria-live="polite">
        <div key={title}>
          <small>Layer 0{active + 1} / 07</small>
          <h3>{title}</h3>
          <strong>{tools}</strong>
          <p>{note}</p>
          <a href="/ai-lab/">Trace a workflow in AI Lab ↗</a>
        </div>
      </div>
    </div>
  );
}
