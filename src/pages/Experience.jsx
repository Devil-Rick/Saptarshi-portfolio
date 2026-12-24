import { useState } from "react";
import { roles } from "../career";

const overview = [
  [
    "2026 — Present",
    "I build AI services that connect applications to language models, tools and knowledge sources through a shared gateway.",
    [
      [
        "LLM gateways",
        "I used LiteLLM to integrate multiple providers behind OpenAI-compatible APIs and designed routing across Fast, Smart and Power tiers.",
      ],
      [
        "MCP & A2A",
        "I built secure MCP server registration and agent discovery based on capabilities and connection metadata.",
      ],
      [
        "RAG pipelines",
        "I prototyped document ingestion, vector retrieval and reranking with Azure AI Search and Milvus.",
      ],
    ],
  ],
  [
    "2022 — 2026",
    "I worked on QA automation and AI-assisted testing at Infosys in Pune, focusing on backend validation and billing data.",
    [
      [
        "Test automation",
        "I built a Python and Pytest framework covering 110+ automated cases with reusable fixtures and regression baselines.",
      ],
      [
        "AI-assisted testing",
        "I generated and reviewed 150+ test cases, checking for errors and duplicates before adding them to the suite.",
      ],
      [
        "Data quality",
        "I used Pandas and SQL to verify billing transformations and cut escaped data defects by 25%.",
      ],
    ],
  ],
  [
    "2020 — 2021",
    "I worked remotely on data preparation, exploratory analysis and model deployment at Innomatics Research Labs.",
    [
      [
        "Data preparation",
        "I cleaned and validated 50,000+ records using Pandas and NumPy. Reusable ETL scripts cut preprocessing time by 25%.",
      ],
      [
        "Analysis",
        "I used SQL to investigate anomalies and prepared visual reports with Matplotlib and Seaborn.",
      ],
      [
        "Deployment",
        "I deployed machine learning models through Flask and verified the data flow and outputs.",
      ],
    ],
  ],
];
export default function Experience() {
  const [active, set] = useState(0);
  return (
    <section className="view w" id="experience">
      <div className="career-heading">
        <h1>Engineering experience</h1>
        <p>
          My path from data science and test automation to building reliable AI
          systems with Python.
        </p>
      </div>
      <div className="career">
        <div className="roles" role="group" aria-label="Select a role">
          {roles.map(({ title, org, dates }, i) => (
            <button
              key={org}
              aria-pressed={active === i}
              aria-controls="contributions"
              title={dates}
              onClick={() => set(i)}
            >
              <strong>{overview[i][0]}</strong>
              {title.split(",")[0]}
            </button>
          ))}
        </div>
        <div id="contributions" aria-live="polite">
          {roles.map(({ title, org, dates, contributions, tools }, i) => (
            <article key={org} inert={active !== i} aria-hidden={active !== i}>
              <h2>{title.split(",")[0]}</h2>
              <p className="org-name">{org}</p>
              <p>{overview[i][1]}</p>
              <ul className="bl">
                {overview[i][2].map(([name, body]) => (
                  <li key={name}>
                    <b>{name}</b> — {body}
                  </li>
                ))}
              </ul>
              <details key={active}>
                <summary>Full contributions &amp; tools</summary>
                <strong>
                  {dates} · {title}
                </strong>
                <ul>
                  {contributions.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                <p>{tools.join(" · ")}</p>
              </details>
            </article>
          ))}
        </div>
      </div>
      <div className="prior">
        <div>
          Prior achievements at<strong>Infosys</strong>
        </div>
        <div>
          <b>110+</b>automated tests
        </div>
        <div>
          <b>150+</b>AI-assisted test cases
        </div>
        <div>
          <b>30%</b>less manual verification
        </div>
      </div>
    </section>
  );
}
