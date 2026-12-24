import { render, screen } from "@testing-library/react";
import App from "./App";

test("shows the launch page with its release cards", () => {
  render(<App />);
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Pratyush Purohit 5");
  expect(screen.getByRole("tab", { name: "Current" })).toHaveAttribute("aria-selected", "true");
  expect(screen.getByRole("heading", { name: "Changelog" })).toBeInTheDocument();
});
