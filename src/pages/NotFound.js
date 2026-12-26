import React from "react";
import { Link, useLocation, useOutletContext } from "react-router-dom";
import usePageMeta from "../usePageMeta";

const NotFound = () => {
  const { pathname } = useLocation();
  const { openMenu } = useOutletContext();

  usePageMeta({
    title: "Page not found | Pratyush Purohit",
    description: "There is no page at this address.",
    noindex: true,
  });

  return (
    <section className="page-head missing" aria-labelledby="missing-title">
      <h1 id="missing-title">Page not found</h1>
      <p>
        There is no page at <code>{pathname}</code>. Check the address, or pick up from one of these.
      </p>
      <div className="hero-actions">
        <Link className="btn btn-primary" to="/">
          Go to home
        </Link>
        <Link className="btn btn-ghost" to="/projects">
          See projects
        </Link>
        <button type="button" className="btn btn-ghost" onClick={openMenu}>
          Search the site
        </button>
      </div>
    </section>
  );
};

export default NotFound;
