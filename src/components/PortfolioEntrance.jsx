import { useLayoutEffect, useRef, useState } from "react";
import { current } from "../routes";

// Each mask follows the pen through one outline of the supplied monogram.
const strokes = [
  [
    "s",
    "M636 405C914 209 663 130 398 336S520 496 601 614S147 984 88 882S258 639 425 613",
    850,
    0,
  ],
  ["stem", "M916 226Q626 704 514 1100", 420, 630],
  ["bowl", "M485 530C772 291 1352 442 987 691Q839 800 568 927", 480, 830],
  ["swash", "M252 1116C352 925 1424 713 1050 970", 370, 1190],
];
function Monogram() {
  return (
    <svg aria-hidden="true" className="entrance-mark" viewBox="48 187 1110 934">
      {strokes.map(([id, d, duration, delay]) => (
        <g key={id}>
          <mask
            id={"pen-" + id}
            maskUnits="userSpaceOnUse"
            x="0"
            y="0"
            width="1254"
            height="1254"
          >
            <path
              d={d}
              pathLength="1"
              fill="none"
              stroke="white"
              strokeWidth="145"
              strokeLinecap="round"
              style={{
                animationDuration: duration + "ms",
                animationDelay: delay + "ms",
              }}
            />
          </mask>
          <use
            href={"/logo-monogram.svg#" + id}
            mask={"url(#pen-" + id + ")"}
          />
        </g>
      ))}
    </svg>
  );
}
// Pen tracks follow the glyphs at a 100-unit font size. Keep the word joined.
const penTracks = [
  [
    0,
    "M6 -42 C17 -54 38 -66 32 -50 C29 -41 1 13 6 16 C12 21 46 -24 56 -32 C52 -15 46 7 57 6 C76 5 105 -51 99 -66",
    0,
    330,
  ],
  [96, "M0 -16 C14 -9 24 -29 14 -25 C6 -23 -5 -3 4 -1 Q12 2 31 -16", 330, 95],
  [127, "M0 -16 C17 -31 44 -69 32 -65 C21 -61 -9 6 3 5 Q10 5 30 -16", 425, 170],
  [157, "M0 -16 Q16 -34 14 -21 L11 -25 C4 -23 -5 1 4 0 Q11 0 29 -16", 595, 95],
  [
    186,
    "M0 -16 C7 -30 20 -27 17 -17 C14 -7 1 3 -2 -2 Q-5 -7 0 -16 L15 -23 Q17 -12 32 -16",
    690,
    110,
  ],
  [
    218,
    "M0 -16 Q13 -35 2 -3 Q25 -32 19 -16 L16 -5 C27 -17 39 -31 34 -16 C27 3 35 -1 51 -16",
    800,
    160,
  ],
  [269, "M0 -16 C14 -9 24 -29 14 -25 C6 -23 -5 -3 4 -1 Q12 2 31 -16", 960, 100],
];
function Welcome() {
  return (
    <svg
      className="welcome"
      viewBox="-2 -71 320 94"
      role="img"
      aria-label="Welcome."
    >
      <defs>
        <mask
          id="write-welcome"
          maskUnits="userSpaceOnUse"
          x="-2"
          y="-71"
          width="320"
          height="94"
        >
          {penTracks.map(([x, d, start, duration]) => (
            <path
              key={x}
              transform={`translate(${x})`}
              d={d}
              pathLength="1"
              strokeWidth="10"
              stroke="white"
              strokeLinecap="round"
              fill="none"
              style={{
                animationDelay: 730 + start + "ms",
                animationDuration: duration + "ms",
              }}
            />
          ))}
        </mask>
      </defs>
      <text fill="currentColor" mask="url(#write-welcome)">
        Welcome
      </text>
      <text x="300" fill="#38d9d2">
        .
      </text>
    </svg>
  );
}
function Panels() {
  return (
    <div className="entrance-scene" aria-hidden="true">
      {["left", "right"].map((side) => (
        <div className={"portal-panel portal-" + side} key={side}>
          <div className="portal-art" />
          <div className="portal-wall" />
          <div className="portal-floor" />
        </div>
      ))}
      <div className="portal-sweep" />
    </div>
  );
}
export default function PortfolioEntrance({ page }) {
  const [opening, setOpening] = useState(false);
  const [visible, setVisible] = useState(false);
  const container = useRef(null);
  const leaving = useRef(false);
  const fallback = useRef();
  const keyboard = useRef(false);
  // Run once for this document, never when a route mounts during navigation.
  useLayoutEffect(() => {
    delete document.documentElement.dataset.entrance;
    if (current() === "home" && location.pathname === "/") {
      setVisible(true);
    }
  }, []);
  const open = visible && page === "home";
  useLayoutEffect(() => {
    if (!open) return;
    const overlay = container.current;
    const root = document.documentElement;
    // Reserve space only for a real scrollbar. Overlay scrollbars need no gutter.
    const gutter = root.style.scrollbarGutter;
    if (root.clientWidth < innerWidth) root.style.scrollbarGutter = "stable";
    root.classList.add("entrance-open");
    const covered = [
      ...overlay.parentElement.querySelectorAll(
        ":scope > :is(header,main,footer,.skip-link)",
      ),
    ];
    covered.forEach((el) => (el.inert = true));
    overlay.querySelector("button").focus({ preventScroll: true });

    const finish = () => setVisible(false);
    window.addEventListener("popstate", finish);
    window.addEventListener("pagehide", finish);
    return () => {
      clearTimeout(fallback.current);
      root.classList.remove("entrance-open");
      root.style.scrollbarGutter = gutter;
      window.removeEventListener("popstate", finish);
      window.removeEventListener("pagehide", finish);

      covered.forEach((el) => (el.inert = false));
      if (keyboard.current)
        document.querySelector("main")?.focus({ preventScroll: true });
    };
  }, [open]);
  if (!open) return null;
  function enter(event) {
    if (leaving.current) return;
    // Browsers can restore the previous scroll position after hydration.
    // Reset behind the closed panels before measuring the navbar target.
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    leaving.current = true;
    keyboard.current = event.detail === 0;
    const done = () => setVisible(false);
    if (matchMedia("(prefers-reduced-motion:reduce)").matches) return done();
    fallback.current = setTimeout(done, 2100);
    try {
      const node = container.current;
      const mark = node.querySelector(".entrance-mark");
      const from = mark.getBoundingClientRect();
      const to = document.querySelector(".lg img").getBoundingClientRect();
      const button = event.currentTarget.getBoundingClientRect();
      node.style.setProperty(
        "--lift",
        innerHeight / 2 - button.top - button.height / 2 + "px",
      );
      setOpening(true);
      const dx = to.left + to.width / 2 - from.left - from.width / 2;
      const dy = to.top + to.height / 2 - from.top - from.height / 2;
      const flight = mark.animate(
        [
          { transform: "none" },
          {
            transform: `translate(${dx}px,${dy}px) scale(${to.width / from.width})`,
          },
        ],
        {
          delay: 520,
          duration: 1250,
          easing: "cubic-bezier(.66,0,.17,1)",
          fill: "forwards",
        },
      );
      flight.finished.then(done, done);
    } catch {
      done();
    }
  }
  return (
    <div
      ref={container}
      className={opening ? "entrance departing" : "entrance"}
      role="dialog"
      aria-modal="true"
      aria-label="Portfolio entrance"
      onKeyDown={(event) => {
        if (event.key === "Tab") event.preventDefault();
        if (event.key === "Escape")
          event.currentTarget.querySelector("button").click();
      }}
    >
      <Panels />
      <Monogram />
      <Welcome />
      <div className="entrance-action">
        <button
          type="button"
          className="btn"
          aria-disabled={opening}
          onClick={enter}
        >
          <span aria-live="polite">
            {opening ? "Opening portfolio..." : "Enter portfolio"}
          </span>
        </button>
      </div>
    </div>
  );
}
