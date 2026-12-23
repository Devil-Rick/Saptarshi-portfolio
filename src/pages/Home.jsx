import Orbit from "../components/Orbit";
import Marquee from "../components/Marquee";
import { ProjectGrid, ProjectBrowser } from "../components/Projects";
export default function Home({ onOpen, onSubmit }) {
  return (
    <section className="view" id="home" data-t="Saptarshi Dhibar – AI Engineer">
      <Orbit />
      <div className="w">
        <Marquee />
        <div className="row">
          <a className="btn" href="/ai-lab/">
            Explore the AI Lab ↗
          </a>
          <span className="mu">
            Trace a request through a gateway, retrieval pipeline or agent.
          </span>
        </div>
        {"\n  "}
        <section className="sec rv">
          <div className="card sbar">
            <div>
              <b>{"4+"}</b>
              <span>{"years across AI, platform and QA"}</span>
            </div>
            <div>
              <b>{"110+"}</b>
              <span>{"automated tests built from scratch"}</span>
            </div>
            <div>
              <b>{"150+"}</b>
              <span>{"test cases generated with GenAI"}</span>
            </div>
            <div>
              <b>{"30%"}</b>
              <span>{"less manual verification per release"}</span>
            </div>
          </div>
        </section>
        {"\n  "}
        <section className="sec rv">
          <div className="sh">
            <div>
              <h2 className="h2">{"At a glance"}</h2>
              <p className="mu" style={{ margin: "0" }}>
                {"My work in Pune, India."}
              </p>
            </div>
          </div>
          {"\n    "}
          <div className="ab2">
            <div className="card pad">
              <p className="hw">{"Engineering profile"}</p>
              <p className="lead" style={{ marginTop: "8px" }}>
                {
                  "AI-focused software developer with about four years of experience across AI engineering, platform engineering, quality assurance and automation. Currently building enterprise AI infrastructure: multi-provider LLM integration, intelligent model routing, MCP and A2A integrations, RAG prototyping and secure FastAPI services. Backed by a strong foundation in test automation, AI-assisted test generation and data validation."
                }
              </p>
              <div className="row">
                <a className="btn" href="/about/">
                  About me
                </a>
                <a className="btn p" href="/experience/">
                  {"Full experience"}
                </a>
                <a
                  className="btn dlb"
                  href="/Saptarshi_Dhibar_Resume.pdf"
                  download="Saptarshi_Dhibar_Resume.pdf"
                >
                  {"↓ Download resume"}
                </a>
              </div>
            </div>
            {"\n    "}
            <div>
              <div className="card pad">
                <ul className="fc">
                  <li>
                    <span>{"Role"}</span>
                    <b>{"AI Engineer"}</b>
                  </li>
                  <li>
                    <span>{"Experience"}</span>
                    <b>{"About 4 years"}</b>
                  </li>
                  <li>
                    <span>{"Location"}</span>
                    <b>{"Pune, India"}</b>
                  </li>
                  <li>
                    <span>{"Top skills"}</span>
                    <b>{"Python, FastAPI, LiteLLM, RAG, Pytest"}</b>
                  </li>
                  <li>
                    <span>{"Education"}</span>
                    <b>{"B.Tech, CSE (2022) · GPA 8.34"}</b>
                  </li>
                  <li>
                    <span>{"Email"}</span>
                    <b>
                      <a href="mailto:saptarshidhibar422@gmail.com">
                        {"saptarshidhibar422@gmail.com"}
                      </a>
                    </b>
                  </li>
                  <li>
                    <span>{"Phone"}</span>
                    <b>
                      <a href="tel:+918016323773">{"+91 80163 23773"}</a>
                    </b>
                  </li>
                </ul>
              </div>
              <div className="card code" aria-hidden="true">
                <div className="t">
                  <i></i>
                  <i></i>
                  <i></i>
                  <span>{"saptarshi.ts"}</span>
                </div>
                <pre>
                  <div style={{ "--i": "0" }}>
                    <span className="k">{"const"}</span>
                    {" saptarshi = {"}
                  </div>
                  <div style={{ "--i": "1" }}>
                    {"  role: "}
                    <span className="s2">{'"AI Engineer"'}</span>
                    {","}
                  </div>
                  <div style={{ "--i": "2" }}>
                    {"  focus: ["}
                    <span className="s2">{'"LLM integration"'}</span>
                    {", "}
                    <span className="s2">{'"RAG"'}</span>
                    {","}
                  </div>
                  <div style={{ "--i": "3" }}>
                    {"          "}
                    <span className="s2">{'"Test automation"'}</span>
                    {"],"}
                  </div>
                  <div style={{ "--i": "4" }}>
                    {"  stack: ["}
                    <span className="s2">{'"Python"'}</span>
                    {", "}
                    <span className="s2">{'"FastAPI"'}</span>
                    {", "}
                    <span className="s2">{'"Pytest"'}</span>
                    {"],"}
                  </div>
                  <div style={{ "--i": "5" }}>
                    {"  experience: "}
                    <span className="k">{'"4+ years"'}</span>
                    {","}
                  </div>
                  <div style={{ "--i": "6" }}>
                    {"  open: "}
                    <span className="k">{"true"}</span>
                    {","}
                  </div>
                  <div style={{ "--i": "7" }}>{"};"}</div>
                </pre>
              </div>
            </div>
          </div>
        </section>
        {"\n  "}
        <section className="sec rv">
          <div className="sh">
            <div>
              <h2 className="h2">{"What I do"}</h2>
              <p className="mu" style={{ margin: "0" }}>
                {"Three areas where I add the most value."}
              </p>
            </div>
          </div>
          {"\n    "}
          <div className="g3">
            <div className="card pad">
              <div className="ic">{"{ }"}</div>
              <h3>{"AI and LLM engineering"}</h3>
              <p>
                {
                  "Multi-provider LLM integration, intelligent model routing, MCP and agent-to-agent connectivity."
                }
              </p>
            </div>
            <div className="card pad">
              <div className="ic">{"◎"}</div>
              <h3>{"Retrieval and data"}</h3>
              <p>
                {
                  "RAG pipelines with vector stores, embeddings and reranking, backed by clean, validated data."
                }
              </p>
            </div>
            <div className="card pad">
              <div className="ic">{"✓"}</div>
              <h3>{"Quality and automation"}</h3>
              <p>
                {
                  "Pytest frameworks, AI-assisted test generation and load testing that keep systems trustworthy."
                }
              </p>
            </div>
          </div>
        </section>
        {"\n  "}
        <section className="sec">
          <div className="sh">
            <div>
              <h2 className="h2">{"Selected work"}</h2>
              <p className="mu" style={{ margin: "0" }}>
                {"Personal and professional projects shown with concept artwork."}
              </p>
            </div>
            <a className="btn" href="/projects/">
              {"View all"}
            </a>
          </div>
          <ProjectGrid Heading="h3" indices={[8, 0, 2]} showArtwork onOpen={onOpen} />
        </section>
        {"\n  "}
        <section className="sec rv">
          <div className="sh">
            <h2 className="h2" style={{ margin: "0" }}>
              {"Experience"}
            </h2>
            <a className="btn" href="/experience/">
              {"View full experience"}
            </a>
          </div>
          {"\n    "}
          <div className="htl">
            <div className="hi">
              <time>{"Aug 2026 – now"}</time>
              <h3>{"AI Software Developer"}</h3>
              <p>{"Rytqlk Technologies"}</p>
            </div>
            <div className="hi">
              <time>{"Nov 2022 – Jul 2026"}</time>
              <h3>{"Systems Engineer"}</h3>
              <p>{"Infosys, QA automation and AI testing"}</p>
            </div>
            <div className="hi">
              <time>{"Oct 2020 – Mar 2021"}</time>
              <h3>{"Data Science"}</h3>
              <p>{"Innomatics Research Labs"}</p>
            </div>
          </div>
        </section>
        {"\n  "}
        <section className="sec rv">
          <div className="cta">
            <div>
              <h2>{"Have something worth building?"}</h2>
              <p>
                {
                  "Open to conversations about AI engineering, platform work and test automation."
                }
              </p>
            </div>
            <a className="btn p" href="/contact/">
              {"Start a conversation"}
            </a>
          </div>
        </section>
        {"\n"}
      </div>
    </section>
  );
}
