const reduceMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Scroll to the element a finding cites and mark it briefly, so the claim can be checked.
export function cite(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: reduceMotion() ? "auto" : "smooth", block: "center" });
  // Remove and re-add on the next frame, so citing the same item twice restarts the highlight.
  el.classList.remove("is-cited");
  window.requestAnimationFrame(() => el.classList.add("is-cited"));
  if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1");
  el.focus({ preventScroll: true });
  window.setTimeout(() => el.classList.remove("is-cited"), 2600);
}

export { reduceMotion };
