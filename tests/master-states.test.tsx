import { readFile } from "node:fs/promises";
import path from "node:path";
import { render } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Master, type Contract } from "@/playground/Master";

vi.mock("next/navigation", () => ({ useRouter: () => ({ push: vi.fn(), replace: vi.fn() }), usePathname: () => "/", useSearchParams: () => new URLSearchParams() }));

async function contract(file: string): Promise<Contract> {
  return JSON.parse(await readFile(path.join(process.cwd(), "contracts", file), "utf8")) as Contract;
}

// An aside nested in a section is no landmark, so the panel is found by its label rather than its role.
function panelOf(name: string) {
  const panel = document.querySelector(`aside[aria-label="${name} controls"]`);
  if (!panel) throw new Error(`no ${name} panel`);
  return panel as HTMLElement;
}

// The panel's groups, top to bottom, by the words that head each one.
function groups(name: string) {
  const panel = panelOf(name);
  return [...panel.children].map((g) => g.querySelector("legend, span")?.textContent?.trim() ?? "");
}

describe("Preview panel: the loading control sits in one place on every page pattern", () => {
  it.each([
    ["ListPage", "listpage.json", ["Ready", "Loading", "Empty", "Error"]],
    ["Dashboard", "dashboard.json", ["Ready", "Loading", "Empty"]],
  ])("%s: the state picker closes the panel in States, under Boot, with every option", async (name, file, options) => {
    render(<Master contract={await contract(file)} />);
    const order = groups(name);
    expect(order.at(-1)).toBe("States");
    expect(order).not.toContain("State");
    expect(order.indexOf("Boot")).toBeLessThan(order.indexOf("States"));
    const panel = panelOf(name);
    const states = panel.lastElementChild as HTMLElement;
    expect([...states.querySelectorAll<HTMLInputElement>('input[type="radio"]')].map((r) => r.labels?.[0]?.textContent?.trim())).toEqual(options);
  });

  it.each([
    ["RecordPage", "recordpage.json"],
    ["FormPage", "formpage.json"],
    ["SettingsPage", "settingspage.json"],
    ["ListDetail", "listdetail.json"],
    ["AccountFlow", "accountflow.json"],
    ["AppShell", "appshell.json"],
  ])("%s: the Loading Switch closes the panel in States, under Boot", async (name, file) => {
    render(<Master contract={await contract(file)} />);
    const order = groups(name);
    expect(order.at(-1)).toBe("States");
    expect(order.indexOf("Boot")).toBeLessThan(order.indexOf("States"));
    const panel = panelOf(name);
    const switches = [...(panel.lastElementChild as HTMLElement).querySelectorAll<HTMLButtonElement>('[role="switch"]')];
    expect(switches.map((s) => s.labels?.[0]?.textContent?.trim())).toContain("Loading");
  });
});
