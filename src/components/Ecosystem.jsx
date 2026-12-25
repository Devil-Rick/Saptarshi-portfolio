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
    "LiteLLM",
    "Azure OpenAI · Chat Completions · Responses API",
    "I used LiteLLM to unify provider access behind a single interface so applications could switch models without changing their request format.",
    0,
  ],
  [
    "Evaluation",
    "Pytest · Selenium · Playwright (basic) · Regression testing",
    "I built a Pytest framework with reusable fixtures and regression baselines for backend data.",
    4,
  ],
];
export default function Ecosystem({ onOpen }) {
  const [active, set] = useState(2);
  const [title, tools, note, project] = layers[active] || [];
  return (
    <div
      className="ecosystem"
      onKeyDown={(e) => {
        if (e.key === "Escape") set(null);
      }}
    >
      <h2>Technology Map</h2>
      <div className="map-layout">
        <div className="modules" role="group" aria-label="Explore technologies">
          <svg
            aria-hidden="true"
            viewBox="0 0 100 200"
            preserveAspectRatio="none"
          >
            {[25, 75, 125, 175].map((y, i) => (
              <path
                className={
                  active !== null && Math.floor(active / 2) === i
                    ? "linked"
                    : undefined
                }
                key={y}
                d={`M0 ${y} C35 ${y} 20 100 50 100 S65 ${y} 100 ${y}`}
              />
            ))}
          </svg>
          <span aria-hidden="true" className="hub">
            &lt;/&gt;
          </span>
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
        <div
          id="layer-explanation"
          className="module-detail"
          aria-live="polite"
        >
          {title ? (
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
          ) : (
            <div>
              <h3>From request to evaluation</h3>
              <p>
                Follow the map from Python and FastAPI through model access,
                retrieval and tools to deployment and testing. Select a
                technology to explore a project that uses it.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
