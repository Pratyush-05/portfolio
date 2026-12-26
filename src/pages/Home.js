import React from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import ProjectCard from "../components/ProjectCard";
import ReleaseStack from "../components/ReleaseStack";
import Section from "../components/Section";
import { features, person, projects, releases, stats } from "../data";
import usePageMeta from "../usePageMeta";

// The site used to be one page. These send links to its old sections to the page that has them now.
const MOVED = {
  "#modules": "/projects",
  "#changelog": "/about#experience",
  "#specs": "/about#skills",
  "#notes": "/projects#case-study",
  "#get-started": "/contact",
};

const featured = projects.filter((project) => project.featured);

const Home = () => {
  const { hash } = useLocation();

  usePageMeta({
    title: "Pratyush Purohit | Full-stack Engineer, React, Java and AI",
    description:
      "Pratyush Purohit, full-stack engineer at Mastercard in Pune with 5+ years in React, TypeScript, Java and Spring Boot, plus LLM agents and MCP tooling. Open to senior roles.",
  });

  if (MOVED[hash]) return <Navigate to={MOVED[hash]} replace />;

  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <Link className="announce" to="/projects#case-study">
            <span className="announce-tag">Case study</span>
            <span>How an LLM agent cut debugging time by 70 to 75%</span>
          </Link>
          <h1 id="hero-title" className="hero-title">
            Pratyush Purohit
          </h1>
          <p className="hero-pitch">Full-stack engineer: React, TypeScript, Java, Spring Boot and AI.</p>
          <p className="hero-intro">{person.intro}</p>
          <div className="hero-actions">
            <Link className="btn btn-primary" to="/contact">
              Contact me
            </Link>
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
              <Link className="stat" to={`/about#${stat.cite}`}>
                <span className="stat-value">{stat.value}</span>
                <span className="stat-label">{stat.label}</span>
              </Link>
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

      <Section id="featured" title="Featured projects" intro="Two tools I built at Mastercard.">
        <ul className="modules">
          {featured.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </ul>
        <Link className="btn btn-ghost section-more" to="/projects">
          See all projects
        </Link>
      </Section>
    </>
  );
};

export default Home;
