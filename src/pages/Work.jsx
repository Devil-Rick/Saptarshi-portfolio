import { ProjectGrid, ProjectBrowser } from "../components/Projects";
export default function Work({ onOpen, onSubmit }) {
  return (
    <section className="view" id="work" data-t="Work – Saptarshi Dhibar">
      <div className="w" style={{ paddingTop: "clamp(40px,5vw,80px)" }}>
        {"\n  "}
        <div className="sh">
          <div>
            <p className="lb">
              <i></i>
              {"Selected work"}
            </p>
            <h1 className="h1">
              {"Projects and "}
              <span className="g">{"measured results."}</span>
            </h1>
            <p className="lead">
              {
                "Engineering work from Rytqlk Technologies and Infosys, plus personal builds. Open a project for architecture and contributions. Artwork is conceptual."
              }
            </p>
          </div>
        </div>
        {"\n  "}
        <ProjectBrowser onOpen={onOpen} />
        {"\n  "}
        <div style={{ marginTop: "clamp(40px,5vw,72px)" }}>
          <div className="card pad bld rv">
            <p className="lb">{"how this site was built"}</p>
            <h2 className="h2" style={{ margin: "0" }}>
              {"The original portfolio"}
            </h2>
            <p className="mu" style={{ margin: "10px 0 0", maxWidth: "64ch" }}>
              {
                "For the first version of this portfolio, I used an AI-assisted design workflow. I directed the design with Claude and built the code with Codex through iterative prompting, then reviewed and refined every page, animation and detail myself."
              }
            </p>
            <div className="flow">
              <div className="stp">
                <i>{"1"}</i>
                <b>{"Brief and prompts"}</b>
                <span>
                  {
                    "Goals, audience and colour palette written as structured prompts"
                  }
                </span>
              </div>
              <div className="stp">
                <i>{"2"}</i>
                <b>{"Design with Claude"}</b>
                <span>
                  {
                    "Layouts, typography and copy generated and refined in conversation"
                  }
                </span>
              </div>
              <div className="stp">
                <i>{"3"}</i>
                <b>{"Build with Codex"}</b>
                <span>
                  {"AI-assisted coding of the HTML, CSS and JavaScript"}
                </span>
              </div>
              <div className="stp">
                <i>{"4"}</i>
                <b>{"Review and refine"}</b>
                <span>
                  {
                    "Human-in-the-loop testing of every page, animation and detail"
                  }
                </span>
              </div>
            </div>
            <div className="tg2">
              <span>{"Claude"}</span>
              <span>{"Codex"}</span>
              <span>{"Prompt engineering"}</span>
              <span>{"Agentic workflows"}</span>
              <span>{"Generative UI"}</span>
              <span>{"Human-in-the-loop"}</span>
              <span>{"Iterative refinement"}</span>
              <span>{"AI-assisted development"}</span>
            </div>
          </div>
        </div>
        {"\n"}
      </div>
    </section>
  );
}
