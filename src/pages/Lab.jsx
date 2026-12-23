import { useState } from "react";
const demos = ["LLM Gateway", "RAG Pipeline", "Agentic Workflow"];
const requests = [
  [
    "Quick question",
    "Fast model",
    "“What is JSON?” needs a short definition. A fast provider can answer without document lookup.",
  ],
  [
    "Complex reasoning",
    "Power model",
    "“Compare two database migration plans.” Multiple trade-offs justify a reasoning model and a longer response time.",
  ],
  [
    "Document question",
    "Retrieval",
    "“What is our refund window?” Retrieve the policy first so the model can quote the correct terms.",
  ],
];
const rag = [
  ["Documents", "Read the policy and retain its source and page numbers."],
  [
    "Chunking",
    "Split the policy into passages with enough overlap to preserve nearby conditions.",
  ],
  [
    "Embeddings",
    "Encode each passage as a vector so related meanings can be compared.",
  ],
  [
    "Vector store",
    "Index the vectors alongside the original text and page references.",
  ],
  [
    "Retrieval",
    "Embed the question, find nearby passages and rerank them by relevance.",
  ],
  [
    "LLM",
    "Insert the best passages into the prompt and ask the model to cite its evidence.",
  ],
  [
    "Answer",
    "Return the refund window with a page reference, or say when the evidence is missing.",
  ],
];
export default function Lab() {
  const [demo, change] = useState(0),
    [choice, set] = useState(0);
  const agent = [
    "Input",
    "Planning",
    "Tool selection",
    choice === 2 ? "Calculator" : "Search",
    "Execution",
    "Evaluation",
    ...(choice === 1 ? ["Refine", "Recheck"] : []),
    "Final output",
  ];
  const gateway =
    demo !== 0
      ? []
      : [
          "User request",
          "API gateway",
          "Routing",
          ...(choice === 2
            ? ["Retrieval", "Grounded model"]
            : [requests[choice][1]]),
          "Response",
        ];
  const steps = [gateway, rag.map((r) => r[0]), agent][demo];
  const options = [
    requests.map((r) => r[0]),
    [],
    ["Evidence found", "Missing citation", "Numeric question"],
  ][demo];
  const note = [
    requests[choice]?.[2],
    rag[choice][1],
    [
      "The agent searches the handbook and checks that the cited page supports the answer before returning it.",
      "The first answer lacks a citation. Evaluation sends it back for a source, then a second check verifies the revised text.",
      "The planner selects a calculator for 18 × 12. Evaluation checks the result by dividing 216 by 12 before returning 216.",
    ][choice],
  ][demo];
  return (
    <section id="lab" tabIndex={-1}>
      <small>02 / Interactive simulations</small>
      <div className="spread">
        <h2>AI Lab</h2>
        <p>Illustrative only · Runs in your browser</p>
      </div>
      <div className="lab">
        <div className="switch">
          {demos.map((d, i) => (
            <button
              key={d}
              aria-pressed={demo === i}
              onClick={() => {
                change(i);
                set(0);
              }}
            >
              {d}
            </button>
          ))}
        </div>
        <div className="console">
          {demo === 1 ? (
            <strong>Select a stage to inspect the pipeline.</strong>
          ) : (
            <div className="choices">
              {options.map((o, i) => (
                <button
                  key={o}
                  aria-pressed={choice === i}
                  onClick={() => set(i)}
                >
                  {o}
                </button>
              ))}
            </div>
          )}
          <div className="flow" key={demo + "-" + choice}>
            {steps.map((s, i) =>
              demo === 1 ? (
                <button
                  key={s}
                  aria-pressed={choice === i}
                  onClick={() => set(i)}
                >
                  {s}
                </button>
              ) : (
                <span
                  key={s}
                  className={i === 3 || s === "Refine" ? "hot" : ""}
                >
                  {s}
                </span>
              ),
            )}
          </div>
          <p aria-live="polite">{note}</p>
        </div>
      </div>
    </section>
  );
}
