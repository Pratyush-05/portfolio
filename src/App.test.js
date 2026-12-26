import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import App from "./App";
import { projects, stats } from "./data";

const open = (path) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>
  );

const h1 = () => screen.getByRole("heading", { level: 1 });
const nav = () => within(screen.getByRole("navigation", { name: "Main" }));

test.each([
  ["/", "Pratyush Purohit", "Home"],
  ["/about", "About", "About"],
  ["/projects", "Projects", "Projects"],
  ["/contact", "Contact", "Contact"],
])("%s shows its page and marks it in the navbar", (path, heading, link) => {
  open(path);
  expect(h1()).toHaveTextContent(heading);
  expect(nav().getByRole("link", { current: "page" })).toHaveTextContent(link);
  expect(screen.getByRole("contentinfo")).toBeInTheDocument();
});

test("an unknown address shows the not-found page and is kept out of search engines", () => {
  open("/nope/deeper");
  expect(h1()).toHaveTextContent("Page not found");
  expect(screen.getByText("/nope/deeper")).toBeInTheDocument();
  expect(document.querySelector('meta[name="robots"]')).toHaveAttribute("content", "noindex");
  expect(document.querySelector('link[rel="canonical"]')).toBeNull();

  fireEvent.click(screen.getByRole("link", { name: "Go to home" }));
  expect(h1()).toHaveTextContent("Pratyush Purohit");
  expect(document.querySelector('meta[name="robots"]')).toBeNull();
});

test("navbar links change the page, title, canonical link and focus", () => {
  open("/");
  fireEvent.click(nav().getByRole("link", { name: "About" }));
  expect(h1()).toHaveTextContent("About");
  expect(document.title).toBe("About | Pratyush Purohit");
  expect(document.querySelector('link[rel="canonical"]')).toHaveAttribute("href", "https://pratyush-purohit.vercel.app/about");
  expect(screen.getByRole("main")).toHaveFocus();
});

test("every key result links to a line on the About page", () => {
  open("/about");
  stats.forEach((stat) => expect(document.getElementById(stat.cite)).not.toBeNull());
});

test("the projects page lists every project", () => {
  open("/projects");
  projects.forEach((p) => expect(screen.getByRole("heading", { name: p.title })).toBeInTheDocument());
});

test.each([
  ["/#modules", "Projects", null],
  ["/#changelog", "About", "experience"],
  ["/#specs", "About", "skills"],
  ["/#notes", "Projects", "case-study"],
  ["/#get-started", "Contact", null],
])("old one-page link %s lands on the page that has it now", async (path, heading, target) => {
  open(path);
  await waitFor(() => expect(h1()).toHaveTextContent(heading));
  if (target) expect(document.getElementById(target)).toHaveFocus();
});
