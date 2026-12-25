import { InkHeading } from "../components/PageEntrance";
import Intro from "../components/Intro";
import { Expertise, Practice } from "../components/Engineering";
import Ecosystem from "../components/Ecosystem";
import { Icon } from "../components/ProfileParts";
export default function About({ onOpen }) {
  return (
    <section className="view w" id="about">
      <div className="about-intro">
        <div className="story">
          <div className="kicker">About</div>
          <InkHeading lead="The engineer behind" accent="the systems." />
          <p className="role-label">AI Engineer &amp; Python Developer</p>
          <p>
            I’m Saptarshi Dhibar, based in Pune, India. I started in QA and data
            validation at Infosys. Writing automated tests taught me to trace a
            failure back to the data and the decisions behind it.
          </p>
          <p>
            Today I build enterprise AI infrastructure with Python, from
            multi-provider gateways and intelligent model routing to agent
            integrations and retrieval pipelines. I use Claude and Codex in
            development and review their output before shipping.
          </p>
        </div>
        <Intro />
      </div>
      <div className="bio">
        <Expertise />
        <Ecosystem onOpen={onOpen} />
      </div>
      <Practice />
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
