import React from "react";
import expenseTrackerImage from "../assets/expense-tracker.jpg";
import speedTypingTestImage from "../assets/speed-typing-test.jpg";

import ProjectCard from "./ProjectCard";

const Projects = () => {
  // TODO: add your strongest recent project (e.g. an AI or hackathon build) at the top
  const projects = [
    {
      title: "Real-Time Collaborative Drawing App",
      description:
        "A shared canvas where multiple users draw together in real time, with an Express API for sessions, drawing history and auth, WebSockets for live updates and MongoDB for storage.",
      techStacks: ["Angular", "Node.js", "Express", "MongoDB", "WebSockets"],
      // TODO: add projectLink (repo or live demo)
    },
    {
      title: "Expense Tracker",
      description:
        "A responsive app to track expenses and manage a personal budget.",
      techStacks: ["React", "JavaScript", "Material UI"],
      projectLink: "https://github.com/Pratyush-05/apna-ynab",
    },
    {
      title: "Speed Typing Test",
      description:
        "Measures typing speed and accuracy, built with React Hooks, event binding and input validation.",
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
