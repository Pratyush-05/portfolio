import React from 'react';
import './Skills.css';
import { FaReact, FaAngular, FaJava, FaNodeJs, FaPython, FaGitAlt, FaHtml5, FaBrain } from 'react-icons/fa';
import { SiTypescript, SiSpringboot, SiMongodb, SiExpress } from 'react-icons/si';

const skills = [
  { icon: <FaReact />, name: 'React' },
  { icon: <SiTypescript />, name: 'TypeScript' },
  { icon: <FaAngular />, name: 'Angular' },
  { icon: <FaJava />, name: 'Java' },
  { icon: <SiSpringboot />, name: 'Spring Boot' },
  { icon: <FaNodeJs />, name: 'Node.js' },
  { icon: <SiExpress />, name: 'Express' },
  { icon: <SiMongodb />, name: 'MongoDB' },
  { icon: <FaBrain />, name: 'AI engineering' },
  { icon: <FaPython />, name: 'Python' },
  { icon: <FaHtml5 />, name: 'HTML & CSS' },
  { icon: <FaGitAlt />, name: 'Git' },
];

const Skills = () => (
  <div className="skills-container">
    <div className="skills-grid">
      {skills.map((skill) => (
        <div key={skill.name} className="skill-cell">
          <div className="skill-icon" aria-hidden="true">{skill.icon}</div>
          <div className="skill-name">{skill.name}</div>
        </div>
      ))}
    </div>
  </div>
);

export default Skills;
