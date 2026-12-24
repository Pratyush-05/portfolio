import React, { useCallback, useEffect, useMemo, useState } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { person, experience, projects, skills, education, releases, stats, features, changes } from "./data";
import ReleaseStack from "./ReleaseStack";
import CommandMenu from "./CommandMenu";
import Notes from "./Notes";
import { goTo, useTheme } from "./theme";
import "./launch.css";

const TAGS = {
  mastercard: { label: "Current role", current: true },
  accenture: { label: "Promoted in 2022" },
  auxentios: { label: "Internship" },
};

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
      { id: "go-numbers", group: "Jump to", label: "Key results", keywords: "numbers impact", run: () => goTo("numbers") },
      { id: "go-new", group: "Jump to", label: "What I do", keywords: "strengths", run: () => goTo("whats-new") },
      { id: "go-modules", group: "Jump to", label: "Selected projects", keywords: "projects work", run: () => goTo("modules") },
      { id: "go-changelog", group: "Jump to", label: "Experience", keywords: "work jobs roles", run: () => goTo("changelog") },
      { id: "go-specs", group: "Jump to", label: "Skills and education", keywords: "skills stack education", run: () => goTo("specs") },
      { id: "go-notes", group: "Jump to", label: "Writing", keywords: "article case study agent", run: () => goTo("notes") },
      { id: "go-contact", group: "Jump to", label: "Contact", keywords: "hire email phone", run: () => goTo("get-started") },
      { id: "copy-email", group: "Actions", label: "Copy email address", keywords: "contact mail", run: copyEmail },
      { id: "resume", group: "Actions", label: "Download resume (PDF)", keywords: "cv download", run: () => window.open(person.resume, "_blank", "noopener") },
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
            PP
          </span>
          <span className="brand-name">Pratyush Purohit</span>
        </a>
        <nav className="bar-nav" aria-label="Sections">
          <a href="#changelog">Experience</a>
          <a href="#modules">Projects</a>
          <a href="#notes">Writing</a>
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
            Contact
          </a>
        </div>
      </header>

      <main id="main">
        <section className="hero" id="top" aria-labelledby="hero-title">
          <div className="hero-copy">
            <a className="announce" href="#notes">
              <span className="announce-tag">Case study</span>
              <span>How an LLM agent cut debugging time by 70 to 75%</span>
            </a>
            <h1 id="hero-title" className="hero-title">
              Pratyush Purohit
            </h1>
            <p className="hero-pitch">Full-stack engineer: React, TypeScript, Java, Spring Boot and AI engineering.</p>
            <p className="hero-intro" id="intro">
              Software Engineer II at Mastercard with 5+ years of experience. I build features for a global payments
              reporting platform with 18,000+ users, and the LLM agents and MCP tooling that cut our complex debugging
              time by 70 to 75%.
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#get-started">
                Contact me
              </a>
              <a className="btn btn-ghost" href={person.resume} target="_blank" rel="noreferrer">
                Download resume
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
            Key results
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
          <p className="numbers-note">Each figure links to the role where it was achieved.</p>
        </section>

        <Section id="whats-new" title="What I do" intro="The areas I work across, with results from each.">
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
          title="Selected projects"
          intro="The first four are internal to Mastercard, so their code is not public. The last two are on GitHub."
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
                    Read the case study
                  </a>
                )}
              </li>
            ))}
          </ul>
        </Section>

        <Section id="changelog" title="Experience" intro="5+ years across product engineering, enterprise web apps and AI tooling.">
          <ol className="releases">
            {experience.map((job) => (
              <li key={job.id} className="release" id={`changelog-${job.id}`}>
                <div className="release-meta">
                  <span className={`tag${TAGS[job.id].current ? " tag-current" : ""}`}>{TAGS[job.id].label}</span>
                  <p className="release-date">{job.dates}</p>
                </div>
                <div className="release-body">
                  <h3>{job.company}</h3>
                  <p className="release-role">
                    {job.role}, {job.location}
                  </p>
                  <div className="change">
                    <ul>
                      {changes[job.id].map((id) => (
                        <li key={id} id={id}>
                          {bulletText(job, id)}
                        </li>
                      ))}
                    </ul>
                  </div>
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

        <Section id="specs" title="Skills and education">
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

        <Section id="notes" title="Writing" intro="A case study from my work at Mastercard.">
          <Notes />
        </Section>

        <section className="start" id="get-started" aria-labelledby="start-title">
          <h2 id="start-title">Contact</h2>
          <p className="start-intro">
            I'm open to senior full-stack and AI engineering roles. Email is the fastest way to reach me, and my resume has the full details.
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
            Outside work, I co-founded{" "}
            <a href={person.oddball} target="_blank" rel="noreferrer">
              The Oddball
            </a>
            , an Instagram page of research-driven infographics on current issues. I also play competitive
            badminton, read and follow the markets.
          </p>
        </section>
      </main>

      <footer className="foot">
        <p>Pratyush Purohit, Pune, India. Designed and built with React.</p>
        <p>
          Press <kbd>{shortcut}</kbd> to search this page.
        </p>
      </footer>

      <CommandMenu open={menuOpen} onClose={() => setMenuOpen(false)} actions={actions} />
    </div>
  );
};

export default Launch;
