export default function About() {
  return (
    <section className="split" id="about" tabIndex={-1}>
      <div>
        <small>05 / About</small>
        <h2>From QA to AI</h2>
        <img
          className="portrait"
          loading="lazy"
          width="144"
          height="144"
          src="/art/portrait.svg"
          alt="Saptarshi Dhibar monogram"
        />
      </div>
      <div>
        <p>
          In Pune, I started my software career checking whether billing data
          survived each transformation. I still ask a similar question when I
          build AI systems. Can I trace an answer back to the document, tool or
          model that produced it?
        </p>
        <p>
          That’s why my Python projects pair generation with ways to inspect the
          result, from routing tests to human review in PostWave.
        </p>
        <strong>B.Tech in Computer Science Engineering</strong>
        <p>
          Kalyani Government Engineering College · 2022 · GPA 8.34
          <br />
          Infosys certifications · Python Programmer and SDET Developer
        </p>
      </div>
    </section>
  );
}
