import { render, screen } from "@testing-library/react";
import App from "./App";

test("shows the name and the question panel", () => {
  render(<App />);
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Pratyush Purohit");
  expect(screen.getByRole("button", { name: "What has he shipped?" })).toBeInTheDocument();
});
