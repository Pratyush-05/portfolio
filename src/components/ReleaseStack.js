import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";

const ReleaseStack = ({ releases }) => {
  const [current, setCurrent] = useState(0);
  const tabs = useRef([]);
  const count = releases.length;

  const select = (index, focus) => {
    setCurrent(index);
    if (focus && tabs.current[index]) tabs.current[index].focus();
  };

  const onKeyDown = (event, index) => {
    const moves = {
      ArrowRight: (index + 1) % count,
      ArrowDown: (index + 1) % count,
      ArrowLeft: (index - 1 + count) % count,
      ArrowUp: (index - 1 + count) % count,
      Home: 0,
      End: count - 1,
    };
    if (event.key in moves) {
      event.preventDefault();
      select(moves[event.key], true);
    }
  };

  return (
    <div className="stack">
      <div className="stack-tabs" role="tablist" aria-label="Roles">
        {releases.map((release, index) => (
          <button
            key={release.id}
            ref={(el) => {
              tabs.current[index] = el;
            }}
            type="button"
            role="tab"
            id={`release-tab-${release.id}`}
            aria-selected={index === current}
            aria-controls="release-panel"
            tabIndex={index === current ? 0 : -1}
            className="stack-tab"
            onClick={() => select(index, false)}
            onKeyDown={(event) => onKeyDown(event, index)}
          >
            {release.tab}
          </button>
        ))}
      </div>

      <div className="stack-deck">
        {releases.map((release, index) => {
          const depth = (index - current + count) % count;
          const front = depth === 0;
          return (
            <div
              key={release.id}
              className={`card${front ? " is-front" : ""}`}
              style={{ "--depth": depth, "--order": index }}
              role={front ? "tabpanel" : undefined}
              id={front ? "release-panel" : undefined}
              aria-labelledby={front ? `release-tab-${release.id}` : undefined}
              aria-hidden={front ? undefined : true}
              onClick={front ? undefined : () => select(index, false)}
            >
              <div className="card-top">
                <span className="card-tab">{release.label}</span>
                <span className="card-when">{release.when}</span>
              </div>
              <p className="card-company">{release.company}</p>
              <p className="card-role">{release.role}</p>
              <ul className="card-list">
                {release.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              {front && (
                <Link className="card-link" to={`/about#${release.entry}`}>
                  See full role details
                </Link>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ReleaseStack;
