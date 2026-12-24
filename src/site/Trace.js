import React, { useEffect, useState } from "react";
import { questions } from "./data";
import { cite, reduceMotion } from "./cite";
import "./Trace.css";

const TYPE_MS = 24;
const FINDING_MS = 420;

const Trace = () => {
  const [qid, setQid] = useState(questions[0].id);
  const [typed, setTyped] = useState(0);
  const [shown, setShown] = useState(0);
  const [still] = useState(reduceMotion);
  const q = questions.find((item) => item.id === qid);
  const done = typed >= q.call.length && shown >= q.findings.length;

  useEffect(() => {
    const current = questions.find((item) => item.id === qid);
    if (still) {
      setTyped(current.call.length);
      setShown(current.findings.length);
      return undefined;
    }
    setTyped(0);
    setShown(0);
    const timers = [];
    let i = 0;
    const ticker = window.setInterval(() => {
      i += 1;
      setTyped(i);
      if (i >= current.call.length) {
        window.clearInterval(ticker);
        current.findings.forEach((_, k) => {
          timers.push(window.setTimeout(() => setShown(k + 1), FINDING_MS * (k + 1)));
        });
      }
    }, TYPE_MS);
    return () => {
      window.clearInterval(ticker);
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, [qid, still]);

  return (
    <section className="trace" aria-labelledby="trace-title">
      <div className="trace-head">
        <h2 id="trace-title" className="trace-title">Ask about my work</h2>
        <p className="trace-hint">Every answer links to where it's written on this page.</p>
      </div>

      <div className="trace-questions" role="group" aria-label="Questions">
        {questions.map((item) => (
          <button
            key={item.id}
            type="button"
            className="trace-q"
            aria-pressed={item.id === qid}
            onClick={() => setQid(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="trace-log">
        <p className="trace-call" aria-hidden="true">
          <span className="trace-prompt">$</span> {q.call.slice(0, typed)}
          {typed < q.call.length && <span className="trace-caret" />}
        </p>
        <ol className="trace-findings">
          {q.findings.slice(0, shown).map((f) => (
            <li key={f.text} className="trace-finding">
              <span className="trace-check">ok</span>
              <span className="trace-text">{f.text}</span>
              <button
                type="button"
                className="trace-cite"
                aria-label={`Show evidence: ${f.text}`}
                onClick={() => cite(f.cite)}
              >
                Evidence
              </button>
            </li>
          ))}
        </ol>
        <p className={`trace-verdict${done ? " is-done" : ""}`} aria-hidden="true">
          {done ? `${q.findings.length} findings, each with its source` : "Reading the page"}
        </p>
      </div>

      <p className="sr-only" aria-live="polite">
        {done ? `${q.findings.length} findings for: ${q.label}` : ""}
      </p>
    </section>
  );
};

export default Trace;
