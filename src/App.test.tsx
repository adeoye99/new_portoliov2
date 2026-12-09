import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import App from "./App";

test("renders portfolio sections, experience companies, ProviPay, and theme toggle", () => {
  render(<App />);

  expect(
    screen.getByRole("heading", { name: /nice to meet you/i }),
  ).toBeInTheDocument();
  expect(
    screen.getByRole("heading", { name: /about & experience/i }),
  ).toBeInTheDocument();
  expect(screen.getAllByText(/providus bank/i).length).toBeGreaterThan(0);
  expect(screen.getAllByText(/internopay/i).length).toBeGreaterThan(0);
  expect(screen.getAllByText(/taooja/i).length).toBeGreaterThan(0);
  expect(screen.getAllByText(/provipay/i).length).toBeGreaterThan(0);
  const provipayLinks = screen
    .getAllByRole("link")
    .filter(
      (link) =>
        link.getAttribute("href") ===
        "https://ibank.providusbank.com/provipay#/",
    );
  expect(provipayLinks.length).toBeGreaterThanOrEqual(2);
  expect(
    screen.getByRole("heading", { name: /skills & technologies/i }),
  ).toBeInTheDocument();
  expect(
    screen.getByRole("heading", { name: /^projects$/i }),
  ).toBeInTheDocument();
  expect(
    screen.getByRole("heading", { name: /^contact$/i }),
  ).toBeInTheDocument();

  const toggleButton = screen.getByRole("button", {
    name: /switch to light theme/i,
  });
  fireEvent.click(toggleButton);
  expect(
    screen.getByRole("button", { name: /switch to dark theme/i }),
  ).toBeInTheDocument();
});
