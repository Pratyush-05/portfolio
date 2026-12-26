import { useCallback, useEffect, useState } from "react";

const COLORS = { light: "#f5f4f8", dark: "#110d16" };

const initialTheme = () => {
  const set = document.documentElement.dataset.theme;
  if (set === "light" || set === "dark") return set;
  const dark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  return dark ? "dark" : "light";
};

export const useTheme = () => {
  const [theme, setTheme] = useState(initialTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", COLORS[theme]);
  }, [theme]);

  const toggle = useCallback(() => {
    setTheme((current) => {
      const next = current === "dark" ? "light" : "dark";
      try {
        localStorage.setItem("theme", next);
      } catch (err) {
        // Storage can be blocked; the theme still changes for this visit.
      }
      return next;
    });
  }, []);

  return [theme, toggle];
};

export const reduceMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Scroll to a section or line, highlight it and move focus there, so keyboard and screen reader users land in the same place.
// The highlight is a class because :target does not follow links handled by the router.
export const goTo = (id, smooth) => {
  const el = document.getElementById(id);
  if (!el) return;
  document.querySelectorAll(".is-target").forEach((old) => old.classList.remove("is-target"));
  el.classList.add("is-target");
  el.scrollIntoView({ behavior: smooth && !reduceMotion() ? "smooth" : "instant", block: "start" });
  if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1");
  el.focus({ preventScroll: true });
};
