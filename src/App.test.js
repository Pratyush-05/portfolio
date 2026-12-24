import { render, screen } from "@testing-library/react";
import App from "./App";

test("shows the name, current role and experience", () => {
  render(<App />);
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Pratyush Purohit");
  expect(screen.getByRole("tab", { name: "Mastercard" })).toHaveAttribute("aria-selected", "true");
  expect(screen.getByRole("heading", { name: "Experience" })).toBeInTheDocument();
});
