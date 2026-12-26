import React from "react";
import CaseStudy from "../components/CaseStudy";
import ProjectCard from "../components/ProjectCard";
import Section from "../components/Section";
import { projects } from "../data";
import usePageMeta from "../usePageMeta";

const internal = projects.filter((project) => project.kind === "internal");
const openSource = projects.filter((project) => project.kind !== "internal");

const Projects = () => {
  usePageMeta({
    title: "Projects | Pratyush Purohit",
    description:
      "Projects by Pratyush Purohit: a deployment-intelligence portal, a code-context MCP server and an LLM root-cause agent, with a case study.",
  });

  return (
    <>
      <header className="page-head">
        <h1>Projects</h1>
        <p>Developer tools and AI agents I built at Mastercard, two open-source apps, and a case study.</p>
      </header>

      <Section id="internal" title="At Mastercard" intro="These are internal tools, so their code is not public.">
        <ul className="modules">
          {internal.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </ul>
      </Section>

      <Section id="open-source" title="On GitHub">
        <ul className="modules">
          {openSource.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </ul>
      </Section>

      <Section id="case-study" title="Case study">
        <CaseStudy />
      </Section>
    </>
  );
};

export default Projects;
