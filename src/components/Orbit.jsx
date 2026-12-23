export default function Orbit() {
  function move({ currentTarget: el, clientX, clientY }) {
    if (
      !matchMedia(
        "(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)",
      ).matches
    )
      return;
    const b = el.getBoundingClientRect();
    el.style.setProperty(
      "--x",
      ((clientX - b.left) / b.width - 0.5) * 24 + "px",
    );
    el.style.setProperty(
      "--y",
      ((clientY - b.top) / b.height - 0.5) * 18 + "px",
    );
  }
  return (
    <div
      className="orbit"
      onPointerMove={move}
      onPointerLeave={(e) => {
        e.currentTarget.style.removeProperty("--x");
        e.currentTarget.style.removeProperty("--y");
      }}
    >
      <div className="scene">
        <picture>
          <source media="(max-width:700px)" srcSet="/art/orbit-phone.webp" />
          <img
            src="/art/orbit.webp"
            fetchPriority="high"
            alt="A sphere of connected neural nodes suspended above a graphite computing platform"
          />
        </picture>
        <svg viewBox="0 0 1984 794" aria-hidden="true">
          <ellipse
            cx="1460"
            cy="261"
            rx="420"
            ry="89"
            transform="rotate(-15 1460 261)"
          />
          <ellipse
            cx="1470"
            cy="276"
            rx="365"
            ry="107"
            transform="rotate(20 1470 276)"
          />
          <path d="M0 764 L850 662 L960 659 L1360 617 L1480 610 L1480 485 L1395 401 L1510 211 L1690 125" />
          {[
            [1510, 211],
            [1395, 401],
            [1300, 342],
            [1480, 486],
            [1590, 320],
          ].map(([x, y], i) => (
            <circle
              key={x}
              cx={x}
              cy={y}
              r="6"
              style={{ animationDelay: -i * 0.7 + "s" }}
            />
          ))}
        </svg>
      </div>
      <div className="w">
        <div className="identity">
          <p className="lb">
            <i />
            Pune, India · Open to conversations
          </p>
          <h1>
            Saptarshi <br />
            Dhibar<span>.</span>
          </h1>
          <h2>
            AI Engineer <span>&amp;</span> Python Developer
          </h2>
          <p className="lead">
            Building reliable AI systems with engineering rigour, from
            multi-model gateways to retrieval pipelines and intelligent agents.
          </p>
          <div className="row">
            <a className="btn p" href="/projects/">
              Explore projects ↗
            </a>
            <a href="/Saptarshi_Dhibar_Resume.pdf" download className="btn dlb">
              ↓ Resume
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
