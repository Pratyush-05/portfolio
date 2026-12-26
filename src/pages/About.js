import React from "react";
import Section from "../components/Section";
import { changes, education, experience, person, skills } from "../data";
import usePageMeta from "../usePageMeta";

const TAGS = {
  mastercard: { label: "Current role", current: true },
  accenture: { label: "Previous role" },
  auxentios: { label: "Internship" },
};

const bulletText = (job, id) => job.bullets.find((b) => b.id === id).text;

const About = () => {
  usePageMeta({
    title: "About | Pratyush Purohit",
    description:
      "Experience, skills and education of Pratyush Purohit, Software Engineer II at Mastercard in Pune, previously at Accenture.",
  });

  return (
    <>
      <header className="page-head">
        <h1>About</h1>
        <p id="intro">{person.intro}</p>
      </header>

      <Section id="experience" title="Experience" intro="5+ years across product engineering, enterprise web apps and AI tooling.">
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

      <Section id="skills" title="Skills and education">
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

      <Section id="outside-work" title="Outside work">
        <p className="prose">
          I co-founded{" "}
          <a href={person.oddball} target="_blank" rel="noreferrer">
            The Oddball
          </a>
          , an Instagram page of research-driven infographics on current issues. I also play competitive badminton,
          read and follow the markets.
        </p>
      </Section>
    </>
  );
};

export default About;
