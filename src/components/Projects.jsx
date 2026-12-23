import { useState, useEffect, useRef } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import { projects, filters, matchesFilter } from "../data";
import { github } from "../pages/Home";
const art = {
  8: ["postwave", "Draft editor connected to a review step"],
  0: ["gateway", "One gateway branching to three model providers"],
  2: ["rag", "Documents transformed into vectors for inference"],
};
const repos = {
  8: github + "/AI-Linkedin-Generator",
  7: github + "/Saptarshi-portfolio",
};
const order = [8, 0, 2, 1, 3, 4, 5, 6, 9, 10, 7];
function Study({ items, start, close }) {
  const [pos, set] = useState(start),
    ref = useRef();
  const index = items[pos],
    [title, , goal, summary, stack, , org, , details, date] = projects[index];
  const step = (delta) => set((pos + delta + items.length) % items.length);
  useEffect(() => {
    const dialog = ref.current,
      trigger = document.activeElement;
    dialog.showModal();
    return () => {
      dialog.close();
      trigger?.focus({ preventScroll: true });
    };
  }, []);
  useEffect(() => {
    ref.current.scrollTop = 0;
  }, [pos]);
  return (
    <dialog
      ref={ref}
      aria-labelledby="title"
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") step(-1);
        if (e.key === "ArrowRight") step(1);
      }}
    >
      <article>
        <div className="spread">
          <small>
            {org} {date}
          </small>
          <button aria-label="Close" onClick={close}>
            <X />
          </button>
        </div>
        <div aria-live="polite">
          <h2 id="title">{title}</h2>
          <strong>{goal}</strong>
          <p>{summary}</p>
          <h3>My contribution</h3>
          <ul>
            {details.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
          <small>{stack.join(" · ")}</small>
        </div>
        <div className="spread">
          {repos[index] ? (
            <a className="link" href={repos[index]}>
              Repository ↗
            </a>
          ) : (
            <span>Professional work</span>
          )}
          {items.length > 1 && (
            <div>
              <button aria-label="Previous project" onClick={() => step(-1)}>
                <ChevronLeft />
              </button>
              {pos + 1} / {items.length}
              <button aria-label="Next project" onClick={() => step(1)}>
                <ChevronRight />
              </button>
            </div>
          )}
        </div>
      </article>
    </dialog>
  );
}
export default function Projects() {
  const [filter, setFilter] = useState("all"),
    [selected, select] = useState(null);
  const items = order.filter((i) => matchesFilter(projects[i], filter));
  return (
    <section id="projects" tabIndex={-1}>
      <span id="work" />
      <small>01 / Portfolio</small>
      <div className="spread">
        <h2>Selected projects</h2>
        <div className="choices">
          {filters.map(([id, name]) => (
            <button
              key={id}
              aria-pressed={filter === id}
              onClick={() => setFilter(id)}
            >
              {name}
            </button>
          ))}
        </div>
      </div>
      <div className="showcase" data-filter={filter}>
        {items.map((i, j) => {
          const [title, , goal, summary, stack, , org] = projects[i];
          return (
            <article
              key={i}
              className={art[i] ? "feature " + art[i][0] : "row"}
            >
              {art[i] && (
                <img
                  loading="lazy"
                  width="768"
                  height="512"
                  src={"/art/" + art[i][0] + ".webp"}
                  alt={"Concept illustration · " + art[i][1]}
                />
              )}
              <div>
                <small>{org}</small>
                <h3>
                  <button onClick={() => select(j)}>
                    {title}
                    <ArrowUpRight />
                  </button>
                </h3>
                {art[i] && <p>{summary}</p>}
                <div className="tech">
                  {art[i] ? stack.join("  /  ") : goal}
                </div>
              </div>
            </article>
          );
        })}
      </div>
      {selected !== null && (
        <Study items={items} start={selected} close={() => select(null)} />
      )}
    </section>
  );
}
