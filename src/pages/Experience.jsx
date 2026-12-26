import { TimelineNode } from "../components/PageEntrance";
import { useState, useSyncExternalStore } from "react";
import { projects } from "../data";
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
const related = [
  [0, 1, 2, 3],
  [4, 5, 6],
  [9, 10],
];
const delivery = [
  [
    "Gateway and model routing",
    "I unified Azure OpenAI and other providers behind Chat Completions and Responses APIs. I built regex, LLM and hybrid classifiers to select a model tier and a knowledge classifier to pick relevant sources.",
  ],
  [
    "Tools and agents",
    "I added authentication, credential handling and access controls to MCP server registration. For A2A discovery I retained each agent’s capabilities, connection metadata and advertised endpoint.",
  ],
  [
    "Retrieval and context",
    "I prototyped a pipeline that chunks documents, embeds them and reranks results from Azure AI Search and Milvus before passing context to a model.",
  ],
  [
    "Evaluation and monitoring",
    "I built a mock LLM framework to validate routing under concurrency. I measured P50 and P90 latency and throughput alongside Docker CPU and memory, and built React dashboards for request volume, tokens, provider cost and tool usage.",
  ],
];
export default function Experience({ onOpen }) {
  const [selected, set] = useState(0);
  const mobile = useSyncExternalStore(subscribe, compactTimeline, () => false);
  const active = mobile ? selected : (selected ?? 0);
  return (
    <section className="view w" id="experience">
      <div className="career-heading">
        <h1>Engineering experience</h1>
        <p>
          My path from data science and test automation to building reliable AI
          systems with Python.
        </p>
      </div>
      {mobile ? (
        <Milestones active={active} set={set} onOpen={onOpen} />
      ) : (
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
                <TimelineNode />
                <strong>{overview[i][0]}</strong>
                {title.split(",")[0]}
              </button>
            ))}
          </div>
          <div id="contributions" aria-live="polite">
            {roles.map(({ title, org, dates }, i) => (
              <article
                key={org}
                inert={active !== i}
                aria-hidden={active !== i}
              >
                <h2>{title.split(",")[0]}</h2>
                <p className="org-name">
                  {org} <small>{dates}</small>
                </p>
                <RoleDetails i={i} active={active} />
              </article>
            ))}
          </div>
        </div>
      )}
      <div className="prior">
        <div>
          Prior achievements at<strong>Infosys</strong>
        </div>
        <div>
          <b>110+</b>automated tests in the Pytest framework
        </div>
        <div>
          <b>150+</b>AI-assisted test cases reviewed for accuracy and duplicates
        </div>
        <div>
          <b>30%</b>less manual verification per release after automating 50+
          checks
        </div>
      </div>
      {mobile ? (
        <a className="btn all-projects" href="/projects/">
          Explore all projects ↗
        </a>
      ) : (
        <>
          <section className="delivery">
            <h2>Current AI engineering work</h2>
            <div className="deliverables">
              {delivery.map(([title, body]) => (
                <div key={title}>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </div>
              ))}
            </div>
            <p className="role-tools">{roles[0].tools.join(" · ")}</p>
            <CaseLinks ids={related[0]} onOpen={onOpen} />
          </section>
          <section className="history">
            <h2>Career history</h2>
            {roles.slice(1).map(({ org, dates, title, tools }, i) => (
              <div className="past" key={org}>
                <div>
                  <span>{dates}</span>
                  <h3>{title}</h3>
                  <p>{org}</p>
                </div>
                <div>
                  <p>
                    {i === 0
                      ? "I built backend validation and billing reconciliation checks with Python, Pandas and SQL. These checks reduced escaped data defects by 25%. Reusable test preparation, batch execution and reporting utilities improved framework stability by 20%. I also ran 250+ tests per sprint and logged 35+ defects with root-cause analysis in JIRA."
                      : "I cleaned and validated more than 50,000 records, wrote reusable ETL scripts that cut preprocessing time by 25%, and used SQL to investigate anomalies. I reported findings with Matplotlib and Seaborn and verified end-to-end data flow for models deployed through Flask."}
                  </p>
                  <p className="role-tools">{tools.join(" · ")}</p>
                  <CaseLinks ids={related[i + 1]} onOpen={onOpen} />
                </div>
              </div>
            ))}
            <a className="btn" href="/projects/">
              Explore all projects ↗
            </a>
          </section>
        </>
      )}
    </section>
  );
}
function CaseLinks({ ids, onOpen }) {
  return (
    <div className="case-links">
      {ids.map((id) => (
        <button
          type="button"
          aria-haspopup="dialog"
          key={id}
          onClick={() => onOpen(ids, id)}
        >
          {projects[id][0]} ↗
        </button>
      ))}
    </div>
  );
}

const compactQuery =
  "(max-width: 768px), (max-width: 950px) and (max-height: 500px) and (pointer: coarse)";
function compactTimeline() {
  return matchMedia(compactQuery).matches;
}
function subscribe(notify) {
  const query = matchMedia(compactQuery);
  query.addEventListener("change", notify);
  return () => query.removeEventListener("change", notify);
}

function RoleDetails({ i, active, mobile }) {
  const { title, dates, contributions, tools } = roles[i];
  return (
    <>
      <p>{overview[i][1]}</p>
      <ul className="bl">
        {overview[i][2].map(([name, body]) => (
          <li key={name}>
            <b>{name}</b> — {body}
          </li>
        ))}
      </ul>
      <details key={mobile ? i : active}>
        <summary>Full contributions &amp; tools</summary>
        {!mobile && (
          <strong>
            {dates} · {title}
          </strong>
        )}
        <ul>
          {contributions.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        {mobile &&
          i === 0 &&
          delivery.map(([label, body]) => (
            <p key={label}>
              <b>{label}</b> — {body}
            </p>
          ))}
        <p>{tools.join(" · ")}</p>
      </details>
    </>
  );
}

function Milestones({ active, set, onOpen }) {
  return (
    <div className="milestones" id="contributions">
      {roles.map(({ org, title, dates }, i) => {
        const expanded = active === i;
        return (
          <section key={org} className="milestone">
            {i < roles.length - 1 && (
              <span className="role-line" aria-hidden="true" />
            )}
            <h2>
              <button
                type="button"
                id={"job-" + i}
                aria-expanded={expanded}
                aria-controls={"work-" + i}
                onClick={(event) => {
                  const button = event.currentTarget;
                  set(expanded ? null : i);
                  // The preceding open panel may collapse above the viewport.
                  requestAnimationFrame(async () => {
                    const panels = button.closest(".milestones");
                    if (!panels) return;
                    await Promise.allSettled(
                      [...panels.querySelectorAll(".milestone-body")].flatMap(
                        (panel) => panel.getAnimations().map((a) => a.finished),
                      ),
                    );
                    if (
                      button.getAttribute("aria-expanded") === "true" &&
                      button.getBoundingClientRect().top < 80
                    )
                      button.scrollIntoView({ block: "start" });
                  });
                }}
              >
                <span className="role-node" aria-hidden="true" />
                <span className="job-dates">{dates}</span>
                <span className="job-title">{title}</span>
                <span className="job-company">{org}</span>
              </button>
            </h2>
            <div
              className="milestone-body"
              id={"work-" + i}
              aria-labelledby={"job-" + i}
              role="region"
              inert={!expanded}
              aria-hidden={!expanded}
            >
              <div>
                <RoleDetails i={i} active={active} mobile />
                <CaseLinks ids={related[i]} onOpen={onOpen} />
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
