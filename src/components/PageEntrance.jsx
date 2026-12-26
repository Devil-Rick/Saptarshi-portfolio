import { useLayoutEffect, useRef } from "react";
import "../page-entrance.css";

// Decorative layers are transparent without JavaScript and never receive input.
function ProjectShutters() {
  return (
    <div className="work-shutters" aria-hidden="true">
      <i />
      <i />
    </div>
  );
}

function ContactTrails() {
  return (
    <svg
      className="contact-trails"
      viewBox="0 0 1440 900"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {[
        "M-45 608 C225 590 380 726 566 555 S761 489 934 384",
        "M-45 506 C217 438 309 596 522 538 S574 344 860 279",
        "M-45 550 C206 462 471 726 592 482 S830 338 947 204",
      ].map((d) => (
        <path key={d} d={d} pathLength="1" />
      ))}
    </svg>
  );
}

export function InkHeading({ lead, accent }) {
  return (
    <h1 className="ink-heading">
      <span>{lead}</span>{" "}
      <span>
        {accent}
        <svg viewBox="0 0 280 20" aria-hidden="true">
          <path pathLength="1" d="M2 16 Q92 -1 262 6 Q289 8 257 11 L199 14" />
        </svg>
      </span>
    </h1>
  );
}

export function TimelineNode() {
  return (
    <>
      <span className="role-node" aria-hidden="true" />
      <span className="role-line" aria-hidden="true" />
    </>
  );
}

const ease = "cubic-bezier(.2,.72,.23,1)";
const rise = [
  { opacity: 0, translate: "0 10px" },
  { opacity: 1, translate: "0 0" },
];

function projects(play) {
  // The right leaf is rotated, so both move toward their local left edge.
  play(
    ".work-shutters i",
    [
      { opacity: 1, transform: "translateX(0)" },
      { opacity: 1, offset: 0.75 },
      { opacity: 0, transform: "translateX(-110%)" },
    ],
    470,
    0,
    0,
    "cubic-bezier(.57,.02,.21,1)",
  );
  play(
    "#work .sh",
    [{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0)" }],
    340,
    145,
  );
  play("#work .tb", rise, 250, 235);
  // Keep the existing hover tilt and scroll animation on the cards themselves.
  play(
    "#work .features .pc",
    [
      { opacity: 0, translate: "0 18px" },
      { opacity: 1, translate: "0 0" },
    ],
    350,
    315,
    94,
  );
}

function about(play) {
  // Animate the ink across each line, then finish with a hand-drawn stroke.
  const ink = {
    maskImage: "linear-gradient(103deg,black 44%,transparent 50%)",
    maskSize: "240% 100%",
  };
  play(
    ".ink-heading span",
    [
      { ...ink, maskPosition: "100% 0" },
      { ...ink, maskPosition: "0% 0" },
    ],
    310,
    0,
    179,
    "ease-in-out",
  );
  play(
    ".ink-heading path",
    [
      { strokeDashoffset: 1, opacity: 1 },
      { strokeDashoffset: 0, opacity: 1, offset: 0.72 },
      { strokeDashoffset: 0, opacity: 0 },
    ],
    397,
    409,
  );
  play(".story p", rise, 295, 245, 72);
  play(
    ".modules path",
    [
      { clipPath: "inset(0 50%)", opacity: 0 },
      { clipPath: "inset(0 0%)", opacity: 1 },
    ],
    276,
    304,
    77,
  );
}

function experience(play) {
  play(
    ".roles button:not(:last-child) .role-line, .milestones .role-line",
    [
      {
        transform: "scaleY(0)",
        backgroundColor: "var(--gold)",
      },
      { transform: "none", backgroundColor: "var(--gold)", offset: 0.8 },
      { transform: "none", backgroundColor: "var(--mute)" },
    ],
    232,
    54,
    180,
    "linear",
  );
  play(
    ".role-node",
    [
      { opacity: 0, transform: "scale(.42)" },
      {
        opacity: 1,
        transform: "scale(1.35)",
        boxShadow: "0 0 17px var(--gold)",
        backgroundColor: "var(--gold)",
        offset: 0.42,
      },
      { opacity: 1, transform: "scale(1)" },
    ],
    285,
    0,
    180,
    "ease-in-out",
  );
  play(
    "#contributions",
    [
      { opacity: 0, translate: "12px 0" },
      { opacity: 1, translate: "0 0" },
    ],
    340,
    168,
  );
  play(".prior>div", rise, 260, 355, 66);
}

function contact(play) {
  play(
    ".contact-trails path",
    [
      { strokeDashoffset: 0.34, opacity: 0 },
      { opacity: 1, offset: 0.26 },
      { opacity: 0.88, offset: 0.65 },
      { strokeDashoffset: -1, opacity: 0 },
    ],
    653,
    0,
    69,
    "ease-in-out",
  );
  play(
    ".reach h1",
    [
      { opacity: 0, clipPath: "inset(0 0 100% 0)" },
      { opacity: 1, clipPath: "inset(0)" },
    ],
    335,
    38,
  );
  play(
    ".channels a,.reach .phone",
    [
      { opacity: 0, translate: "-9px 0" },
      { opacity: 1, translate: "0 0" },
    ],
    248,
    151,
    67,
  );
  play("#cf", [{ opacity: 0 }, { opacity: 1 }], 285, 121);
  play("#cf h2,#cf label,#cf button", rise, 248, 206, 68);
}

const entrances = { work: projects, about, experience, contact };

export function PageEntrance({ page, children }) {
  const main = useRef(null);
  const visited = useRef(false);
  useLayoutEffect(() => {
    const root = main.current;
    const speed = visited.current ? 0.62 : 1;
    visited.current = true;
    const start = entrances[page];
    const reduced = matchMedia("(prefers-reduced-motion:reduce)");
    if (!start || reduced.matches || !root.animate) return;
    const animations = [];
    // Snapshot the mounted elements once per route. Replacing a card or role
    // during an interaction can't enroll its replacement in this entrance.
    function play(
      selector,
      frames,
      duration,
      delay = 0,
      step = 0,
      easing = ease,
    ) {
      root.querySelectorAll(selector).forEach((element, index) => {
        animations.push(
          element.animate(frames, {
            id: "entrance-" + page,
            duration: duration * speed,
            delay: (delay + index * step) * speed,
            easing,
            fill: "backwards",
          }),
        );
      });
    }
    let pending;
    const stop = () => {
      cancelAnimationFrame(pending);
      for (const animation of animations) animation.cancel();
      reduced.removeEventListener("change", stop);
      root.removeEventListener("pointerdown", stop, true);
      root.removeEventListener("focusin", onFocus);
    };
    const onFocus = (event) => {
      if (event.target !== root) stop();
    };
    function begin() {
      try {
        start(play);
      } catch {
        // Leave the route usable if a browser rejects a keyframe.
        stop();
        return;
      }
      Promise.allSettled(animations.map((a) => a.finished)).then(stop);
    }
    reduced.addEventListener("change", stop);
    root.addEventListener("pointerdown", stop, true);
    root.addEventListener("focusin", onFocus);
    // Allow the compact timeline to hydrate before collecting its nodes.
    if (page === "experience" && matchMedia("(max-width: 950px)").matches)
      pending = requestAnimationFrame(begin);
    else begin();
    return stop;
  }, [page]);

  return (
    <main id="main-content" ref={main} tabIndex={-1}>
      {page === "work" && <ProjectShutters />}
      {page === "contact" && <ContactTrails />}
      {children}
    </main>
  );
}
