import { act, fireEvent, render, screen, within } from "@testing-library/react";
import App from "../App";
import { mailto } from "../sections/Contact";

afterEach(() => vi.useRealTimers());

it("starts and stops the machine", () => {
  vi.useFakeTimers();
  const { container } = render(<App />);
  fireEvent.click(screen.getByRole("button", { name: "Start the machine" }));
  act(() => { vi.advanceTimersByTime(1500); });
  expect(container.querySelector(".workshop")).toHaveClass("lit");
  fireEvent.click(screen.getByRole("button", { name: "Stop the machine" }));
  expect(container.querySelector(".workshop")).not.toHaveClass("lit");
});

it("moves between demos with the arrow keys", () => {
  render(<App />);
  fireEvent.keyDown(screen.getByRole("tab", { name: "MCP" }), { key: "ArrowLeft" });
  expect(screen.getByRole("tab", { name: "Evals" })).toHaveAttribute("aria-selected", "true");
  expect(screen.getByLabelText(/Pass mark/)).toBeInTheDocument();
});

it("steps through MCP and stops at the end", () => {
  render(<App />);
  const panel = within(screen.getByRole("tabpanel"));
  for (let i = 0; i < 8; i++) fireEvent.click(panel.getByRole("button", { name: "Next" }));
  expect(panel.getByText("Step 9 of 9")).toBeInTheDocument();
  expect(panel.getByRole("button", { name: "Next" })).toBeDisabled();
});

it("shows a bad tool call being stopped", () => {
  render(<App />);
  fireEvent.click(screen.getByRole("tab", { name: "Tool calling" }));
  fireEvent.click(screen.getByRole("button", { name: "Sets its own price" }));
  expect(screen.getByText("price is not allowed")).toBeInTheDocument();
});

it("encodes the message in the email link", () => {
  expect(mailto("A & B", "Hi?\nYes")).toContain("subject=Message%20from%20A%20%26%20B&body=Hi%3F%0AYes");
});

it("keeps animations running after the hero re-renders", () => {
  let report: (entries: { isIntersecting: boolean }[]) => void = () => {};
  const Original = window.IntersectionObserver;
  window.IntersectionObserver = class { constructor(cb: typeof report) { report = cb; } observe(el: Element) { if (el.id === "top") report([{ isIntersecting: true }]); } disconnect() {} } as unknown as typeof IntersectionObserver;
  vi.useFakeTimers();
  const { container } = render(<App />);
  fireEvent.click(screen.getByRole("button", { name: "Start the machine" }));
  act(() => { vi.advanceTimersByTime(1500); });
  expect(container.querySelector("#top")).toHaveAttribute("data-live");
  window.IntersectionObserver = Original;
});
