import React from "react";
import { person } from "../data";

const Footer = ({ shortcut }) => (
  <footer className="foot">
    <p>
      {person.name}, {person.location}. Designed and built with React.
    </p>
    <ul className="foot-links">
      <li>
        <a href={`mailto:${person.email}`}>Email</a>
      </li>
      <li>
        <a href={person.linkedin} target="_blank" rel="noreferrer">
          LinkedIn
        </a>
      </li>
      <li>
        <a href={person.github} target="_blank" rel="noreferrer">
          GitHub
        </a>
      </li>
      <li>
        <a href={person.resume} target="_blank" rel="noreferrer">
          Resume
        </a>
      </li>
    </ul>
    <p className="foot-hint">
      Press <kbd>{shortcut}</kbd> to search this site.
    </p>
  </footer>
);

export default Footer;
