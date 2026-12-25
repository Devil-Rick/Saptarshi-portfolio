export default function Intro({ available = __INTRO_AVAILABLE__ }) {
  return (
    <section className="introduction" aria-labelledby="meet">
      <h2 id="meet">Meet me in 60 seconds.</h2>
      <p>
        A quick intro, in my own words.
        {available && " AI-generated introduction."}
      </p>
      <div className="film">
        {available ? (
          <video
            controls
            playsInline
            preload="metadata"
            aria-label="AI-generated introduction"
            aria-describedby="transcript"
            src="/media/intro.mp4"
          />
        ) : (
          <>
            <span>AI-generated introduction</span>
            <svg
              preserveAspectRatio="none"
              viewBox="0 0 540 230"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="haze" x2="0" y2="1">
                  <stop stopColor="currentColor" stopOpacity=".26" />
                  <stop offset="1" stopColor="currentColor" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                d="M0 160Q160 198 290 112T540 68"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
                opacity=".65"
              />
              <path d="M0 80Q180 210 316 112T540 10V230H0" fill="url(#haze)" />
              <path
                d="M0 150C170 35 240 257 405 110Q470 46 540 81V230H0"
                fill="url(#haze)"
                stroke="currentColor"
                strokeWidth=".7"
              />
            </svg>
            <strong>Video coming soon</strong>
          </>
        )}
      </div>
      <details id="transcript">
        <summary>View transcript</summary>
        <p>
          Hi, I’m Saptarshi, an AI engineer based in Pune. I have about four
          years of experience across AI engineering, platform engineering and
          test automation. I started in QA and data validation at Infosys, where
          I built a Pytest framework with more than 110 automated tests and used
          generative AI to create over 150 test cases. Today I work on
          enterprise AI infrastructure: multi-provider LLM integration,
          intelligent model routing, MCP and A2A integrations and RAG
          prototypes. I care about building AI systems that are secure, reliable
          and well tested. If that sounds like what your team needs, I’d love to
          talk.
        </p>
      </details>
    </section>
  );
}
