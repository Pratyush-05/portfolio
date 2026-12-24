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

// Scroll to a section or line and move focus there, so keyboard and screen reader users land in the same place.
export const goTo = (id) => {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: reduceMotion() ? "auto" : "smooth", block: "start" });
  if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1");
  el.focus({ preventScroll: true });
  if (window.history && window.history.replaceState) window.history.replaceState(null, "", `#${id}`);
};
