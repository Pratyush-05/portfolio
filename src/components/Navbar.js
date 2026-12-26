import React from "react";
import { Link, NavLink } from "react-router-dom";

const Navbar = ({ theme, onToggleTheme, onSearch, shortcut }) => (
  <header className="bar">
    <Link className="bar-brand" to="/" aria-label="Pratyush Purohit, home">
      <span className="brand-mark" aria-hidden="true">
        PP
      </span>
      <span className="brand-name">Pratyush Purohit</span>
    </Link>
    <nav className="bar-nav" aria-label="Main">
      <NavLink to="/" end className="nav-home">
        Home
      </NavLink>
      <NavLink to="/about">About</NavLink>
      <NavLink to="/projects">Projects</NavLink>
      <NavLink to="/contact">Contact</NavLink>
    </nav>
    <div className="bar-tools">
      <button
        type="button"
        className="tool tool-search"
        onClick={onSearch}
        aria-haspopup="dialog"
        aria-keyshortcuts="Meta+K Control+K"
      >
        <span>Search</span>
        <kbd aria-hidden="true">{shortcut}</kbd>
      </button>
      <button
        type="button"
        className="tool tool-theme"
        onClick={onToggleTheme}
        aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
      >
        <span className="theme-icon" aria-hidden="true" />
      </button>
    </div>
  </header>
);

export default Navbar;
