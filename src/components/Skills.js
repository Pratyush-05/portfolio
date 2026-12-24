import React from 'react';
import './Skills.css';

const skillGroups = [
  { title: 'AI Engineering', items: ['Claude Code', 'Model Context Protocol (MCP)', 'LLM Agents', 'Context Engineering', 'GitHub Copilot'] },
  { title: 'Languages', items: ['Java', 'TypeScript', 'JavaScript', 'Python', 'SQL'] },
  { title: 'Front-End', items: ['React', 'Angular', 'Micro-Frontends (Module Federation)'] },
  { title: 'Back-End', items: ['Spring Boot', 'Node.js', 'Microservices', 'REST APIs'] },
  { title: 'Data', items: ['Oracle', 'MongoDB'] },
  { title: 'DevOps & Quality', items: ['Jenkins', 'Kubernetes', 'Splunk', 'JUnit', 'Playwright', 'SonarQube'] },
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
