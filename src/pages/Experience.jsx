import About from "./About";
const layers = [
  [
    "Backend & APIs",
    "Python · FastAPI · Flask",
    "Validate incoming requests and expose a common API to clients.",
  ],
  [
    "LLM integration",
    "LiteLLM · Azure OpenAI",
    "Classify a request and route it to a model provider.",
  ],
  [
    "Agent orchestration",
    "LangGraph · MCP · A2A",
    "Coordinate tasks, discover agents and connect tools.",
  ],
  [
    "Retrieval",
    "Azure AI Search · Milvus",
    "Find and rerank evidence before generating an answer.",
  ],
  [
    "Databases & caching",
    "SQL · Redis",
    "Keep durable records and cache frequently accessed values.",
  ],
  [
    "Infrastructure",
    "Docker · Kubernetes · Azure Container Registry",
    "Package services and manage container workloads.",
  ],
  [
    "Evaluation & reliability",
    "Pytest · Selenium · Load testing",
    "Check output against baselines and measure latency under concurrency.",
  ],
];
const roles = [
  [
    "Aug 2026 – Present",
    "AI Software Developer",
    "Rytqlk Technologies",
    "I work on an enterprise AI gateway. I designed model routing, integrated providers behind OpenAI-compatible APIs and built MCP registration and A2A discovery. I also prototyped retrieval pipelines and built a mock LLM framework to measure latency and throughput.",
  ],
  [
    "Nov 2022 – Jul 2026",
    "Systems Engineer",
    "Infosys Ltd · Pune",
    "I built a Python and Pytest framework covering 110+ tests and reviewed 150+ AI-generated cases. Automating backend checks cut manual verification by 30% per release. Billing checks reduced escaped data defects by 25%. I also authored and ran 250+ cases per sprint and logged 35+ defects with root-cause analysis.",
  ],
  [
    "Oct 2020 – Mar 2021",
    "Data Science",
    "Innomatics Research Labs · Remote",
    "I validated over 50,000 records with Pandas, NumPy and SQL, built reusable ETL scripts that cut preprocessing time by 25%, and deployed machine learning models through Flask.",
  ],
];
export default function Experience() {
  return (
    <>
      <section className="split">
        <div>
          <small>03 / Expertise</small>
          <h2>Engineering layers</h2>
        </div>
        <div className="chain">
          {layers.map(([name, tools, desc]) => (
            <details key={name}>
              <summary>
                {name}
                <span>{tools}</span>
              </summary>
              <p>{desc}</p>
            </details>
          ))}
        </div>
      </section>
      <section className="split" id="experience" tabIndex={-1}>
        <div>
          <small>04 / Career</small>
          <h2>Experience</h2>
        </div>
        <div className="chain">
          {roles.map(([date, role, company, description]) => (
            <article key={company}>
              <small>{date}</small>
              <h3>{role}</h3>
              <strong>{company}</strong>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>
      <About />
    </>
  );
}
