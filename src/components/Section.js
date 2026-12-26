import React from "react";

const Section = ({ id, title, intro, children }) => (
  <section className="section" id={id} aria-labelledby={`${id}-title`}>
    <header className="section-head">
      <h2 id={`${id}-title`}>{title}</h2>
      {intro && <p className="section-intro">{intro}</p>}
    </header>
    {children}
  </section>
);

export default Section;
