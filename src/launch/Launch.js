import React, { useCallback, useEffect, useMemo, useState } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { person, experience, projects, skills, education, releases, stats, features, changes } from "./data";
import ReleaseStack from "./ReleaseStack";
import CommandMenu from "./CommandMenu";
import Notes from "./Notes";
import { goTo, useTheme } from "./theme";
import "./launch.css";

const KIND_LABEL = { added: "Added", improved: "Improved", fixed: "Fixed" };
const TAGS = { mastercard: "Current", accenture: "Major", auxentios: "Beta" };

const bulletText = (job, id) => job.bullets.find((b) => b.id === id).text;

const isMac = () =>
  typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent || "");

const Section = ({ id, title, intro, children }) => (
  <section className="section" id={id} aria-labelledby={`${id}-title`}>
    <header className="section-head">
      <h2 id={`${id}-title`}>{title}</h2>
      {intro && <p className="section-intro">{intro}</p>}
    </header>
    {children}
  </section>
);

const Launch = () => {
  const [theme, toggleTheme] = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState("");
  const [mac, setMac] = useState(false);

  useEffect(() => setMac(isMac()), []);

  useEffect(() => {
    const onKey = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setMenuOpen((open) => !open);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const copyEmail = useCallback(() => {
    const done = () => {
      setCopied("Email copied");
      window.setTimeout(() => setCopied(""), 2400);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(person.email).then(done, () => setCopied("Copy failed. The address is " + person.email));
    } else {
      setCopied("The address is " + person.email);
    }
  }, []);

  const actions = useMemo(
    () => [
      { id: "go-numbers", group: "Jump to", label: "By the numbers", run: () => goTo("numbers") },
      { id: "go-new", group: "Jump to", label: "What's in 5", run: () => goTo("whats-new") },
      { id: "go-modules", group: "Jump to", label: "Modules", keywords: "projects", run: () => goTo("modules") },
      { id: "go-changelog", group: "Jump to", label: "Changelog", keywords: "experience work jobs", run: () => goTo("changelog") },
      { id: "go-specs", group: "Jump to", label: "Tech specs", keywords: "skills education", run: () => goTo("specs") },
      { id: "go-notes", group: "Jump to", label: "Release notes", keywords: "writing blog agent", run: () => goTo("notes") },
      { id: "go-contact", group: "Jump to", label: "Get in touch", keywords: "contact hire email", run: () => goTo("get-started") },
      { id: "copy-email", group: "Actions", label: "Copy email address", keywords: "contact mail", run: copyEmail },
      { id: "resume", group: "Actions", label: "Open resume", keywords: "cv download", run: () => window.open(person.resume, "_blank", "noopener") },
      {
        id: "theme",
        group: "Actions",
        label: theme === "dark" ? "Switch to light theme" : "Switch to dark theme",
        keywords: "dark light mode",
        run: toggleTheme,
      },
      { id: "github", group: "Links", label: "GitHub", hint: "Opens in a new tab", run: () => window.open(person.github, "_blank", "noopener") },
      { id: "linkedin", group: "Links", label: "LinkedIn", hint: "Opens in a new tab", run: () => window.open(person.linkedin, "_blank", "noopener") },
    ],
    [theme, toggleTheme, copyEmail]
  );

  const shortcut = mac ? "⌘K" : "Ctrl K";

  return (
    <div className="page">
      <a className="skip" href="#main">
        Skip to content
      </a>

      <header className="bar">
        <a className="bar-brand" href="#top" aria-label="Pratyush Purohit, back to top">
          <span className="brand-mark" aria-hidden="true">
            P5
          </span>
          <span className="brand-name">Pratyush Purohit</span>
        </a>
        <nav className="bar-nav" aria-label="Sections">
          <a href="#changelog">Changelog</a>
          <a href="#modules">Modules</a>
          <a href="#notes">Release notes</a>
        </nav>
        <div className="bar-tools">
          <button
            type="button"
            className="tool tool-search"
            onClick={() => setMenuOpen(true)}
            aria-haspopup="dialog"
            aria-keyshortcuts="Meta+K Control+K"
          >
            <span className="tool-label">Search</span>
            <kbd aria-hidden="true">{shortcut}</kbd>
          </button>
          <button
            type="button"
            className="tool tool-theme"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
          >
            <span className="theme-icon" aria-hidden="true" />
          </button>
          <a className="btn btn-primary btn-small" href="#get-started">
            Get in touch
          </a>
        </div>
      </header>

      <main id="main">
        <section className="hero" id="top" aria-labelledby="hero-title">
          <div className="hero-copy">
            <a className="announce" href="#notes">
              <span className="announce-tag">New</span>
              <span>The agent that cut our debugging time by 70 to 75%</span>
            </a>
            <h1 id="hero-title" className="hero-title">
              Pratyush Purohit 5
            </h1>
            <p className="hero-pitch">Ships the product. Builds the agents that debug it.</p>
            <p className="hero-intro" id="intro">
              Five years of React, TypeScript, Java and Spring Boot. At Mastercard in Pune, I build a global payments
              reporting platform with 18,000+ users, plus the MCP servers and LLM agents that help the team debug it.
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#get-started">
                Get in touch
              </a>
              <a className="btn btn-ghost" href="#changelog">
                Read the changelog
              </a>
            </div>
            <p className="hero-status">
              <span className="dot" aria-hidden="true" />
              {person.availability}
            </p>
          </div>
          <ReleaseStack releases={releases} />
        </section>

        <section className="numbers" id="numbers" aria-labelledby="numbers-title">
          <h2 id="numbers-title" className="sr-only">
            By the numbers
          </h2>
          <ul className="stats">
            {stats.map((stat) => (
              <li key={stat.label}>
                <a className="stat" href={`#${stat.cite}`}>
                  <span className="stat-value">{stat.value}</span>
                  <span className="stat-label">{stat.label}</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="numbers-note">Click any number to see where it comes from.</p>
        </section>

        <Section id="whats-new" title="What's in 5" intro="Six things that ship in every release.">
          <ul className="bento">
            {features.map((f) => (
              <li key={f.id} className={`tile${f.size ? ` tile-${f.size}` : ""}`}>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section
          id="modules"
          title="Modules"
          intro="Four run inside Mastercard, so their code stays private. Two are open source, so have a look."
        >
          <ul className="modules">
            {projects.map((p) => (
              <li key={p.id} id={p.id} className={`module module-${p.kind}`}>
                <div className="module-head">
                  <h3>{p.title}</h3>
                  <span className="module-kind">{p.kind === "internal" ? "Internal" : "Open source"}</span>
                </div>
                <p>{p.text}</p>
                <ul className="chips" aria-label="Built with">
                  {p.stack.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
                {p.link && (
                  <a className="module-link" href={p.link} target="_blank" rel="noreferrer">
                    View code on GitHub
                  </a>
                )}
                {p.writeup && (
                  <a className="module-link" href="#notes">
                    Read how it works
                  </a>
                )}
              </li>
            ))}
          </ul>
        </Section>

        <Section id="changelog" title="Changelog" intro="Three companies, written up like release notes.">
          <ol className="releases">
            {experience.map((job) => (
              <li key={job.id} className="release" id={`changelog-${job.id}`}>
                <div className="release-meta">
                  <span className={`tag tag-${TAGS[job.id].toLowerCase()}`}>{TAGS[job.id]}</span>
                  <p className="release-date">{job.dates}</p>
                </div>
                <div className="release-body">
                  <h3>{job.company}</h3>
                  <p className="release-role">
                    {job.role}, {job.location}
                  </p>
                  {changes[job.id].map((group) => (
                    <div className="change" key={group.kind}>
                      <h4 className={`change-kind kind-${group.kind}`}>{KIND_LABEL[group.kind]}</h4>
                      <ul>
                        {group.ids.map((id) => (
                          <li key={id} id={id}>
                            {bulletText(job, id)}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                  <ul className="chips" aria-label="Built with">
                    {job.stack.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="specs" title="Tech specs" intro="What I build with, and where I learned it.">
          <dl className="specs">
            {skills.map((s) => (
              <div className="spec" key={s.group}>
                <dt>{s.group}</dt>
                <dd>{s.items.join(", ")}</dd>
              </div>
            ))}
            <div className="spec">
              <dt>Education</dt>
              <dd>
                {education.degree}, {education.school}, {education.dates}. {education.grade}.
              </dd>
            </div>
            <div className="spec">
              <dt>Location</dt>
              <dd>{person.location}</dd>
            </div>
          </dl>
        </Section>

        <Section id="notes" title="Release notes" intro="A closer look at the build behind the 70 to 75%.">
          <Notes />
        </Section>

        <section className="start" id="get-started" aria-labelledby="start-title">
          <h2 id="start-title">Get started with Pratyush 5</h2>
          <p className="start-intro">
            Hiring for a senior full-stack or AI engineering role? Email gets the fastest reply.
          </p>
          <div className="start-primary">
            <a className="start-email" href={`mailto:${person.email}`}>
              {person.email}
            </a>
            <button type="button" className="btn btn-on-dark" onClick={copyEmail}>
              Copy email
            </button>
            <span className="copied" role="status" aria-live="polite">
              {copied}
            </span>
          </div>
          <ul className="start-links">
            <li>
              <a href={person.phoneHref}>{person.phone}</a>
            </li>
            <li>
              <a href={person.resume} target="_blank" rel="noreferrer">
                Resume (PDF)
              </a>
            </li>
            <li>
              <a href={person.linkedin} target="_blank" rel="noreferrer">
                <FaLinkedin aria-hidden="true" /> LinkedIn
              </a>
            </li>
            <li>
              <a href={person.github} target="_blank" rel="noreferrer">
                <FaGithub aria-hidden="true" /> GitHub
              </a>
            </li>
            <li>
              <a href={person.x} target="_blank" rel="noreferrer">
                <FaXTwitter aria-hidden="true" /> X
              </a>
            </li>
          </ul>
          <p className="start-aside">
            Off the clock, I co-founded{" "}
            <a href={person.oddball} target="_blank" rel="noreferrer">
              The Oddball
            </a>
            , an Instagram page of research-driven infographics on current issues. I also play competitive
            badminton, read and follow the markets.
          </p>
        </section>
      </main>

      <footer className="foot">
        <p>Pratyush Purohit 5. Designed and built in Pune.</p>
        <p>
          Press <kbd>{shortcut}</kbd> to jump anywhere.
        </p>
      </footer>

      <CommandMenu open={menuOpen} onClose={() => setMenuOpen(false)} actions={actions} />
    </div>
  );
};

export default Launch;
