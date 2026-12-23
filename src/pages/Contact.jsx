import { ProjectGrid, ProjectBrowser } from "../components/Projects";
export default function Contact({ onOpen, onSubmit }) {
  return (
    <section className="view" id="contact" data-t="Contact – Saptarshi Dhibar">
      <div className="w" style={{ paddingTop: "clamp(40px,5vw,80px)" }}>
        {"\n  "}
        <div className="sh">
          <div>
            <p className="lb">
              <i></i>
              {"Contact"}
            </p>
            <h1 className="h1">
              {"Let’s build something "}
              <span className="g">{"solid."}</span>
            </h1>
            <p className="lead">
              {
                "Working on AI, hiring for a team or just want to talk shop? The form opens a draft in your email app. Send it there and I’ll get back to you."
              }
            </p>
          </div>
        </div>
        {"\n  "}
        <div className="ct">
          {"\n    "}
          <div className="card pad">
            <h2 className="h2">{"Get in touch"}</h2>
            <a className="mail" href="mailto:saptarshidhibar422@gmail.com">
              {"saptarshidhibar422@gmail.com"}
            </a>
            <ul className="fc">
              <li>
                <span>{"Availability"}</span>
                <b>{"Open to conversations"}</b>
              </li>
              <li>
                <span>{"Phone"}</span>
                <b>
                  <a href="tel:+918016323773">{"+91 80163 23773"}</a>
                </b>
              </li>
              <li>
                <span>{"Location"}</span>
                <b>{"Pune, India (IST)"}</b>
              </li>
              <li>
                <span>{"Focus"}</span>
                <b>{"AI platforms and automation"}</b>
              </li>
            </ul>
            <div className="row">
              <a
                className="btn"
                href="https://www.linkedin.com/in/saptarshi-dhibar-28a182328/"
                target="_blank"
                rel="noopener noreferrer"
              >
                {"LinkedIn"}
              </a>
              <a className="btn" href="https://github.com/Devil-Rick">
                GitHub
              </a>
              <a
                className="btn p dlb"
                href="/Saptarshi_Dhibar_Resume.pdf"
                download="Saptarshi_Dhibar_Resume.pdf"
              >
                {"↓ Download resume"}
              </a>
              <a className="btn" href="tel:+918016323773">
                {"Call me"}
              </a>
            </div>
          </div>
          {"\n    "}
          <form className="card pad frm" id="cf" onSubmit={onSubmit}>
            <h2 className="h2">{"Send a message"}</h2>
            <label htmlFor="n">{"Your name"}</label>
            <input id="n" required autoComplete="name" />
            <label htmlFor="e">{"Email address"}</label>
            <input id="e" type="email" required autoComplete="email" />
            {"\n      "}
            <label>{"What is this about?"}</label>
            <div className="opts">
              <label>
                <input
                  type="radio"
                  name="t"
                  value="Opportunity"
                  defaultChecked
                />
                <span>{"An opportunity"}</span>
              </label>
              <label>
                <input type="radio" name="t" value="Collaboration" />
                <span>{"Collaboration"}</span>
              </label>
              <label>
                <input type="radio" name="t" value="Consulting" />
                <span>{"Consulting"}</span>
              </label>
              <label>
                <input type="radio" name="t" value="Hello" />
                <span>{"Just saying hello"}</span>
              </label>
            </div>
            {"\n      "}
            <label htmlFor="m">{"Message"}</label>
            <textarea
              id="m"
              required
              placeholder="Tell me a little about what you have in mind."
            ></textarea>
            <button className="btn p" type="submit">
              {"Send message"}
            </button>
            <p
              id="note"
              role="status"
              className="mu"
              style={{ margin: "14px 0 0", fontSize: "14px" }}
            ></p>
          </form>
          {"\n  "}
        </div>
        {"\n"}
      </div>
    </section>
  );
}
