import React from "react";
import expenseTrackerImage from "../assets/expense-tracker.jpg";
import speedTypingTestImage from "../assets/speed-typing-test.jpg";

import ProjectCard from "./ProjectCard";

const Projects = () => {
  const projects = [
    {
      title: "Deployment-intelligence portal",
      description:
        "Built solo at Mastercard: proves the exact commit running for 24 services in 4 environments by chaining Jenkins, Artifactory and Bitbucket evidence, with Splunk health checks, Teams alerts and automated release readiness.",
      techStacks: ["React 19", "Spring Boot 4", "Java 21", "Jenkins", "Splunk"],
    },
    {
      title: "Code-context MCP server",
      description:
        "A zero-dependency Node.js MCP server with hand-written JSON-RPC and 11 tools over 30+ repositories. Traces code via git blame to PRs and Jira, maps cross-service impact and serves each repo's context to AI agents.",
      techStacks: ["Node.js", "MCP", "JSON-RPC", "Git"],
    },
    {
      title: "LLM root-cause agent",
      description:
        "A Claude-based agent that investigates production incidents from a Spring Boot evidence pack using read-only Splunk, Jenkins and Bitbucket MCP tools, returning JSON-schema output with confidence labels. Runs automatically on production outages.",
      techStacks: ["Claude", "MCP", "Spring Boot", "Splunk"],
    },
    {
      title: "Human-in-the-loop AI automation",
      description:
        "An approval-gated MCP server that previews every Jira and Confluence write before it happens, and a PR review bot on headless Claude Code that posts only after approval in Teams.",
      techStacks: ["Python", "FastMCP", "Claude Code"],
    },
    {
      title: "Expense Tracker",
      description:
        "Side project: a responsive app to track expenses and manage a personal budget.",
      techStacks: ["React", "JavaScript", "Material UI"],
      projectLink: "https://github.com/Pratyush-05/apna-ynab",
    },
    {
      title: "Speed Typing Test",
      description:
        "Side project: measures typing speed and accuracy, built with React Hooks and input validation.",
      techStacks: ["React", "JavaScript", "Bootstrap"],
      projectLink: "https://github.com/Pratyush-05/speedtypingapp",
    },
  ];

  return (
    <div>
      {projects.map((project, index) => (
        <ProjectCard
          key={index}
          title={project.title}
          description={project.description}
          techStacks={project.techStacks}
          projectLink={project.projectLink}
        />
      ))}
    </div>
  );
};

export default Projects;
