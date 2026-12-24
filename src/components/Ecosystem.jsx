import { useState } from "react";
import { projects } from "../data";
const layers = [
  [
    "Python",
    "Pandas · NumPy · SQL · ETL",
    "I used Python to reconcile billing records and check data transformations.",
    6,
  ],
  [
    "FastAPI",
    "REST APIs · Flask · Redis",
    "I use FastAPI to connect the PostWave editor to its generation and refinement workflows.",
    8,
  ],
  [
    "LLMs",
    "LiteLLM · Azure OpenAI · Model routing",
    "I integrated Chat Completions and Responses APIs and designed regex, LLM and hybrid classifiers to route requests across Fast, Smart and Power tiers.",
    0,
  ],
  [
    "RAG",
    "Milvus · Azure AI Search · Embeddings",
    "I prototyped ingestion, vector retrieval, reranking and context injection.",
    2,
  ],
  [
    "MCP",
    "MCP · A2A · Agent discovery",
    "I built server registration, access controls and agent discovery.",
    1,
  ],
  [
    "Docker",
    "Kubernetes · Azure Container Registry · Git · CI/CD",
    "I monitored Docker worker CPU and memory while measuring routing throughput and latency.",
    3,
  ],
  [
    "Evaluation",
    "Pytest · Selenium · Playwright (basic) · Regression testing",
    "I built a Pytest framework with reusable fixtures and regression baselines for backend data.",
    4,
  ],
];
export default function Ecosystem({ onOpen }) {
  const [active, set] = useState(null);
  const [title, tools, note, project] = layers[active] || [];
  return (
    <div
      className="ecosystem"
      onKeyDown={(e) => {
        if (e.key === "Escape") set(null);
      }}
    >
      <h2>Technology Map</h2>
      <div className="modules" role="group" aria-label="Explore technologies">
        {layers.map(([name], i) => (
          <button
            key={name}
            aria-pressed={active === i}
            aria-controls="layer-explanation"
            onClick={() => set(active === i ? null : i)}
          >
            {name}
          </button>
        ))}
      </div>
      <div id="layer-explanation" className="module-detail" aria-live="polite">
        {title && (
          <div key={title}>
            <h3>{title}</h3>
            <strong>{tools}</strong>
            <p>{note}</p>
            <button
              className="btn"
              aria-haspopup="dialog"
              onClick={() => onOpen([project], project)}
            >
              View {projects[project][0]} ↗
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
