import React from "react";
import { Link } from "react-router-dom";

const ProjectCard = ({ project }) => {
  const { id, title, kind, text, stack, link, writeup } = project;

  return (
    <li id={id} className={`module module-${kind}`}>
      <div className="module-head">
        <h3>{title}</h3>
        <span className="module-kind">{kind === "internal" ? "Internal" : "Open source"}</span>
      </div>
      <p>{text}</p>
      <ul className="chips" aria-label="Built with">
        {stack.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      {link && (
        <a className="module-link" href={link} target="_blank" rel="noreferrer" aria-label={`View ${title} code on GitHub`}>
          View code on GitHub
        </a>
      )}
      {writeup && (
        <Link className="module-link" to="/projects#case-study">
          Read the case study
        </Link>
      )}
    </li>
  );
};

export default ProjectCard;
