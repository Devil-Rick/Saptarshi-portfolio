import { useEffect, useRef } from "react";
import { projects } from "../data";
import { Tags } from "./Projects";

export default function ProjectModal({ selection, setSelection, onClose }) {
  const box = useRef(null);
  const close = useRef(null);
  const { indices, position } = selection;
  const p = projects[indices[position]];
  const step = (delta) =>
    setSelection((current) => ({
      ...current,
      position:
        (current.position + delta + current.indices.length) %
        current.indices.length,
    }));
  useEffect(() => {
    const previous = document.activeElement;
    document.body.classList.add("lock");
    close.current.focus();
    return () => {
      document.body.classList.remove("lock");
      if (previous?.isConnected) previous.focus();
    };
  }, []);
  useEffect(() => {
    box.current.scrollTop = 0;
  }, [position]);
  useEffect(() => {
    const keydown = (event) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") {
        event.preventDefault();
        step(1);
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        step(-1);
      }
      if (event.key === "Tab") {
        const items = [
          ...box.current.querySelectorAll("button:not([disabled]),a[href]"),
        ];
        const first = items[0],
          last = items.at(-1);
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", keydown);
    return () => window.removeEventListener("keydown", keydown);
  });
  return (
    <div
      className="mdl"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={box}
        className="mbox"
        role="dialog"
        aria-modal="true"
        aria-labelledby="mtitle"
      >
        <div className="modal-bar">
          <button
            ref={close}
            className="mx"
            aria-label="Close details"
            onClick={onClose}
          >
            ✕
          </button>
          <span className={`org o-${p[7]}`}>
            <i />
            {p[6]}
            {p[9] && ` · ${p[9]}`}
          </span>
        </div>
        <div>
          <h2 id="mtitle">{p[0]}</h2>
          <p className="mu m-0">{p[3]}</p>
          <div className="mres">
            <small>Project highlight</small>
            <b>{p[2]}</b>
          </div>
          <h3>What I did</h3>
          <ul className="bl">
            {p[8].map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          {[8, 0, 2, 1].includes(indices[position]) && (
            <>
              <h3>Architecture</h3>
              <p className="pipeline">
                {
                  {
                    8: "Brief → Gemini + Groq → Judge → Author review",
                    0: "API → Classifier → Model tier → Provider",
                    2: "Documents → Embeddings → Retrieval → Reranking → Context",
                    1: "Registration → Discovery → Authorized invocation",
                  }[indices[position]]
                }
              </p>
            </>
          )}
          {[7, 8].includes(indices[position]) && (
            <a
              className="repo"
              href={
                "https://github.com/Devil-Rick/" +
                (indices[position] === 8
                  ? "AI-Linkedin-Generator"
                  : "Saptarshi-portfolio")
              }
            >
              GitHub repository ↗
            </a>
          )}
          <h3>Tools</h3>
          <Tags values={p[4]} />
        </div>
        <div className="mf">
          <div className="flex flex-wrap gap-3">
            <button
              className="btn"
              disabled={indices.length < 2}
              onClick={() => step(-1)}
            >
              ← Previous
            </button>
            <button
              className="btn"
              disabled={indices.length < 2}
              onClick={() => step(1)}
            >
              Next →
            </button>
          </div>
          <span className="mu" aria-live="polite">
            {position + 1} / {indices.length}
          </span>
          <a className="btn p" href="/contact/" onClick={onClose}>
            Discuss this project
          </a>
        </div>
      </div>
    </div>
  );
}
