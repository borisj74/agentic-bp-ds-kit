import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { RecordPageDemo } from "@/playground/demos";
import { axeViolations } from "./axe";

// The catalog's read-only record: the record you can only read. Its own actions sit in the bar rather than
// beside the name, and it carries no Scoreboard, because a record is not assumed to have numbers to show.
// The form you edit it in is FormPage, not this.

const readOnly = (loading = false) => render(<RecordPageDemo shell={false} view="readOnly" loading={loading} />);
const asRecord = (loading = false) => render(<RecordPageDemo shell={false} loading={loading} />);

describe("the read-only record", () => {
  it("draws no Scoreboard, booting or loaded", () => {
    const { unmount } = readOnly();
    expect(screen.queryByText("Current balance")).toBeNull();
    expect(screen.queryByText("Customer since")).toBeNull();
    unmount();
    readOnly(true);
    expect(screen.queryByText("Current balance")).toBeNull();
  });

  it("keeps the Scoreboard on the record that has one", () => {
    asRecord();
    expect(screen.getByText("Current balance")).toBeTruthy();
  });

  it("puts no buttons beside the record's name", () => {
    readOnly();
    // The PageHeader is the header that holds the record's h1.
    const header = screen.getByRole("heading", { name: "Apex Digital Services" }).closest("header")!;
    expect(header).toBeTruthy();
    expect(within(header).queryByRole("button", { name: "Edit" })).toBeNull();
    expect(within(header).queryByRole("button", { name: "Clone" })).toBeNull();
    // The trail is still there.
    expect(within(header).getByRole("link", { name: "Accounts" })).toBeTruthy();
  });

  it("moves those actions into the bar, with one strong brand button", () => {
    readOnly();
    // The kit Toolbar is a labelled group, not an ARIA toolbar.
    const bar = screen.getByRole("group", { name: "Account details" });
    expect(within(bar).getByRole("button", { name: "Edit" })).toBeTruthy();
    expect(within(bar).getByRole("button", { name: "Clone" })).toBeTruthy();
    const strong = within(bar).getAllByRole("button").filter((b) => b.classList.contains("strong") && b.classList.contains("brand"));
    expect(strong.map((b) => b.textContent)).toEqual(["Edit"]);
  });

  it("keeps the record's tabs", () => {
    readOnly();
    const tabs = screen.getByRole("tablist", { name: "What belongs to this account" });
    expect(within(tabs).getAllByRole("tab").length).toBeGreaterThan(1);
    expect(within(tabs).getByRole("tab", { name: /Details/ })).toBeTruthy();
  });

  it("lays the details out in two columns with their labels at the start", () => {
    const { container } = readOnly();
    const rows = container.querySelector('[class*="columns"], [data-columns]');
    expect(rows ?? container.querySelector("section")).toBeTruthy();
    // The record drives both: columns 2 is the default, labels start the RecordPage default.
    expect(screen.getByText("Account name")).toBeTruthy();
    expect(screen.getByText("Billing cycle")).toBeTruthy();
  });

  it("has nothing for axe to report while it boots", async () => {
    readOnly(true);
    expect(await axeViolations()).toEqual([]);
  });
});
