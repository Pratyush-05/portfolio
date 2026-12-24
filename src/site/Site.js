import React from "react";
import { FaLinkedinIn, FaGithub } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import Trace from "./Trace";
import Writing from "./Writing";
import { person, experience, projects, skills, education } from "./data";
import "./Site.css";

const nav = [
  ["work", "Work"],
  ["projects", "Projects"],
  ["writing", "Writing"],
  ["contact", "Contact"],
];

const Section = ({ id, title, children }) => (
  <section className="section" id={id} aria-labelledby={`${id}-title`}>
    <h2 className="section-title" id={`${id}-title`}>
      {title}
    </h2>
    <div className="section-body">{children}</div>
  </section>
);

const Stack = ({ items }) => (
  <ul className="stack" aria-label="Tools">
    {items.map((item) => (
      <li key={item}>{item}</li>
    ))}
  </ul>
);

const Site = () => (
  <>
    <a className="skip" href="#main">
      Skip to content
    </a>

    <header className="bar">
      <a className="bar-name" href="#top">
        {person.name}
      </a>
      <nav className="bar-nav" aria-label="Sections">
        {nav.map(([id, label]) => (
          <a key={id} href={`#${id}`}>
            {label}
          </a>
        ))}
      </nav>
      <a className="btn btn-small" href={person.resume} target="_blank" rel="noopener noreferrer">
        Resume
      </a>
    </header>

    <main id="main">
      <div className="hero" id="top">
        <div className="hero-copy">
          <h1 className="hero-title">
            Pratyush Purohit builds full-stack products, and the AI agents that help debug them.
          </h1>
          <p className="hero-intro" id="intro">
            Full-stack engineer at Mastercard in Pune, with 5+ years in React, TypeScript, Java and
            Spring Boot. I work on a global payments reporting platform with 18,000+ users, and on the
            MCP servers, LLM agents and context pipelines that help the team debug it.
          </p>
          <p className="hero-status">
            <span className="dot" aria-hidden="true" />
            {person.availability}
          </p>
          <div className="hero-actions">
            <a className="btn" href={person.resume} target="_blank" rel="noopener noreferrer">
              Download resume
            </a>
            <a className="btn btn-quiet" href={`mailto:${person.email}`}>
              Email me
            </a>
          </div>
        </div>
        <div className="hero-panel">
          <Trace />
        </div>
      </div>

      <Section id="work" title="Work">
        <ol className="jobs">
          {experience.map((job) => (
            <li className="job" id={job.id} key={job.id}>
              <p className="job-dates">{job.dates}</p>
              <div className="job-body">
                <h3 className="job-company">{job.company}</h3>
                <p className="job-role">
                  {job.role}, {job.location}
                </p>
                <ul className="job-points">
                  {job.bullets.map((b) => (
                    <li id={b.id} key={b.id}>
                      {b.text}
                    </li>
                  ))}
                </ul>
                <Stack items={job.stack} />
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="projects" title="Projects">
        <p className="lede">
          The first four are internal to Mastercard, so their code isn't public. The piece under
          Writing explains how the root-cause agent works.
        </p>
        <ul className="projects">
          {projects.map((p) => (
            <li className={`project project-${p.kind}`} id={p.id} key={p.id}>
              <div className="project-head">
                <h3 className="project-title">{p.title}</h3>
                <span className="tag">{p.kind === "internal" ? "Internal at Mastercard" : "Side project"}</span>
              </div>
              <p className="project-text">{p.text}</p>
              <Stack items={p.stack} />
              {p.link && (
                <a className="project-link" href={p.link} target="_blank" rel="noopener noreferrer">
                  View the code on GitHub
                </a>
              )}
              {p.writeup && (
                <a className="project-link" href="#writing">
                  Read how it works
                </a>
              )}
            </li>
          ))}
        </ul>
      </Section>

      <Section id="writing" title="Writing">
        <Writing />
      </Section>

      <Section id="skills" title="Skills">
        <dl className="skills">
          {skills.map((s) => (
            <div className="skill-row" key={s.group}>
              <dt>{s.group}</dt>
              <dd>{s.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="education" title="Education">
        <p className="edu">
          {education.degree}, {education.school}, {education.dates}. {education.grade}.
        </p>
      </Section>

      <section className="contact" id="contact" aria-labelledby="contact-title">
        <h2 className="contact-title" id="contact-title">
          Hiring for a senior full-stack or AI engineering role? I'd like to hear about it.
        </h2>
        <a className="contact-email" href={`mailto:${person.email}`}>
          {person.email}
        </a>
        <ul className="contact-links">
          <li>
            <a href={person.phoneHref}>{person.phone}</a>
          </li>
          <li>
            <a href={person.resume} target="_blank" rel="noopener noreferrer">
              Resume (PDF)
            </a>
          </li>
          <li>
            <a href={person.linkedin} target="_blank" rel="noopener noreferrer">
              <FaLinkedinIn aria-hidden="true" /> LinkedIn
            </a>
          </li>
          <li>
            <a href={person.github} target="_blank" rel="noopener noreferrer">
              <FaGithub aria-hidden="true" /> GitHub
            </a>
          </li>
          <li>
            <a href={person.x} target="_blank" rel="noopener noreferrer">
              <FaXTwitter aria-hidden="true" /> X
            </a>
          </li>
        </ul>
        <p className="contact-aside">
          Outside work, I co-founded{" "}
          <a href={person.oddball} target="_blank" rel="noopener noreferrer">
            The Oddball
          </a>
          , an Instagram page of research-driven infographics on current issues. I also read, play
          competitive badminton and follow the markets.
        </p>
      </section>
    </main>
  </>
);

export default Site;
