import { useState } from "react";
const tools = [
  "Python",
  "FastAPI",
  "LiteLLM",
  "Model routing",
  "MCP",
  "A2A",
  "RAG",
  "Milvus",
  "Azure AI Search",
  "Pytest",
  "Docker",
  "Kubernetes",
  "SQL",
  "Pandas",
  "Redis",
];
export default function Marquee() {
  const [paused, setPaused] = useState(false);
  return (
    <div className="marquee-strip">
      <b>Tech I work with</b>
      <div className="mq" role="region" aria-label="Technologies" tabIndex={0}>
        <div style={{ animationPlayState: paused ? "paused" : "running" }}>
          {[...tools, ...tools].map((tool, i) => (
            <span key={i} aria-hidden={i >= tools.length}>
              {tool}
            </span>
          ))}
        </div>
      </div>
      <button
        type="button"
        aria-label={paused ? "Resume technologies" : "Pause technologies"}
        onClick={() => setPaused(!paused)}
      >
        {paused ? "▶" : "Ⅱ"}
      </button>
    </div>
  );
}
