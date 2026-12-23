import { ProjectGrid, ProjectBrowser } from "../components/Projects";
export default function Experience({ onOpen, onSubmit }) {
  return (
    <section
      className="view"
      id="experience"
      data-t="Experience – Saptarshi Dhibar"
    >
      <div className="w" style={{ paddingTop: "clamp(40px,5vw,80px)" }}>
        {"\n  "}
        <div className="sh">
          <div>
            <p className="lb">{"where I’ve worked"}</p>
            <h1 className="h1">
              {"Engineering "}
              <span className="g">{"experience"}</span>
            </h1>
            <p className="lead">
              {
                "About four years across AI engineering, platform engineering and test automation. Expand each role to explore my contributions."
              }
            </p>
            <div className="row">
              <a
                className="btn p dlb"
                href="/Saptarshi_Dhibar_Resume.pdf"
                download="Saptarshi_Dhibar_Resume.pdf"
              >
                {"↓ Download resume (PDF)"}
              </a>
              <a className="btn" href="/contact/">
                {"Contact me"}
              </a>
            </div>
          </div>
        </div>
        {"\n  "}
        <div className="card sbar" style={{ marginBottom: "34px" }}>
          <div>
            <b>{"250+"}</b>
            <span>{"cases per sprint at Infosys"}</span>
          </div>
          <div>
            <b>{"35+"}</b>
            <span>{"defects analysed at Infosys"}</span>
          </div>
          <div>
            <b>{"25%"}</b>
            <span>{"fewer escaped data defects at Infosys"}</span>
          </div>
          <div>
            <b>{"20%"}</b>
            <span>{"better framework stability at Infosys"}</span>
          </div>
        </div>
        {"\n  "}
        <div className="tlx">
          {"\n"}
          <div className="rw">
            <span className="dot"></span>
            <article className="card pad rv">
              <div className="rh">
                <div>
                  <h2
                    style={{
                      fontSize: "clamp(20px,1.9vw,28px)",
                      margin: "0 0 4px",
                    }}
                  >
                    {"AI Software Developer"}
                  </h2>
                  <p className="mu" style={{ margin: "0" }}>
                    {"Rytqlk Technologies"}
                  </p>
                </div>
                <span className="dt">{"Aug 2026 – Present"}</span>
              </div>
              <div className="mc">
                <span>
                  <b>{"Multi-provider"}</b>
                  {" LLM gateway"}
                </span>
                <span>
                  <b>{"MCP"}</b>
                  {" and "}
                  <b>{"A2A"}</b>
                  {" integrations"}
                </span>
                <span>
                  <b>{"RAG"}</b>
                  {" prototypes"}
                </span>
                <span>
                  <b>{"P50 / P90"}</b>
                  {" load testing"}
                </span>
              </div>
              <details open>
                <summary>Technical contributions</summary>
                <ul className="bl">
                  <li>
                    {
                      "Engineered an enterprise AI gateway using Python, FastAPI and LiteLLM, unifying multiple LLM providers (Azure OpenAI and others) behind OpenAI-compatible Chat Completions and Responses APIs."
                    }
                  </li>
                  <li>
                    {
                      "Designed and implemented intelligent model routing across Fast, Smart and Power tiers using regex-based, LLM-based and hybrid classifiers, so each request is matched to the right model."
                    }
                  </li>
                  <li>
                    {
                      "Implemented an LLM-powered knowledge classifier that identifies the knowledge a query needs and routes it to relevant knowledge sources."
                    }
                  </li>
                  <li>
                    {
                      "Drove MCP server registration and management, adding authentication, credential handling and access controls for secure tool connectivity."
                    }
                  </li>
                  <li>
                    {
                      "Built A2A agent discovery and registration using capabilities and connection metadata, preserving advertised invocation endpoints."
                    }
                  </li>
                  <li>
                    {
                      "Prototyped RAG pipelines with Azure AI Search and Milvus: document ingestion, chunking, embeddings, vector retrieval, reranking and LLM context injection."
                    }
                  </li>
                  <li>
                    {
                      "Built React analytics and cost-governance dashboards covering requests, token usage, model and provider costs, MCP usage and user activity."
                    }
                  </li>
                  <li>
                    {
                      "Developed a Python mock-LLM load-testing framework for concurrent requests and routing validation, reporting P50 and P90 latency and throughput while monitoring Docker worker CPU and memory."
                    }
                  </li>
                </ul>
              </details>
              <div className="tg2" style={{ marginTop: "20px" }}>
                <span>{"Python"}</span>
                <span>{"FastAPI"}</span>
                <span>{"LiteLLM"}</span>
                <span>{"MCP"}</span>
                <span>{"A2A"}</span>
                <span>{"RAG"}</span>
                <span>{"Milvus"}</span>
                <span>{"Azure AI Search"}</span>
                <span>{"React"}</span>
                <span>{"Docker"}</span>
              </div>
            </article>
          </div>
          <div className="rw">
            <span className="dot"></span>
            <article className="card pad rv">
              <div className="rh">
                <div>
                  <h2
                    style={{
                      fontSize: "clamp(20px,1.9vw,28px)",
                      margin: "0 0 4px",
                    }}
                  >
                    {"Systems Engineer, QA Automation and AI Testing"}
                  </h2>
                  <p className="mu" style={{ margin: "0" }}>
                    {"Infosys Ltd, Pune"}
                  </p>
                </div>
                <span className="dt">{"Nov 2022 – Jul 2026"}</span>
              </div>
              <div className="mc">
                <span>
                  <b>{"110+"}</b>
                  {" automated tests"}
                </span>
                <span>
                  <b>{"150+"}</b>
                  {" AI-generated cases"}
                </span>
                <span>
                  <b>{"30%"}</b>
                  {" less manual effort"}
                </span>
                <span>
                  <b>{"25%"}</b>
                  {" fewer escaped defects"}
                </span>
              </div>
              <details>
                <summary>Technical contributions</summary>
                <ul className="bl">
                  <li>
                    {
                      "Designed and built a Python and Pytest automation framework from scratch for backend output and data validation, with reusable fixtures, parameterized datasets, expected-vs-actual assertions and regression baselines across 110+ automated test cases."
                    }
                  </li>
                  <li>
                    {
                      "Used generative AI with structured prompt engineering to create 150+ test cases in batches, covering functional, edge-case and negative scenarios."
                    }
                  </li>
                  <li>
                    {
                      "Reviewed, refined and validated AI-generated test cases for accuracy and duplication before adding them to the Pytest suite, speeding up test authoring and broadening regression coverage."
                    }
                  </li>
                  <li>
                    {
                      "Automated 50+ backend validation scenarios with Python scripts for data comparison, regression checks and result generation, reducing manual verification effort by 30% per release cycle."
                    }
                  </li>
                  <li>
                    {
                      "Built Pandas and SQL data-quality checks to clean, reconcile and verify billing-data transformations and referential integrity, reducing escaped data defects by 25%."
                    }
                  </li>
                  <li>
                    {
                      "Developed reusable utilities for test-data preparation, batch execution, logging and HTML reporting, improving framework stability by 20%."
                    }
                  </li>
                  <li>
                    {
                      "Authored and executed 250+ test cases per sprint, logged 35+ defects with root-cause analysis in JIRA, and presented validation summaries and sprint metrics to stakeholders."
                    }
                  </li>
                </ul>
              </details>
              <div className="tg2" style={{ marginTop: "20px" }}>
                <span>{"Python"}</span>
                <span>{"Pytest"}</span>
                <span>{"Pandas"}</span>
                <span>{"SQL"}</span>
                <span>{"Selenium"}</span>
                <span>{"JIRA"}</span>
                <span>{"Prompt engineering"}</span>
              </div>
            </article>
          </div>
          <div className="rw">
            <span className="dot"></span>
            <article className="card pad rv">
              <div className="rh">
                <div>
                  <h2
                    style={{
                      fontSize: "clamp(20px,1.9vw,28px)",
                      margin: "0 0 4px",
                    }}
                  >
                    {"Data Science"}
                  </h2>
                  <p className="mu" style={{ margin: "0" }}>
                    {"Innomatics Research Labs, Remote"}
                  </p>
                </div>
                <span className="dt">{"Oct 2020 – Mar 2021"}</span>
              </div>
              <div className="mc">
                <span>
                  <b>{"50,000+"}</b>
                  {" records"}
                </span>
                <span>
                  <b>{"25%"}</b>
                  {" faster preprocessing"}
                </span>
              </div>
              <details>
                <summary>Technical contributions</summary>
                <ul className="bl">
                  <li>
                    {
                      "Cleaned, transformed and validated 50,000+ records using Pandas and NumPy, and built reusable Python ETL scripts that cut preprocessing time by 25%."
                    }
                  </li>
                  <li>
                    {
                      "Used SQL to identify anomalies and verify transformations, and produced stakeholder-ready reports with Matplotlib and Seaborn."
                    }
                  </li>
                  <li>
                    {
                      "Deployed machine learning models through Flask and validated end-to-end data flow and output integrity."
                    }
                  </li>
                </ul>
              </details>
              <div className="tg2" style={{ marginTop: "20px" }}>
                <span>{"Python"}</span>
                <span>{"Pandas"}</span>
                <span>{"NumPy"}</span>
                <span>{"SQL"}</span>
                <span>{"Flask"}</span>
                <span>{"Seaborn"}</span>
              </div>
            </article>
          </div>
          {"\n  "}
        </div>
        {"\n  "}
        <div className="card cta" style={{ marginTop: "40px" }}>
          <div>
            <h2>{"Want to see the projects?"}</h2>
            <p>
              {
                "Office and personal projects, with measured results, are on the Work page."
              }
            </p>
          </div>
          <a className="btn p" href="/projects/">
            {"View projects"}
          </a>
        </div>
        {"\n"}
      </div>
    </section>
  );
}
