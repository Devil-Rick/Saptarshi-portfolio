import { useLayoutEffect, useRef, useState } from "react";
import { projects, filters, matchesFilter } from "../data";
import ProjectArtwork from "./ProjectArtwork";

const concepts = {
  8: ["postwave", "Manuscript drafts passing through review"],
  0: ["gateway", "A gateway routing requests to three providers"],
  2: ["retrieval", "Documents transformed into vectors for a database"],
  1: ["agents", "Two agent systems exchanging signals"],
};
export function Tags({ values }) {
  return (
    <div className="tg2">
      {values.map((value) => (
        <span key={value}>{value}</span>
      ))}
    </div>
  );
}

export function ProjectGrid({
  indices,
  onOpen,
  showArtwork = false,
  Heading = "h2",
  compact = false,
  collection = indices,
}) {
  return (
    <div className={compact ? "gallery index-list" : "gallery features"}>
      {indices.map((index) => {
        const p = projects[index];
        return (
          <article data-project={index} key={index} className="card pc rv">
            <button
              className="open-project"
              aria-label={`View details: ${p[0]}`}
              onClick={() => onOpen(collection, index)}
            />
            <div className={showArtwork ? "v project-cover" : `v v${p[5]}`}>
              {showArtwork &&
                (concepts[index] ? (
                  <img
                    loading="lazy"
                    className="concept"
                    src={"/art/" + concepts[index][0] + ".webp"}
                    alt={"Concept illustration of " + concepts[index][1]}
                  />
                ) : (
                  <ProjectArtwork index={index} />
                ))}
              {p[9] && <span className="per">{p[9]}</span>}
            </div>
            <div className="pb">
              <span className={`org o-${p[7]}`}>
                <i />
                {p[6]}
              </span>
              <Heading>{p[0]}</Heading>
              <p>{p[3]}</p>
              <Tags values={p[4]} />
              <div className="mt">
                <span>{p[2]}</span>
                <span className="go">Details →</span>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}

export function ProjectBrowser({ onOpen }) {
  const [filter, setFilter] = useState("all");
  const container = useRef(null);
  const indices = [8, 0, 2, 1, 3, 4, 5, 6, 9, 10, 7].filter((i) =>
    matchesFilter(projects[i], filter),
  );
  const featured = indices.filter((i) => i === 0 || i === 8);
  const remaining = indices.filter((i) => !featured.includes(i));
  useLayoutEffect(() => {
    const move = () => {
      const button = container.current?.querySelector("button.on");
      const indicator = container.current?.querySelector(".seg-ind");
      if (button && indicator) {
        const rail = container.current;
        if (rail.scrollWidth > rail.clientWidth) {
          rail.scrollLeft =
            button.offsetLeft - (rail.clientWidth - button.offsetWidth) / 2;
        } else rail.scrollLeft = 0;
        indicator.style.width = `${button.offsetWidth}px`;
        indicator.style.height = `${button.offsetHeight}px`;
        indicator.style.transform = `translate(${button.offsetLeft}px, ${button.offsetTop}px)`;
      }
    };
    move();
    const observer = new ResizeObserver(move);
    observer.observe(container.current);
    document.fonts?.ready.then(move);
    return () => observer.disconnect();
  }, [filter]);
  return (
    <>
      <div className="tb">
        <div
          ref={container}
          className="seg"
          role="group"
          aria-label="Filter projects"
          onKeyDown={(event) => {
            if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key))
              return;
            event.preventDefault();
            let i = filters.findIndex(([id]) => id === filter);
            i =
              event.key === "Home"
                ? 0
                : event.key === "End"
                  ? filters.length - 1
                  : (i +
                      (event.key === "ArrowRight" ? 1 : -1) +
                      filters.length) %
                    filters.length;
            setFilter(filters[i][0]);
            container.current.querySelectorAll("button")[i].focus();
          }}
        >
          <span className="seg-ind" aria-hidden="true" />
          {filters.map(([id, label]) => (
            <button
              key={id}
              type="button"
              aria-pressed={filter === id}
              className={filter === id ? "on" : ""}
              onClick={() => setFilter(id)}
            >
              {label}
              <em>{projects.filter((p) => matchesFilter(p, id)).length}</em>
            </button>
          ))}
        </div>
        <p className="cnt" aria-live="polite">
          Showing {indices.length} of {projects.length} projects
        </p>
      </div>
      {featured.length > 0 && (
        <ProjectGrid
          indices={featured}
          collection={indices}
          onOpen={onOpen}
          showArtwork
        />
      )}
      {remaining.length > 0 && (
        <>
          <h2 className="index-heading">Project index</h2>
          <ProjectGrid
            indices={remaining}
            collection={indices}
            compact
            onOpen={onOpen}
            showArtwork
            Heading="h3"
          />
        </>
      )}
    </>
  );
}
