import React, { useState } from "react";
import "./Writing.css";

const designChoices = [
  {
    title: "Read-only tools.",
    text: "The agent can look but never change anything. That made it safe to point at production data and easy to get approved.",
  },
  {
    title: "Evidence before conclusions.",
    text: "Every claim in the report points to the log line, build or commit it came from, so an engineer can verify it instead of trusting it.",
  },
  {
    title: "Confidence labels.",
    text: "The agent says how sure it is. A low-confidence finding is still useful as a lead, and it stops anyone treating a guess as a fact.",
  },
  {
    title: "Structured output.",
    text: "The report has a fixed shape, so it reads the same every time and can feed other tools.",
  },
  {
    title: "The engineer decides.",
    text: "The agent narrows the search. A person still confirms the cause and makes the fix.",
  },
];

const Writing = () => {
  const [open, setOpen] = useState(false);

  return (
    <article className="writing-card">
      <h3 className="writing-title">
        How I cut debugging time by 70 to 75% with an LLM root-cause agent
      </h3>
      <p className="writing-meta">December 2026 · AI engineering</p>
      <p>
        On a large payments reporting platform, the slowest part of fixing a
        production issue was never the fix. It was finding the cause. An
        engineer would jump between logs, build history and recent code
        changes, holding the whole picture in their head, and a hard issue
        could take most of a day.
      </p>

      {open && (
        <div id="writing-body" className="writing-body">
          <p>
            I wanted an assistant that does that first sweep for us: gather the
            evidence, connect it, and hand back a short report that an engineer
            can check in minutes.
          </p>

          <h4>What it does</h4>
          <p>
            Given an incident, the agent pulls evidence from three places
            through MCP tools: the logs (Splunk), the build and deploy history
            (Jenkins) and the code changes (Bitbucket). It then returns a
            structured finding: the likely cause, the evidence behind it, and a
            confidence label for each claim.
          </p>

          <h4>Design choices that mattered</h4>
          <ol>
            {designChoices.map((choice) => (
              <li key={choice.title}>
                <strong>{choice.title}</strong> {choice.text}
              </li>
            ))}
          </ol>

          <h4>What came of it</h4>
          <p>
            Together with AI-assisted debugging workflows built on GitHub
            Copilot and MCP, this cut the time we spend on complex debugging by
            70 to 75%. It also led to two related pieces of work: an MCP server
            that gives agents context across 30+ repositories, and Context as
            Code, a team practice of keeping AI-readable docs next to the code
            they describe.
          </p>

          <h4>What I'd tell another team</h4>
          <p>
            Start read-only, make every claim cite its evidence, and let the
            model say when it isn't sure. Those three choices did more for
            trust than any prompt tweak.
          </p>
        </div>
      )}

      <button
        type="button"
        className="writing-toggle"
        aria-expanded={open}
        aria-controls="writing-body"
        onClick={() => setOpen(!open)}
      >
        {open ? "Show less" : "Read the write-up"}
      </button>
    </article>
  );
};

export default Writing;
