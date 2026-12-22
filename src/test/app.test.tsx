import { act, fireEvent, render, screen, within } from "@testing-library/react";
import App from "../App";
import { mailto } from "../sections/Contact";
import { HelloScene } from "../three/scenes";

afterEach(() => vi.useRealTimers());

it("starts and stops the machine", () => {
  vi.useFakeTimers();
  const { container } = render(<App />);
  fireEvent.click(screen.getByRole("button", { name: "Start the machine" }));
  act(() => { vi.advanceTimersByTime(1500); });
  expect(container.querySelector("#top")).toHaveClass("is-on");
  fireEvent.click(screen.getByRole("button", { name: "Stop the machine" }));
  expect(container.querySelector("#top")).not.toHaveClass("is-on");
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

it("keeps the page working when the browser has no WebGL", async () => {
  const Original = window.IntersectionObserver, log = vi.spyOn(console, "error").mockImplementation(() => {});
  window.IntersectionObserver = class { constructor(private cb: (e: { isIntersecting: boolean }[]) => void) {} observe() { this.cb([{ isIntersecting: true }]); } disconnect() {} } as unknown as typeof IntersectionObserver;
  render(<HelloScene motion={false} />);
  expect(await screen.findByRole("img", { name: /waving/ }, { timeout: 15000 })).toBeInTheDocument();
  window.IntersectionObserver = Original;
  log.mockRestore();
}, 20000);

it("shows the patent as published and never says learning", () => {
  const { container } = render(<App />);
  expect(screen.getByText("Patent, published")).toBeInTheDocument();
  expect(container).not.toHaveTextContent(/currently|under consideration/i);
});

it("only links to sections that exist", () => {
  const { container } = render(<App />);
  const missing = [...container.querySelectorAll('a[href^="#"]')].filter((a) => !container.querySelector(a.getAttribute("href")!));
  expect(missing).toEqual([]);
});

it("reacts when asked and says it out loud for screen readers", () => {
  render(<App />);
  fireEvent.click(screen.getByRole("button", { name: "Dance" }));
  expect(screen.getByText("My all-tests-passed dance")).toBeInTheDocument();
});

it("matches a pasted job post", () => {
  render(<App />);
  fireEvent.change(screen.getByLabelText("Job post"), { target: { value: "Python, LangGraph and Azure" } });
  const fit = document.getElementById("fit")!;
  expect(fit).toHaveTextContent("1 of 3 skills");
  expect(within(fit).getByText("Azure").closest(".fit-gap")).not.toBeNull();
});

it("opens the quick menu with Ctrl+K and searches", () => {
  HTMLDialogElement.prototype.showModal = function () { this.open = true; };
  HTMLDialogElement.prototype.close = function () { this.open = false; };
  render(<App />);
  fireEvent.keyDown(window, { key: "k", ctrlKey: true });
  fireEvent.change(screen.getByRole("combobox"), { target: { value: "oracle" } });
  expect(screen.getAllByRole("option").map((o) => o.textContent)).toEqual(["Open ORACLE X", "ORACLE X code"]);
});
