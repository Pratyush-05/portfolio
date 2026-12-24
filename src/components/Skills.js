import React from 'react';
import './Skills.css';

const skillGroups = [
  { title: 'AI Engineering', items: ['Claude Code', 'GitHub Copilot', 'Model Context Protocol (MCP)', 'FastMCP', 'LLM Agents', 'Context Engineering'] },
  { title: 'Languages', items: ['Java', 'TypeScript', 'JavaScript', 'Python', 'SQL', 'HTML', 'CSS'] },
  { title: 'Front-End', items: ['React', 'Angular', 'Micro-Frontends (Module Federation)', 'Angular Material', 'Vite'] },
  { title: 'Back-End', items: ['Spring Boot', 'Node.js', 'Microservices', 'REST APIs', 'WebSockets'] },
  { title: 'Databases', items: ['Oracle', 'MongoDB', 'Flyway'] },
  { title: 'DevOps & Monitoring', items: ['Jenkins', 'Kubernetes', 'Artifactory', 'Bitbucket', 'Splunk', 'Vercel'] },
  { title: 'Testing & Security', items: ['JUnit', 'Mockito', 'Vitest', 'Playwright', 'Checkmarx One', 'SonarQube'] },
];

const Skills = () => (
  <div className="skills-container">
    {skillGroups.map((group) => (
      <div key={group.title} className="skill-group">
        <h3 className="skill-group-title">{group.title}</h3>
        <div className="tech-stacks">
          {group.items.map((item) => (
            <span key={item} className="tech-stack">{item}</span>
          ))}
        </div>
      </div>
    ))}
  </div>
);

export default Skills;
