import React, { useEffect, useMemo, useRef, useState } from "react";

const CommandMenu = ({ open, onClose, actions }) => {
  const dialog = useRef(null);
  const input = useRef(null);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter((a) => `${a.label} ${a.group} ${a.keywords || ""}`.toLowerCase().includes(q));
  }, [actions, query]);

  useEffect(() => {
    const el = dialog.current;
    if (!el || typeof el.showModal !== "function") return;
    if (open && !el.open) {
      setQuery("");
      setActive(0);
      el.showModal();
      if (input.current) input.current.focus();
    } else if (!open && el.open) {
      el.close();
    }
  }, [open]);

  useEffect(() => {
    const option = results[active] && document.getElementById(`cmd-${results[active].id}`);
    if (option) option.scrollIntoView({ block: "nearest" });
  }, [active, results]);

  const run = (action) => {
    onClose();
    // Let the dialog close and hand focus back before the action moves it.
    window.setTimeout(action.run, 0);
  };

  const onKeyDown = (event) => {
    if (!results.length) return;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive((i) => (i + 1) % results.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((i) => (i - 1 + results.length) % results.length);
    } else if (event.key === "Enter") {
      event.preventDefault();
      run(results[Math.min(active, results.length - 1)]);
    }
  };

  let lastGroup = null;

  return (
    <dialog
      ref={dialog}
      className="cmd"
      aria-label="Command menu"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === dialog.current) onClose();
      }}
    >
      <div className="cmd-panel">
        <label className="sr-only" htmlFor="cmd-input">
          Type a command or a section
        </label>
        <input
          ref={input}
          id="cmd-input"
          className="cmd-input"
          type="text"
          autoComplete="off"
          spellCheck="false"
          placeholder="Jump to a section, copy the email, switch theme"
          role="combobox"
          aria-expanded="true"
          aria-controls="cmd-list"
          aria-autocomplete="list"
          aria-activedescendant={results[active] ? `cmd-${results[active].id}` : undefined}
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setActive(0);
          }}
          onKeyDown={onKeyDown}
        />
        <ul id="cmd-list" className="cmd-list" role="listbox" aria-label="Commands">
          {results.map((action, index) => {
            const heading = action.group !== lastGroup ? action.group : null;
            lastGroup = action.group;
            return (
              <li
                key={action.id}
                id={`cmd-${action.id}`}
                role="option"
                aria-selected={index === active}
                className={`cmd-item${heading ? " has-heading" : ""}`}
                data-heading={heading || undefined}
                onMouseMove={() => setActive(index)}
                onClick={() => run(action)}
              >
                <span>{action.label}</span>
                {action.hint && <span className="cmd-hint">{action.hint}</span>}
              </li>
            );
          })}
          {!results.length && (
            <li className="cmd-empty" role="presentation">
              Nothing matches. Try "changelog" or "email".
            </li>
          )}
        </ul>
        <p className="cmd-foot" aria-hidden="true">
          <kbd>↑</kbd> <kbd>↓</kbd> to move, <kbd>Enter</kbd> to run, <kbd>Esc</kbd> to close
        </p>
      </div>
    </dialog>
  );
};

export default CommandMenu;
