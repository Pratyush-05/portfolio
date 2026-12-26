import React from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { useOutletContext } from "react-router-dom";
import { person } from "../data";
import usePageMeta from "../usePageMeta";

const Contact = () => {
  const { copyEmail } = useOutletContext();

  usePageMeta({
    title: "Contact | Pratyush Purohit",
    description: "Email, phone, resume and profiles for Pratyush Purohit. Open to senior full-stack and AI engineering roles.",
  });

  return (
    <section className="start" aria-labelledby="start-title">
      <h1 id="start-title">Contact</h1>
      <p className="start-intro">
        I'm open to senior full-stack and AI engineering roles. Email is the fastest way to reach me, and my resume has
        the full details.
      </p>
      <div className="start-primary">
        <a className="start-email" href={`mailto:${person.email}`}>
          {person.email}
        </a>
        <button type="button" className="btn btn-on-dark" onClick={copyEmail}>
          Copy email
        </button>
      </div>
      <ul className="start-links">
        <li>
          <a href={person.phoneHref}>{person.phone}</a>
        </li>
        <li>
          <a href={person.resume} target="_blank" rel="noreferrer">
            Resume (PDF)
          </a>
        </li>
        <li>
          <a href={person.linkedin} target="_blank" rel="noreferrer">
            <FaLinkedin aria-hidden="true" /> LinkedIn
          </a>
        </li>
        <li>
          <a href={person.github} target="_blank" rel="noreferrer">
            <FaGithub aria-hidden="true" /> GitHub
          </a>
        </li>
        <li>
          <a href={person.x} target="_blank" rel="noreferrer">
            <FaXTwitter aria-hidden="true" /> X
          </a>
        </li>
      </ul>
    </section>
  );
};

export default Contact;
