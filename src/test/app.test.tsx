import { act, fireEvent, render, screen, within } from "@testing-library/react";
import App from "../App";
import { runs } from "../data";
import { mailto } from "../sections/Contact";
import { HelloScene } from "../three/scenes";

afterEach(() => vi.useRealTimers());

it("turns a problem into the project that solved it", () => {
  vi.useFakeTimers();
  const { container } = render(<App />);
  const desk = within(container.querySelector<HTMLElement>(".desk")!);
  fireEvent.click(desk.getByRole("button", { name: "My shop takes orders by voice" }));
  act(() => { vi.advanceTimersByTime(1500); });
  expect(container.querySelector("#top")).toHaveClass("is-on");
  expect(desk.getByText("Working on it…")).toBeInTheDocument();
  act(() => { vi.advanceTimersByTime(6500); });
  expect(desk.getByRole("heading", { name: "Order taken, bill ₹154" })).toBeInTheDocument();
  expect(desk.getByRole("link", { name: "See Mohalla Agent" })).toHaveAttribute("href", "#mohalla-agent");
  fireEvent.click(screen.getByRole("button", { name: "Stop the machine" }));
  expect(container.querySelector("#top")).not.toHaveClass("is-on");
  expect(desk.queryByRole("link")).toBeNull();
});

it("has a section on the page for every machine result", () => {
  const { container } = render(<App />);
  runs.forEach((r) => expect(container.querySelector(r.href)).not.toBeNull());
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

it.each([
  ["AI agents disagree on a risk case", "More evidence against the risk than for it", "See ORACLE X"],
  ["Did I pronounce that right?", "94%: 33 of 35 sounds were right", "See SanskritAI"],
  ["Our tools don't talk to each other", "Two deploys today, both healthy", "Try the MCP demo"],
])("shows a demo result for: %s", (problem, heading, link) => {
  vi.useFakeTimers();
  const { container } = render(<App />);
  const desk = within(container.querySelector<HTMLElement>(".desk")!);
  fireEvent.click(desk.getByRole("button", { name: problem }));
  act(() => { vi.advanceTimersByTime(8000); });
  expect(desk.getByRole("heading", { name: heading })).toBeInTheDocument();
  expect(desk.getByRole("link", { name: link })).toBeInTheDocument();
});
