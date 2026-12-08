import { readFileSync } from "node:fs";
import path from "node:path";
import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { RecordPageDemo } from "@/playground/demos";
import { axeViolations } from "./axe";

// The page-loading rule for a record's tabs: a tab already opened reloads — its content stays on screen at
// --opacity-disabled and fades back when the data lands — and a tab not opened yet shows the boot skeleton until
// its content arrives. Only the content under the bar takes part; the name, the tabs and the bar stay live.

const details = (container: HTMLElement) => container.querySelector<HTMLElement>(".details")!;
const summary = (container: HTMLElement) => container.querySelector<HTMLElement>(".summary")!;

afterEach(() => vi.useRealTimers());

describe("RecordPage reloading", () => {
  it("dims the numbers and the details, and nothing else", () => {
    const { container } = render(<RecordPageDemo shell={false} reloading />);
    expect(details(container).classList.contains("reloading")).toBe(true);
    expect(summary(container).classList.contains("reloading")).toBe(true);
    expect(details(container).getAttribute("aria-busy")).toBe("true");
    // The name, the tabs, the notice and the bar are outside the dimmed content.
    for (const el of [
      screen.getByRole("heading", { name: "Apex Digital Services" }),
      screen.getByRole("tablist", { name: "What belongs to this account" }),
      screen.getByRole("group", { name: "Account details" }),
    ]) expect(el.closest(".reloading")).toBeNull();
    expect(screen.getByRole("status").textContent).toBe("Updating Account");
  });

  it("keeps the content on screen and live: no skeleton, no inert, no scrim", () => {
    const { container } = render(<RecordPageDemo shell={false} reloading />);
    expect(details(container).hasAttribute("inert")).toBe(false);
    expect(details(container).getAttribute("aria-hidden")).toBeNull();
    expect(screen.getByText("Apex Digital Services", { selector: "dd *, dd" })).toBeTruthy();
    expect(within(details(container)).getAllByRole("button").length).toBeGreaterThan(0);
  });

  it("uses the disabled opacity token, a motion token for the way back, and no fade with reduced motion", () => {
    const css = readFileSync(path.join(process.cwd(), "src/patterns/RecordPage/RecordPage.module.css"), "utf8");
    expect(css).toMatch(/\.reloading \{ opacity: var\(--opacity-disabled\)/);
    expect(css).toMatch(/\.summary, \.details \{ transition: opacity var\(--motion-boot-settle\)/);
    expect(css).toMatch(/prefers-reduced-motion: reduce\) \{\s*\.summary, \.details \{ transition: none; \}/);
  });

  it("has nothing for axe to report", async () => {
    render(<RecordPageDemo shell={false} reloading />);
    expect(await axeViolations()).toEqual([]);
  });
});

describe("RecordPage tabLoading", () => {
  it("draws the content as the skeleton after the line's 200ms, with the tabs and the bar still live", () => {
    vi.useFakeTimers();
    const { container } = render(<RecordPageDemo shell={false} tabLoading />);
    // Inside the first 200ms nothing is drawn as bars.
    expect(details(container).hasAttribute("inert")).toBe(false);
    act(() => { vi.advanceTimersByTime(250); });
    expect(details(container).hasAttribute("inert")).toBe(true);
    expect(screen.getByRole("status").textContent).toBe("Loading Account");
    // The real tabs stay, not their bars.
    expect(within(screen.getByRole("tablist")).getAllByRole("tab").length).toBe(6);
    expect(container.querySelector(".loadingTabs")).toBeNull();
    expect(details(container).classList.contains("reloading")).toBe(false);
  });
});

describe("the catalog record's tabs", () => {
  it("a first-visit tab shows the skeleton; coming back to a tab dims it and it recovers", () => {
    vi.useFakeTimers();
    const { container } = render(<RecordPageDemo shell={false} speed="slow" />);
    // Contacts has not been opened: its content boots.
    fireEvent.click(screen.getByRole("tab", { name: /Contacts/ }));
    act(() => { vi.advanceTimersByTime(300); });
    expect(details(container).hasAttribute("inert")).toBe(true);
    // The data lands, the skeleton has held its 400ms, and the content fades in.
    for (let i = 0; i < 4; i++) act(() => { vi.advanceTimersByTime(1000); });
    expect(details(container).hasAttribute("inert")).toBe(false);
    // Details was opened before: it reloads, dimmed, never as bars.
    fireEvent.click(screen.getByRole("tab", { name: /Details/ }));
    expect(details(container).classList.contains("reloading")).toBe(true);
    act(() => { vi.advanceTimersByTime(300); });
    expect(details(container).hasAttribute("inert")).toBe(false);
    act(() => { vi.advanceTimersByTime(2500); });
    expect(details(container).classList.contains("reloading")).toBe(false);
  });

  it("the bar's refresh reloads the tab the same way", () => {
    vi.useFakeTimers();
    const { container } = render(<RecordPageDemo shell={false} speed="fast" />);
    fireEvent.click(within(screen.getByRole("group", { name: "Account details" })).getByRole("button", { name: /refresh/i }));
    expect(details(container).classList.contains("reloading")).toBe(true);
    act(() => { vi.advanceTimersByTime(200); });
    expect(details(container).classList.contains("reloading")).toBe(false);
  });
});
