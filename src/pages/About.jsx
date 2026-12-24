import Ecosystem from "../components/Ecosystem";
import { Icon } from "../components/ProfileParts";
export default function About({ onOpen }) {
  return (
    <section className="view w" id="about">
      <div className="about-title">
        <h1>
          Saptarshi <br />
          Dhibar
        </h1>
        <p>AI Engineer &amp; Python Developer</p>
      </div>
      <div className="bio">
        <div className="story">
          <div className="kicker">About</div>
          <h2>How I build</h2>
          <p>
            I’m based in Pune, India, with about four years across AI
            engineering, platform engineering and test automation. My work spans
            LLM gateways, model routing, agent integrations and retrieval
            pipelines. I design the APIs that connect these parts and test how
            they work together.
          </p>
          <p>
            I started in QA and data validation at Infosys. That experience
            shapes how I evaluate model outputs, check the data behind an answer
            and measure P50 and P90 latency under load.
          </p>
          <p>
            I track token costs and provider usage in dashboards. I also use
            Claude and Codex for development and review their output before
            shipping.
          </p>
        </div>
        <Ecosystem onOpen={onOpen} />
      </div>
      <div className="education">
        <h2 className="kicker">Education &amp; certification</h2>
        <div>
          <Icon name="degree" />
          <div>
            <strong>B.Tech in Computer Science &amp; Engineering</strong>
            <small>
              Kalyani Government Engineering College · 2022 · GPA 8.34
            </small>
          </div>
        </div>
        <div>
          <Icon name="award" />
          <div>
            <strong>Python Programmer &amp; SDET Developer</strong>
            <small>Infosys</small>
          </div>
        </div>
      </div>
    </section>
  );
}
