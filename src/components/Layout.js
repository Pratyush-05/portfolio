import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Outlet, useLocation, useNavigate, useNavigationType } from "react-router-dom";
import { person } from "../data";
import { goTo, useTheme } from "../theme";
import CommandMenu from "./CommandMenu";
import Footer from "./Footer";
import Navbar from "./Navbar";

const isMac = () =>
  typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent || "");

const openTab = (url) => window.open(url, "_blank", "noopener");

// The router changes pages without a reload, so scroll and focus have to be moved by hand:
// to the linked line when there is a hash, otherwise to the top of the new page.
const useScrollAndFocus = (main) => {
  const { pathname, hash, key } = useLocation();
  const type = useNavigationType();
  const lastPath = useRef(null);

  useEffect(() => {
    const samePage = lastPath.current === pathname;
    lastPath.current = pathname;
    if (hash) {
      goTo(decodeURIComponent(hash.slice(1)), samePage);
    } else if (type !== "POP") {
      window.scrollTo({ top: 0, behavior: samePage ? "smooth" : "instant" });
      if (!samePage && main.current) main.current.focus({ preventScroll: true });
    }
  }, [pathname, hash, key, type, main]);
};

const Layout = () => {
  const [theme, toggleTheme] = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [shortcut] = useState(() => (isMac() ? "⌘K" : "Ctrl K"));
  const main = useRef(null);
  const timer = useRef(null);
  const navigate = useNavigate();

  useScrollAndFocus(main);

  useEffect(() => {
    const onKey = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setMenuOpen((open) => !open);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copyEmail = useCallback(() => {
    const show = (text, ms) => {
      window.clearTimeout(timer.current);
      setMessage(text);
      timer.current = window.setTimeout(() => setMessage(""), ms);
    };
    const failed = () => show(`Copy failed. The address is ${person.email}`, 8000);
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(person.email).then(() => show("Email copied", 2400), failed);
    } else {
      failed();
    }
  }, []);

  const openMenu = useCallback(() => setMenuOpen(true), []);
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  const actions = useMemo(
    () => [
      { id: "go-home", group: "Pages", label: "Home", keywords: "start results strengths", run: () => navigate("/") },
      { id: "go-about", group: "Pages", label: "About", keywords: "bio background", run: () => navigate("/about") },
      { id: "go-projects", group: "Pages", label: "Projects", keywords: "work code", run: () => navigate("/projects") },
      { id: "go-contact", group: "Pages", label: "Contact", keywords: "hire email phone", run: () => navigate("/contact") },
      { id: "go-experience", group: "Jump to", label: "Experience", keywords: "work jobs roles mastercard accenture", run: () => navigate("/about#experience") },
      { id: "go-skills", group: "Jump to", label: "Skills and education", keywords: "stack degree", run: () => navigate("/about#skills") },
      { id: "go-case-study", group: "Jump to", label: "Case study: LLM root-cause agent", keywords: "article writing", run: () => navigate("/projects#case-study") },
      { id: "copy-email", group: "Actions", label: "Copy email address", keywords: "contact mail", run: copyEmail },
      { id: "resume", group: "Actions", label: "Download resume (PDF)", keywords: "cv download", run: () => openTab(person.resume) },
      {
        id: "theme",
        group: "Actions",
        label: theme === "dark" ? "Switch to light theme" : "Switch to dark theme",
        keywords: "dark light mode",
        run: toggleTheme,
      },
      { id: "github", group: "Links", label: "GitHub", hint: "Opens in a new tab", run: () => openTab(person.github) },
      { id: "linkedin", group: "Links", label: "LinkedIn", hint: "Opens in a new tab", run: () => openTab(person.linkedin) },
    ],
    [theme, toggleTheme, copyEmail, navigate]
  );

  return (
    <div className="page">
      <a
        className="skip"
        href="#main"
        onClick={(event) => {
          event.preventDefault();
          main.current.focus();
        }}
      >
        Skip to content
      </a>
      <Navbar theme={theme} onToggleTheme={toggleTheme} onSearch={openMenu} shortcut={shortcut} />
      <main id="main" ref={main} tabIndex={-1}>
        <Outlet context={{ copyEmail, openMenu }} />
      </main>
      <Footer shortcut={shortcut} />
      <p className={`toast${message ? " is-shown" : ""}`} role="status" aria-live="polite">
        {message}
      </p>
      <CommandMenu open={menuOpen} onClose={closeMenu} actions={actions} />
    </div>
  );
};

export default Layout;
