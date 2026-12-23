import { useState, useEffect } from "react";

// Each node has a label, explanation, desktop coordinates and phone coordinates.
// Routes are ordered visits. A repeated node represents a verification loop.
const labs = [
  {
    title: "LLM Gateway",
    nodes: [
      ["Request", "Receive the question and its context.", 9, 50, 50, 8],
      [
        "Gateway",
        "Validate the API request and check access before routing.",
        26,
        50,
        50,
        23,
      ],
      [
        "Routing",
        "Classify the task by complexity and its need for external evidence.",
        44,
        50,
        50,
        38,
      ],
      [
        "Fast model",
        "A short definition can use a low-latency provider.",
        67,
        18,
        16,
        60,
      ],
      [
        "Reasoning",
        "Send the comparison to a provider suited to multi-step trade-offs.",
        67,
        50,
        50,
        60,
      ],
      [
        "Retrieval",
        "Look up relevant policy passages before calling a model.",
        59,
        81,
        84,
        53,
      ],
      [
        "Grounded LLM",
        "Ask the provider to use only the supplied evidence.",
        78,
        81,
        84,
        73,
      ],
      [
        "Response",
        "Return a consistent response format to the caller.",
        91,
        50,
        50,
        90,
      ],
    ],
    routes: [
      [
        "Quick question",
        "“What is JSON?” A short definition needs no document lookup.",
        [0, 1, 2, 3, 7],
      ],
      [
        "Complex reasoning",
        "Compare two database migration plans. Trade-offs justify a reasoning model.",
        [0, 1, 2, 4, 7],
      ],
      [
        "Document question",
        "“What is our refund window?” Retrieve the policy first.",
        [0, 1, 2, 5, 6, 7],
      ],
    ],
  },
  {
    title: "RAG Pipeline",
    nodes: [
      [
        "Documents",
        "Read the policy and retain file names and page numbers.",
        10,
        23,
        22,
        9,
      ],
      [
        "Chunking",
        "Split the policy into overlapping passages to preserve context.",
        34,
        23,
        22,
        28,
      ],
      [
        "Embeddings",
        "Encode each passage as a vector so related meanings can be compared.",
        60,
        23,
        22,
        47,
      ],
      [
        "Vector store",
        "Index vectors alongside the original text and page references.",
        87,
        23,
        22,
        67,
      ],
      [
        "Question",
        "Encode the question using the same embedding model.",
        88,
        80,
        77,
        10,
      ],
      [
        "Retrieval",
        "Compare the query with indexed passages and rerank the closest matches.",
        62,
        67,
        77,
        41,
      ],
      [
        "LLM",
        "Insert the best passages into the prompt and ask for citations.",
        36,
        67,
        77,
        66,
      ],
      [
        "Answer",
        "Return the refund window and its source, or explain that the evidence is missing.",
        10,
        67,
        77,
        89,
      ],
    ],
    routes: [
      [
        "Full pipeline",
        "Index a new policy, then use it to answer a question.",
        [0, 1, 2, 3, 5, 6, 7],
      ],
      [
        "Ask a question",
        "The policy is already indexed. Retrieve the passages closest to the question.",
        [4, 5, 6, 7],
      ],
      [
        "Index only",
        "Prepare the documents once for future queries.",
        [0, 1, 2, 3],
      ],
    ],
  },
  {
    title: "Agentic Workflow",
    nodes: [
      [
        "Input",
        "Receive a task and identify the desired output.",
        9,
        48,
        50,
        8,
      ],
      [
        "Planning",
        "Break the task into tool calls and verification steps.",
        26,
        48,
        50,
        22,
      ],
      [
        "Tool selection",
        "Decide between reference lookup and arithmetic.",
        43,
        48,
        50,
        36,
      ],
      [
        "Search",
        "Look for supporting passages in the handbook.",
        60,
        19,
        23,
        50,
      ],
      ["Calculator", "Compute 18 × 12 with a calculator.", 60, 78, 77, 50],
      [
        "Execution",
        "Run the selected tool and collect its result.",
        75,
        48,
        50,
        64,
      ],
      [
        "Evaluation",
        "Check the citation or verify that 216 divided by 12 equals 18.",
        90,
        48,
        50,
        78,
      ],
      [
        "Refine",
        "Attach the missing page reference and send the revision for another check.",
        90,
        83,
        20,
        90,
      ],
      [
        "Final output",
        "Return the verified result to the user.",
        90,
        15,
        80,
        90,
      ],
    ],
    routes: [
      [
        "Evidence found",
        "Look up a handbook rule and verify its source.",
        [0, 1, 2, 3, 5, 6, 8],
      ],
      [
        "Missing citation",
        "The first response lacks a reference. Refine it and check again.",
        [0, 1, 2, 3, 5, 6, 7, 6, 8],
      ],
      [
        "Numeric question",
        "Calculate 18 × 12 and verify it with the inverse operation.",
        [0, 1, 2, 4, 5, 6, 8],
      ],
    ],
  },
];
function Network({ nodes, routes }) {
  const [choice, choose] = useState(0),
    [step, seek] = useState(0),
    [playing, play] = useState(false);
  const [, question, path] = routes[choice];
  const current = path[step],
    last = step === path.length - 1;
  useEffect(() => {
    if (!playing) return;
    if (last) {
      play(false);
      return;
    }
    const timer = setTimeout(() => seek((s) => s + 1), 1450);
    return () => clearTimeout(timer);
  }, [playing, last, step]);
  function select(i, s = 0) {
    play(false);
    choose(i);
    seek(s);
  }
  const edges = new Set(
    routes.flatMap(([, , ids]) =>
      ids.slice(1).map((id, i) => ids[i] + "-" + id),
    ),
  );
  return (
    <div className="lab-panel">
      <div className="scenarios">
        {routes.map(([label], i) => (
          <button
            key={label}
            aria-pressed={choice === i}
            onClick={() => select(i)}
          >
            {label}
          </button>
        ))}
      </div>
      <p className="question">{question}</p>
      <div className="network">
        {[2, 4].map((axis) => (
          <svg
            key={axis}
            className={"links axis" + axis}
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {Array.from(edges, (key) => {
              const [a, b] = key.split("-").map(Number),
                u = nodes[a],
                v = nodes[b];
              const next = path.findIndex(
                (id, i) => id === b && path[i - 1] === a,
              );
              const active = path[step - 1] === a && current === b;
              const curve = edges.has(b + "-" + a);
              const d =
                "M" +
                u[axis] +
                " " +
                u[axis + 1] +
                (curve
                  ? " Q" +
                    ((u[axis] + v[axis]) / 2 + (a < b ? 7 : -7)) +
                    " " +
                    ((u[axis + 1] + v[axis + 1]) / 2 + (a < b ? 8 : -8)) +
                    " "
                  : " L") +
                v[axis] +
                " " +
                v[axis + 1];
              return (
                <g
                  key={key}
                  className={
                    next < 0 ? "" : next <= step ? "visited" : "planned"
                  }
                >
                  <path d={d} />
                  {(active || (playing && next === step + 1)) && (
                    <path
                      className={"spark " + (playing ? "moving" : "")}
                      d={d}
                      pathLength="100"
                    />
                  )}
                </g>
              );
            })}
          </svg>
        ))}
        {nodes.map(([name, , x, y, m, n], i) => (
          <button
            key={name}
            className={
              "node " +
              (path.includes(i) ? "route " : "") +
              (path.slice(0, step).includes(i) ? "done" : "")
            }
            aria-pressed={i === current}
            style={{
              "--x": x + "%",
              "--y": y + "%",
              "--m": m + "%",
              "--n": n + "%",
            }}
            onClick={() => {
              const index = path.includes(i)
                ? choice
                : routes.findIndex((r) => r[2].includes(i));
              select(index, routes[index][2].indexOf(i));
            }}
          >
            <b>{i + 1}</b>
            {name}
          </button>
        ))}
      </div>
      <div className="inspector">
        <div aria-live="polite">
          <small>
            STEP {step + 1} / {path.length}
          </small>
          <h2>{nodes[current][0]}</h2>
          <p>{nodes[current][1]}</p>
        </div>
        <div className="row">
          <button
            className="btn p"
            onClick={() => {
              if (last) seek(0);
              play(!playing);
            }}
          >
            {playing ? "Pause" : "Play"}
          </button>
          <button
            className="btn"
            disabled={last}
            onClick={() => select(choice, step + 1)}
          >
            Next
          </button>
          <button className="btn" onClick={() => select(choice)}>
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}
export default function Lab() {
  const [tab, set] = useState(0);
  return (
    <section id="lab" className="view" data-t="AI Lab – Saptarshi Dhibar">
      <div className="w">
        <p className="lb">
          <i />
          Interactive simulations · Local only
        </p>
        <h1 className="h1">AI Lab</h1>
        <p className="lead">
          Choose a scenario, then play the route or select a node to inspect it.
        </p>
        <div className="lab-tabs">
          {labs.map(({ title }, i) => (
            <button key={title} aria-pressed={tab === i} onClick={() => set(i)}>
              {title}
            </button>
          ))}
        </div>
        <Network key={tab} {...labs[tab]} />
      </div>
    </section>
  );
}
