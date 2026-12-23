import Ecosystem from "../components/Ecosystem";
import { ProjectGrid, ProjectBrowser } from "../components/Projects";
export default function About({ onOpen, onSubmit }) {
  return (
    <section className="view" id="about" data-t="About – Saptarshi Dhibar">
      <div className="w" style={{ paddingTop: "clamp(40px,5vw,80px)" }}>
        {"\n  "}
        <div className="ab3">
          {"\n    "}
          <div className="card pad prof">
            <div className="ring">
              <div className="av2">{"SD"}</div>
            </div>
            <h2 className="h2" style={{ marginBottom: "4px" }}>
              {"Saptarshi Dhibar"}
            </h2>
            <p className="mu" style={{ margin: "0 0 16px" }}>
              {"AI Engineer"}
            </p>
            <div className="chs">
              <span>{"Pune, India"}</span>
              <span>{"Open to conversations"}</span>
            </div>
            <p className="sig" style={{ margin: "24px 0 0" }}>
              {"Saptarshi"}
            </p>
            <div className="row" style={{ marginTop: "18px" }}>
              <a className="btn p" href="/contact/">
                {"Work with me"}
              </a>
              <a
                className="btn dlb"
                href="/Saptarshi_Dhibar_Resume.pdf"
                download="Saptarshi_Dhibar_Resume.pdf"
              >
                {"↓ Resume"}
              </a>
            </div>
          </div>
          {"\n    "}
          <div className="card pad">
            <p className="lb">{"hello, I’m Saptarshi"}</p>
            <h1 className="h1" style={{ fontSize: "clamp(28px,3.2vw,48px)" }}>
              {"AI engineer building "}
              <span className="g">{"production LLM systems."}</span>
            </h1>
            <p className="lead">
              {
                "I design and build the infrastructure that lets enterprises use large language models securely: multi-provider LLM gateways, intelligent model routing, MCP and agent-to-agent integrations, and retrieval-augmented generation."
              }
            </p>
            <p className="lead">
              {
                "I came to AI engineering through test automation and data validation, so every AI system I ship is evaluated, load-tested and measured, not just demoed. I also build with AI daily, using Claude and Codex alongside careful prompt engineering and human review."
              }
            </p>
            <div className="mc">
              <span>
                <b>{"4+"}</b>
                {" years experience"}
              </span>
              <span>
                <b>{"150+"}</b>
                {" AI-generated test cases"}
              </span>
              <span>
                <b>{"MCP · A2A · RAG"}</b>
                {" in practice"}
              </span>
            </div>
          </div>
          {"\n  "}
        </div>
        {"\n  "}
        <div className="ps">
          <div className="sh">
            <div>
              <p className="lb">{"the stack"}</p>
              <h2 className="h2">{"The AI stack I build"}</h2>
              <p className="mu" style={{ margin: "0" }}>
                {
                  "From model access to evaluation: the layers of an enterprise AI platform."
                }
              </p>
            </div>
          </div>
          {"\n    "}
          <Ecosystem />
          <details>
            <summary>Explore platform capabilities</summary>
            <div className="card pad stk">
              <div className="sr">
                <div className="ic">{"01"}</div>
                <h3>{"Models"}</h3>
                <div>
                  <p>
                    {"Multi-provider LLM access behind OpenAI-compatible APIs."}
                  </p>
                  <div className="chs" style={{ marginTop: "12px" }}>
                    <span>{"Azure OpenAI"}</span>
                    <span>{"LiteLLM"}</span>
                    <span>{"Chat Completions"}</span>
                    <span>{"Responses API"}</span>
                  </div>
                </div>
              </div>
              <div className="sr">
                <div className="ic">{"02"}</div>
                <h3>{"Routing"}</h3>
                <div>
                  <p>
                    {
                      "Each request matched to the right model tier using regex-based, LLM-based and hybrid classifiers."
                    }
                  </p>
                  <div className="chs" style={{ marginTop: "12px" }}>
                    <span>{"Fast · Smart · Power"}</span>
                    <span>{"Classifiers"}</span>
                    <span>{"Knowledge routing"}</span>
                  </div>
                </div>
              </div>
              <div className="sr">
                <div className="ic">{"03"}</div>
                <h3>{"Agents and tools"}</h3>
                <div>
                  <p>
                    {
                      "Secure tool and agent connectivity with authentication, credential handling and access controls."
                    }
                  </p>
                  <div className="chs" style={{ marginTop: "12px" }}>
                    <span>{"MCP"}</span>
                    <span>{"A2A"}</span>
                    <span>{"Agent discovery"}</span>
                  </div>
                </div>
              </div>
              <div className="sr">
                <div className="ic">{"04"}</div>
                <h3>{"Knowledge"}</h3>
                <div>
                  <p>
                    {
                      "Retrieval pipelines grounded in real data: ingestion, chunking, embeddings, retrieval and reranking."
                    }
                  </p>
                  <div className="chs" style={{ marginTop: "12px" }}>
                    <span>{"RAG"}</span>
                    <span>{"Milvus"}</span>
                    <span>{"Azure AI Search"}</span>
                    <span>{"Embeddings"}</span>
                  </div>
                </div>
              </div>
              <div className="sr">
                <div className="ic">{"05"}</div>
                <h3>{"Evaluation"}</h3>
                <div>
                  <p>
                    {
                      "LLM output validation, regression baselines and load testing with latency percentiles."
                    }
                  </p>
                  <div className="chs" style={{ marginTop: "12px" }}>
                    <span>{"Pytest"}</span>
                    <span>{"P50 / P90"}</span>
                    <span>{"Regression"}</span>
                    <span>{"Load testing"}</span>
                  </div>
                </div>
              </div>
            </div>
          </details>
        </div>
        {"\n  "}
        <div className="ps">
          <div className="sh">
            <div>
              <p className="lb">{"focus areas"}</p>
              <h2 className="h2">{"What I work on"}</h2>
            </div>
          </div>
          <div className="g3">
            <div className="card pad sk">
              <div className="ic">{"✦"}</div>
              <h3>{"LLM gateways and routing"}</h3>
              <p>
                {
                  "Multi-provider access, OpenAI-compatible APIs and intelligent routing across model tiers."
                }
              </p>
            </div>
            <div className="card pad sk">
              <div className="ic">{"⇄"}</div>
              <h3>{"Agents and MCP"}</h3>
              <p>
                {
                  "MCP server management and A2A agent discovery with secure credential handling."
                }
              </p>
            </div>
            <div className="card pad sk">
              <div className="ic">{"◎"}</div>
              <h3>{"RAG and knowledge"}</h3>
              <p>
                {
                  "Ingestion, chunking, embeddings, retrieval and reranking on Azure AI Search and Milvus."
                }
              </p>
            </div>
            <div className="card pad sk">
              <div className="ic">{"✓"}</div>
              <h3>{"AI evaluation"}</h3>
              <p>
                {
                  "LLM output validation, regression baselines and P50 and P90 load testing."
                }
              </p>
            </div>
            <div className="card pad sk">
              <div className="ic">{"◇"}</div>
              <h3>{"AI-assisted engineering"}</h3>
              <p>
                {
                  "Claude and Codex in my daily workflow, with prompt engineering and human review."
                }
              </p>
            </div>
            <div className="card pad sk">
              <div className="ic">{"▣"}</div>
              <h3>{"AI analytics"}</h3>
              <p>
                {
                  "Cost and usage dashboards covering tokens, providers, MCP usage and user activity."
                }
              </p>
            </div>
          </div>
        </div>
        {"\n  "}
        <div className="ps">
          <div className="card vid">
            <div className="vp" id="vp">
              <div className="vph">
                <span className="play">{"▶"}</span>
                <p>{"AI-generated intro video"}</p>
                <small>{"Coming soon"}</small>
              </div>
            </div>
            <div>
              <p className="lb">{"meet me in 60 seconds"}</p>
              <h2 className="h2">{"A quick intro, in my own words"}</h2>
              <p className="tr">
                {
                  "Hi, I’m Saptarshi, an AI engineer based in Pune. I have about four years of experience across AI engineering, platform engineering and test automation. I started in QA and data validation at Infosys, where I built a Pytest framework with more than 110 automated tests and used generative AI to create over 150 test cases. Today I work on enterprise AI infrastructure: multi-provider LLM integration, intelligent model routing, MCP and A2A integrations and RAG prototypes. I care about building AI systems that are secure, reliable and well tested. If that sounds like what your team needs, I’d love to talk."
                }
              </p>
            </div>
          </div>
        </div>
        {"\n  "}
        <div className="ps">
          <div className="sh">
            <div>
              <p className="lb">{"toolkit"}</p>
              <h2 className="h2">{"Skills and tools"}</h2>
            </div>
          </div>
          <div className="g3">
            <div className="card pad sk">
              <div className="ic">{"✦"}</div>
              <h3>{"Generative AI"}</h3>
              <div className="chs" style={{ marginTop: "12px" }}>
                <span>{"LiteLLM"}</span>
                <span>{"AI gateways"}</span>
                <span>{"Model routing"}</span>
                <span>{"Prompt engineering"}</span>
              </div>
            </div>
            <div className="card pad sk">
              <div className="ic">{"⇄"}</div>
              <h3>{"AI protocols"}</h3>
              <div className="chs" style={{ marginTop: "12px" }}>
                <span>{"MCP"}</span>
                <span>{"A2A"}</span>
                <span>{"MCP server integration"}</span>
              </div>
            </div>
            <div className="card pad sk">
              <div className="ic">{"◎"}</div>
              <h3>{"RAG"}</h3>
              <div className="chs" style={{ marginTop: "12px" }}>
                <span>{"Embeddings"}</span>
                <span>{"Vector stores"}</span>
                <span>{"Milvus"}</span>
                <span>{"Azure AI Search"}</span>
              </div>
            </div>
            <div className="card pad sk">
              <div className="ic">{"{ }"}</div>
              <h3>{"Backend"}</h3>
              <div className="chs" style={{ marginTop: "12px" }}>
                <span>{"Python"}</span>
                <span>{"FastAPI"}</span>
                <span>{"REST APIs"}</span>
                <span>{"Flask"}</span>
                <span>{"SQL"}</span>
                <span>{"Redis"}</span>
                <span>{"Pandas"}</span>
                <span>{"ETL"}</span>
              </div>
            </div>
            <div className="card pad sk">
              <div className="ic">{"▣"}</div>
              <h3>{"DevOps"}</h3>
              <div className="chs" style={{ marginTop: "12px" }}>
                <span>{"Docker"}</span>
                <span>{"Azure Container Registry"}</span>
                <span>{"Git"}</span>
                <span>{"CI/CD"}</span>
                <span>{"Kubernetes"}</span>
              </div>
            </div>
            <div className="card pad sk">
              <div className="ic">{"✓"}</div>
              <h3>{"AI evaluation and testing"}</h3>
              <div className="chs" style={{ marginTop: "12px" }}>
                <span>{"Pytest"}</span>
                <span>{"Selenium"}</span>
                <span>{"LLM output validation"}</span>
                <span>{"Load testing"}</span>
                <span>{"Regression testing"}</span>
                <span>{"Playwright (basic)"}</span>
              </div>
            </div>
          </div>
        </div>
        {"\n  "}
        <div className="ps g2">
          <div className="card pad">
            <h2 className="h2">{"Education"}</h2>
            <ul className="fc" style={{ marginTop: "16px" }}>
              <li>
                <span>{"Degree"}</span>
                <b>{"B.Tech, Computer Science Engineering"}</b>
              </li>
              <li>
                <span>{"College"}</span>
                <b>{"Kalyani Government Engineering College"}</b>
              </li>
              <li>
                <span>{"Year"}</span>
                <b>{"2022"}</b>
              </li>
              <li>
                <span>{"GPA"}</span>
                <b>{"8.34"}</b>
              </li>
            </ul>
          </div>
          <div className="card pad">
            <h2 className="h2">{"Certifications"}</h2>
            <ul className="fc" style={{ marginTop: "16px" }}>
              <li>
                <span>{"Certified"}</span>
                <b>{"Python Programmer"}</b>
              </li>
              <li>
                <span>{"Issued by"}</span>
                <b>{"Infosys"}</b>
              </li>
              <li>
                <span>{"Certified"}</span>
                <b>{"SDET Developer"}</b>
              </li>
              <li>
                <span>{"Issued by"}</span>
                <b>{"Infosys"}</b>
              </li>
            </ul>
          </div>
        </div>
        {"\n"}
      </div>
    </section>
  );
}
