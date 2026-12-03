import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { readFileSync } from "node:fs";
import { describe, expect, it, vi } from "vitest";
import { DataGrid, type DataGridColumn, type DataGridRow } from "@/ui/DataGrid/DataGrid";
import { Table } from "@/ui/Table/Table";
import { FormLayoutContext } from "@/ui/Form/FormContext";
import { BOOT_ROWS_MAX } from "@/ui/LoadingLine/boot";

const COLUMNS: DataGridColumn[] = [
  { key: "product", header: "Product" },
  { key: "qty", header: "Qty", type: "number", setForAll: true },
];
const ROWS: DataGridRow[] = [
  { id: "r1", product: "Gold plan", qty: "5" },
  { id: "r2", product: "Silver plan", qty: "1" },
];

describe("DataGrid", () => {
  it("copies row 1's value to every row from Set for all", async () => {
    const user = userEvent.setup();
    const onRowsChange = vi.fn();
    render(<DataGrid label="Items" columns={COLUMNS} defaultRows={ROWS} onRowsChange={onRowsChange} />);
    await user.click(screen.getByRole("button", { name: /Set for all/ }));
    await user.click(await screen.findByRole("menuitem", { name: /Use row 1 value: 5/ }));
    expect(onRowsChange).toHaveBeenLastCalledWith([
      { id: "r1", product: "Gold plan", qty: "5" },
      { id: "r2", product: "Silver plan", qty: "5" },
    ]);
  });

  it("clears the column from Set for all", async () => {
    const user = userEvent.setup();
    const onRowsChange = vi.fn();
    render(<DataGrid label="Items" columns={COLUMNS} defaultRows={ROWS} onRowsChange={onRowsChange} />);
    await user.click(screen.getByRole("button", { name: /Set for all/ }));
    await user.click(await screen.findByRole("menuitem", { name: /Clear all rows/ }));
    expect(onRowsChange).toHaveBeenLastCalledWith([
      { id: "r1", product: "Gold plan", qty: "" },
      { id: "r2", product: "Silver plan", qty: "" },
    ]);
  });

  it("opens a row from its +N more button when a column has opensDetail", async () => {
    const user = userEvent.setup();
    render(
      <DataGrid
        label="Items" defaultRows={ROWS}
        columns={[{ key: "product", header: "Product" }, { key: "qty", header: "Qty", readOnly: true, opensDetail: true }]}
        detail={(row) => (row.id === "r1" ? <p>All rates for Gold plan</p> : null)}
        detailCount={(row) => (row.id === "r1" ? 3 : undefined)}
      />,
    );
    // No toggle column: the cell's button is the only way in, and only on the row with more.
    expect(screen.queryByRole("button", { name: /details, row/ })).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /more, row 2/ })).not.toBeInTheDocument();
    const more = screen.getByRole("button", { name: "3 more, row 1" });
    expect(more).toHaveAttribute("aria-expanded", "false");
    await user.click(more);
    expect(more).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("group", { name: "Details, row 1" })).toHaveTextContent("All rates for Gold plan");
    await user.click(more);
    expect(screen.queryByText("All rates for Gold plan")).not.toBeInTheDocument();
  });

  it("gives a toggle only to rows that have a detail", () => {
    render(
      <DataGrid
        label="Items" columns={COLUMNS} defaultRows={ROWS} defaultExpanded={["r2"]}
        detail={(row) => (row.id === "r1" ? <p>Bands for Gold plan</p> : null)}
      />,
    );
    expect(screen.getByRole("button", { name: "Show details, row 1" })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /details, row 2/ })).not.toBeInTheDocument();
    // A row without a detail never opens, even when it is listed as expanded.
    expect(screen.queryByRole("group", { name: "Details, row 2" })).not.toBeInTheDocument();
  });

  it("opens and closes a row's detail from its toggle", async () => {
    const user = userEvent.setup();
    const onExpandedChange = vi.fn();
    render(
      <DataGrid
        label="Items" columns={COLUMNS} defaultRows={ROWS} onExpandedChange={onExpandedChange}
        detail={(row) => <p>{`Bands for ${row.product}`}</p>}
      />,
    );
    const toggle = screen.getByRole("button", { name: "Show details, row 1" });
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByText("Bands for Gold plan")).not.toBeInTheDocument();
    await user.click(toggle);
    expect(onExpandedChange).toHaveBeenLastCalledWith(["r1"]);
    const open = screen.getByRole("button", { name: "Hide details, row 1" });
    expect(open).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("group", { name: "Details, row 1" })).toHaveTextContent("Bands for Gold plan");
    await user.click(open);
    expect(screen.queryByText("Bands for Gold plan")).not.toBeInTheDocument();
  });

  it("adds an empty row under a row from its + button", async () => {
    const user = userEvent.setup();
    const onRowsChange = vi.fn();
    render(<DataGrid label="Items" columns={COLUMNS} defaultRows={ROWS} onRowsChange={onRowsChange} canInsertRows canRemoveRows />);
    await user.click(screen.getByRole("button", { name: "Add row below row 1" }));
    const next = onRowsChange.mock.lastCall?.[0];
    expect(next).toHaveLength(3);
    expect(next[0].id).toBe("r1");
    expect(next[1]).toMatchObject({ product: "", qty: "" });
    expect(next[2].id).toBe("r2");
    expect(screen.getByRole("button", { name: "Remove row 1" })).toBeInTheDocument();
  });

  it("names the + button with insertLabel when rows have a name of their own", async () => {
    const user = userEvent.setup();
    const onRowsChange = vi.fn();
    render(<DataGrid label="Conditions" columns={COLUMNS} defaultRows={ROWS} onRowsChange={onRowsChange} canInsertRows insertLabel="Add condition" />);
    expect(screen.queryByRole("button", { name: "Add row below row 1" })).not.toBeInTheDocument();
    await user.click(screen.getAllByRole("button", { name: "Add condition" })[0]);
    expect(onRowsChange.mock.lastCall?.[0]).toHaveLength(3);
  });

  it("stands two actions on the row and puts the rest in a More menu", async () => {
    const user = userEvent.setup();
    render(<DataGrid label="Items" columns={COLUMNS} defaultRows={ROWS} canInsertRows canRemoveRows canDeleteRows />);
    const row = screen.getByRole("button", { name: "Add row below row 1" }).closest("tr")!;
    const cells = [...row.querySelectorAll("td")];
    const actions = cells[cells.length - 1];
    // Add and remove are the everyday pair, so they stay on the row; delete moves behind the menu.
    expect([...actions.querySelectorAll("button")].map((b) => b.textContent)).toEqual([
      "addAdd row below row 1", "closeRemove row 1", "more_vertMore actions, row 1",
    ]);
    await user.click(screen.getByRole("button", { name: "More actions, row 1" }));
    expect(screen.getByRole("menuitem", { name: /Delete row 1/ })).toBeInTheDocument();
  });

  it("stands all three actions on the row with inlineActions, and the trash still asks", async () => {
    const user = userEvent.setup();
    render(<DataGrid label="Items" columns={COLUMNS} defaultRows={ROWS} canInsertRows canRemoveRows canDeleteRows inlineActions />);
    const row = screen.getByRole("button", { name: "Add row below row 1" }).closest("tr")!;
    const cells = [...row.querySelectorAll("td")];
    expect([...cells[cells.length - 1].querySelectorAll("button")].map((b) => b.textContent)).toEqual([
      "addAdd row below row 1", "closeRemove row 1", "deleteDelete row 1",
    ]);
    expect(screen.queryByRole("button", { name: "More actions, row 1" })).not.toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Delete row 1" }));
    expect(screen.getByRole("alertdialog")).toBeInTheDocument();
  });

  it("leaves the action column alone when only two actions are on", () => {
    render(<DataGrid label="Items" columns={COLUMNS} defaultRows={ROWS} canInsertRows canRemoveRows />);
    expect(screen.queryByRole("button", { name: "More actions, row 1" })).not.toBeInTheDocument();
  });

  it("removes a row from the grid alone, and asks before deleting the record", async () => {
    const user = userEvent.setup();
    const onRowsChange = vi.fn();
    const onDeleteRow = vi.fn();
    render(
      <DataGrid
        label="Items" columns={COLUMNS} defaultRows={ROWS}
        onRowsChange={onRowsChange} onDeleteRow={onDeleteRow} canRemoveRows canDeleteRows
      />,
    );
    await user.click(screen.getByRole("button", { name: "Remove row 1" }));
    expect(onRowsChange.mock.lastCall?.[0].map((r: { id: string }) => r.id)).toEqual(["r2"]);
    // X is the grid's own business: the screen hears nothing about a record, and nothing asks.
    expect(onDeleteRow).not.toHaveBeenCalled();
    expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument();

    // Only two actions are on, so Delete is still on the row.
    await user.click(screen.getByRole("button", { name: "Delete row 1" }));
    const dialog = screen.getByRole("alertdialog", { name: "Delete Silver plan?" });
    expect(dialog).toBeInTheDocument();
    expect(onDeleteRow).not.toHaveBeenCalled();

    await user.click(within(dialog).getByRole("button", { name: "Cancel" }));
    expect(onDeleteRow).not.toHaveBeenCalled();
    expect(onRowsChange.mock.lastCall?.[0]).toHaveLength(1);

    await user.click(screen.getByRole("button", { name: "Delete row 1" }));
    await user.click(within(screen.getByRole("alertdialog")).getByRole("button", { name: "Delete" }));
    expect(onDeleteRow).toHaveBeenCalledTimes(1);
    expect(onDeleteRow.mock.lastCall?.[0]).toMatchObject({ id: "r2" });
    expect(onRowsChange.mock.lastCall?.[0]).toEqual([]);
  });

  it("shows date cells as a date picker with the formatted value", () => {
    render(
      <DataGrid
        label="Terms" columns={[{ key: "product", header: "Product" }, { key: "start", header: "Start date", type: "date" }]}
        defaultRows={[{ id: "t1", product: "Gold plan", start: "2026-08-01" }]}
      />,
    );
    const picker = document.querySelector<HTMLButtonElement>('td[data-cell="t1:start"] button[aria-haspopup="dialog"]');
    expect(picker).not.toBeNull();
    expect(picker).toHaveTextContent("2026");
  });

  it("pins the # column and the first column unless turned off", () => {
    const { rerender } = render(<DataGrid label="Items" columns={COLUMNS} defaultRows={ROWS} />);
    const header = () => screen.getByRole("columnheader", { name: "Product" });
    expect(header().className).toMatch(/sticky/);
    rerender(<DataGrid label="Items" columns={COLUMNS} defaultRows={ROWS} stickyFirstColumn={false} />);
    expect(header().className).not.toMatch(/sticky/);
  });
  it("shows the opensDetail value, then a Count of the other values inside the button", () => {
    render(
      <DataGrid
        label="Products" defaultRows={[{ id: "m1", product: "Sandbox Environment", rate: "USD 0–10,000: 1,800.00" }]}
        columns={[{ key: "product", header: "Product" }, { key: "rate", header: "Rate", readOnly: true, opensDetail: true }]}
        detail={() => <p>Every band</p>} detailCount={() => 2}
      />,
    );
    const more = screen.getByRole("button", { name: "2 more, row 1" });
    const cell = more.closest("td")!;
    expect(cell).toHaveTextContent("USD 0–10,000: 1,800.00");
    // The kit Count sits in the button: its digit, and its "2 more" text for screen readers.
    expect(more).toHaveTextContent("2");
    expect(more).toHaveTextContent("2 more");
    expect(more.querySelector(".material-symbols-outlined, [aria-hidden='true']")).not.toBeNull();
  });

  it("keeps a kit Table inside an open detail free of the grid's cell look", () => {
    render(
      <DataGrid
        label="Products" defaultRows={[{ id: "m1", product: "Sandbox Environment", rate: "USD 0–10,000: 1,800.00" }]} defaultExpanded={["m1"]}
        columns={[{ key: "product", header: "Product" }, { key: "rate", header: "Rate", readOnly: true, opensDetail: true }]}
        detail={() => <Table size="sm" line="thin" caption="Sandbox Environment: 3 rates in USD." columns={[{ key: "rate", header: "Rate" }]} rows={[{ id: "b1", rate: "1,800.00" }]} />}
        detailCount={() => 2}
      />,
    );
    const grid = document.querySelector("[data-data-grid]")!;
    const outer = grid.querySelector("table")!;
    const inner = screen.getByRole("table", { name: /Sandbox Environment: 3 rates in USD\./ });
    expect(inner).not.toBe(outer);
    // The inner Table's cells carry none of the grid's classes.
    const gridClasses = new Set([...outer.querySelectorAll(":scope > tbody > tr > td")].flatMap((td) => [...td.classList]));
    inner.querySelectorAll("td, th").forEach((c) => [...c.classList].forEach((k) => expect(gridClasses.has(k)).toBe(false)));
    // Every plain cell rule in the grid's CSS goes through .table > thead/tbody > tr, so it cannot reach a nested table.
    const css = readFileSync("src/ui/DataGrid/DataGrid.module.css", "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
    const selectors = css.split("}").map((r) => r.split("{")[0]).flatMap((s) => s.split(",")).map((s) => s.trim()).filter(Boolean);
    const loose = selectors.filter((s) => /(^|\s)(td|th)(?![\w.-])/.test(s) && !/> (tbody|thead) > tr > (td|th)/.test(s) && !/(td|th)(\.|:has)/.test(s));
    expect(loose).toEqual([]);
  });

  it("ticks rows one by one and all at once, and keeps ticks a filter hides", async () => {
    const user = userEvent.setup();
    const onSelectionChange = vi.fn();
    render(<DataGrid label="Rates" columns={COLUMNS} rows={ROWS} selectable selected={["hidden"]} onSelectionChange={onSelectionChange} />);
    await user.click(screen.getByRole("checkbox", { name: "Select Gold plan" }));
    expect(onSelectionChange).toHaveBeenLastCalledWith(["hidden", "r1"]);
    const all = within(screen.getByRole("table", { name: "Rates" }).querySelector("thead")!).getByRole("checkbox");
    await user.click(all);
    expect(onSelectionChange).toHaveBeenLastCalledWith(["hidden", "r1", "r2"]);
  });

  it("reads mixed when only some rows are ticked", () => {
    render(<DataGrid label="Rates" columns={COLUMNS} rows={ROWS} selectable selected={["r1"]} />);
    const all = within(screen.getByRole("table", { name: "Rates" }).querySelector("thead")!).getByRole("checkbox");
    expect(all).toBePartiallyChecked();
    expect(screen.getByRole("checkbox", { name: "Select Gold plan" })).toBeChecked();
  });

  it("shows only the actions actionsFor gives each row", () => {
    render(
      <DataGrid
        label="Rates" columns={COLUMNS} rows={ROWS} canRemoveRows canDeleteRows
        actionsFor={(row) => (row.id === "r1" ? ["delete"] : ["remove"])}
      />,
    );
    expect(screen.getByRole("button", { name: "Delete row 1" })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Remove row 1" })).toBeNull();
    expect(screen.getByRole("button", { name: "Remove row 2" })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Delete row 2" })).toBeNull();
  });
});

describe("DataGrid schedule pieces", () => {
  const columns: DataGridColumn[] = [
    { key: "product", header: "Product", readOnly: true, hug: true },
    { key: "jan", header: "Jan", type: "number", hug: true },
  ];
  const rows: DataGridRow[] = [
    { id: "a", product: "Starter", parent: "", jan: "100.00" },
    { id: "a-adj", product: "Manual adjustments", parent: "a", jan: "--" },
  ];
  const grid = (more: Partial<Parameters<typeof DataGrid>[0]> = {}) => (
    <DataGrid
      label="Schedule" rowNumbers={false} columns={columns} defaultRows={rows}
      rowParent={(r) => r.parent || undefined} cellReadOnly={(r) => !r.parent}
      cellLink={(r, key) => (key === "product" ? !r.parent : Boolean(r.parent))}
      cellStatus={(r, key) => (key === "jan" && r.jan !== "--" ? { intent: "warning", label: "Unposted", tint: true } : undefined)}
      totalRow={{ id: "total", product: "Period total", jan: "100.00" }}
      legend={[{ intent: "success", label: "Posted" }, { intent: "warning", label: "Unposted" }]}
      {...more}
    />
  );

  it("hides and shows a group's rows from its toggle and the header's", async () => {
    render(grid());
    expect(screen.getByText("Manual adjustments")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Hide rows under Starter" }));
    expect(screen.queryByText("Manual adjustments")).toBeNull();
    await userEvent.click(screen.getByRole("button", { name: "Show all rows" }));
    expect(screen.getByText("Manual adjustments")).toBeInTheDocument();
  });

  it("links a read-only value, edits a linked one, and keeps per-cell read only", async () => {
    const onCellLink = vi.fn();
    render(grid({ onCellLink }));
    await userEvent.click(screen.getByRole("button", { name: "Starter" }));
    expect(onCellLink).toHaveBeenCalledWith(expect.objectContaining({ id: "a" }), "product");
    // The product row's month is read only; the adjustment's opens an editor.
    expect(screen.queryByRole("button", { name: /Jan, row 1/ })).toBeNull();
    await userEvent.click(screen.getByRole("button", { name: "Jan, row 2: --" }));
    expect(screen.getByRole("spinbutton", { name: "Jan, row 2" })).toBeInTheDocument();
  });

  it("marks and tints a cell's status, draws the total row and the key", () => {
    const { container } = render(grid());
    const cell = container.querySelector('[data-cell="a:jan"]')!;
    expect(cell.className).toContain("tint-warning");
    expect(within(cell as HTMLElement).getByRole("img", { name: "Unposted" })).toBeInTheDocument();
    expect(screen.getByText("Period total")).toBeInTheDocument();
    const key = within(screen.getByRole("list", { name: "Key" }));
    expect(key.getByText("Posted")).toBeInTheDocument();
    expect(key.getByText("Unposted")).toBeInTheDocument();
  });
});

// A DataGrid inside a loading page draws its own skeleton in place, from the page's loading on FormLayoutContext,
// the way a Table does. jsdom lays nothing out, so these check the structure and the stylesheet rules that give
// the booting grid the heights the ready grid has.
describe("a booting DataGrid", () => {
  const boot = (ui: React.ReactNode) => render(<FormLayoutContext.Provider value={{ loading: true }}>{ui}</FormLayoutContext.Provider>);
  const bars = (root: ParentNode) => root.querySelectorAll('[aria-busy="true"]');
  const reachable = () => document.querySelectorAll("button, a[href], input, select, textarea, [tabindex]:not([tabindex='-1'])");
  const flat = (file: string) => readFileSync(file, "utf8").replace(/\/\*[\s\S]*?\*\//g, "").replace(/\s+/g, " ");
  const EDITORS: DataGridColumn[] = [
    { key: "product", header: "Product" },
    { key: "plan", header: "Plan", type: "select", width: "200px", options: [{ value: "gold", label: "Gold" }] },
    { key: "start", header: "Start", type: "date" },
    { key: "qty", header: "Qty", type: "number" },
  ];
  const EDIT_ROWS: DataGridRow[] = [
    { id: "r1", product: "Gold plan", plan: "gold", start: "2027-01-08", qty: "5" },
    { id: "r2", product: "Silver plan", plan: "gold", start: "2027-02-01", qty: "1" },
  ];

  it("shows bars, not its values or editors, in one head row and one body row per row", () => {
    boot(<DataGrid label="Items" columns={EDITORS} defaultRows={EDIT_ROWS} />);
    expect(screen.queryByText("Gold plan")).toBeNull();
    expect(screen.queryByText("5")).toBeNull();
    expect(document.querySelectorAll("input, select, textarea, button")).toHaveLength(0);
    expect(document.querySelectorAll("thead tr")).toHaveLength(1);
    expect(document.querySelectorAll("tbody tr")).toHaveLength(EDIT_ROWS.length);
    // A value bar in every data column, and one in the # column.
    expect(bars(document.querySelector("tbody tr")!)).toHaveLength(EDITORS.length + 1);
  });

  it("draws three rows when it has no rows yet, and no more than a screenful when it has hundreds", () => {
    const { unmount } = boot(<DataGrid label="Items" columns={COLUMNS} defaultRows={[]} />);
    expect(document.querySelectorAll("tbody tr")).toHaveLength(3);
    expect(screen.queryByText("No rows yet.")).toBeNull();
    unmount();
    const many = Array.from({ length: 40 }, (_, i) => ({ id: `m${i}`, product: `P${i}`, qty: "1" }));
    boot(<DataGrid label="Items" columns={COLUMNS} defaultRows={many} />);
    expect(document.querySelectorAll("tbody tr")).toHaveLength(BOOT_ROWS_MAX);
  });

  it("keeps its columns and widths, the # column, a tick column and an action column from its props", () => {
    boot(<DataGrid label="Items" columns={EDITORS} defaultRows={EDIT_ROWS} selectable canInsertRows canRemoveRows canDeleteRows />);
    const head = document.querySelector("thead tr")!;
    // Tick, #, four columns, actions.
    expect(head.children).toHaveLength(EDITORS.length + 3);
    expect(head.children[3]).toHaveAttribute("style", expect.stringContaining("width: 200px"));
    // A name bar for # and for each named column; nothing over the tick or the action column.
    expect(bars(head)).toHaveLength(EDITORS.length + 1);
    expect(bars(head.firstElementChild!)).toHaveLength(0);
    expect(bars(head.lastElementChild!)).toHaveLength(0);
    const row = document.querySelector("tbody tr")!;
    expect(row.children).toHaveLength(EDITORS.length + 3);
    expect(bars(row.firstElementChild!)).toHaveLength(0);
    expect(bars(row.lastElementChild!)).toHaveLength(0);
    // The action column keeps room for two buttons and the More menu.
    expect(row.lastElementChild!.querySelector("span")).toHaveAttribute("style", expect.stringContaining("--data-grid-boot-actions: 3"));
  });

  it("drops the # column when rowNumbers is off, and keeps the detail toggle column when rows open", () => {
    boot(<DataGrid label="Items" columns={EDITORS} defaultRows={EDIT_ROWS} rowNumbers={false} detail={() => "More"} />);
    const head = document.querySelector("thead tr")!;
    // Toggle and four columns; nothing over the toggle.
    expect(head.children).toHaveLength(EDITORS.length + 1);
    expect(bars(head)).toHaveLength(EDITORS.length);
    expect(bars(head.firstElementChild!)).toHaveLength(0);
  });

  it("draws the column names 64 by 8 and the values as 10px bars", () => {
    boot(<DataGrid label="Items" columns={COLUMNS} defaultRows={ROWS} rowNumbers={false} />);
    expect(bars(document.querySelector("thead")!)[0]).toHaveAttribute("style", expect.stringContaining("width: var(--skeleton-column-name)"));
    const value = bars(document.querySelector("tbody")!)[0].querySelector("[aria-hidden]")!;
    expect(value).toHaveAttribute("style", expect.stringContaining("height: var(--skeleton-row-bar)"));
  });

  it("keeps the grid's own row and header heights, so nothing jumps when the rows land", () => {
    const sheet = flat("src/ui/DataGrid/DataGrid.module.css");
    // The body cell rule the booting rows share with the ready ones: 38 at sm and 40 at md.
    expect(sheet).toContain(".sm > tbody > tr > td { height: calc(var(--cell-height-sm) - var(--border-width-thin)); }");
    expect(sheet).toContain(".md > tbody > tr > td { height: calc(var(--cell-height-md) - var(--border-width-thin)); }");
    // A ready cell is its value's line with 8px padding round it (what holds sm at 38); a booting cell keeps the same.
    expect(sheet).toContain("padding: var(--space-xsmall) var(--space-small); border: 0;");
    expect(sheet).toContain("--data-grid-cell-line: calc(var(--text-ref-cell-size) * var(--text-ref-cell-lh) + 2 * var(--space-xsmall));");
    expect(sheet).toContain(".table.sm { --data-grid-cell-min: max(calc(var(--cell-height-sm) - var(--border-width-thin)), var(--data-grid-cell-line)); }");
    expect(sheet).toContain(".table.md { --data-grid-cell-min: max(calc(var(--cell-height-md) - var(--border-width-thin)), var(--data-grid-cell-line)); }");
    expect(sheet).toContain(".table .bootCell { min-height: var(--data-grid-cell-min); }");
    // The booting header is the HeaderCell's own height and line.
    expect(sheet).toContain("min-height: var(--header-cell-height-md); padding: var(--space-xsmall) var(--space-small); background: var(--surface-flat); border-bottom: var(--border-width-medium) solid var(--border-brand-faint);");
    expect(sheet).toContain(".sm .bootHead { min-height: var(--header-cell-height-sm); }");
    expect(sheet).toContain(".bootHeadThin { border-bottom-width: var(--border-width-thin); }");
    for (const size of ["sm", "md"] as const) {
      const { unmount } = boot(<DataGrid label="Items" size={size} line="thin" columns={COLUMNS} defaultRows={ROWS} />);
      expect(document.querySelector("table")!.className).toContain(size);
      expect(document.querySelector('[class~="bootHeadThin"]')).not.toBeNull();
      unmount();
    }
  });

  it("keeps a Set for all block under the title of a column that has one", () => {
    boot(<DataGrid label="Items" columns={COLUMNS} defaultRows={ROWS} rowNumbers={false} />);
    const head = document.querySelector("thead tr")!;
    // Product: its name. Qty: its name and the menu's block.
    expect(bars(head.children[0])).toHaveLength(1);
    expect(bars(head.children[1])).toHaveLength(2);
  });

  it("keeps Add row, the total row and the key only when they were passed", () => {
    const total = () => document.querySelector('[class~="totalCell"]')?.closest("tr") ?? null;
    const { unmount } = boot(<DataGrid label="Items" columns={COLUMNS} defaultRows={ROWS} />);
    expect(document.querySelector('[class~="add"]')).toBeNull();
    expect(total()).toBeNull();
    expect(document.querySelector("ul")).toBeNull();
    unmount();
    boot(
      <DataGrid
        label="Items" columns={COLUMNS} defaultRows={ROWS} canAddRows totalRow={{ id: "total", product: "Total", qty: "6" }}
        legend={[{ intent: "success", label: "Posted" }, { intent: "warning", label: "Unposted" }]}
      />,
    );
    // Add row is a block its own size, not a button.
    const add = document.querySelector('[class~="add"]')!;
    expect(bars(add)).toHaveLength(1);
    expect(add.querySelector("button")).toBeNull();
    expect(bars(total()!)).toHaveLength(2);
    expect(screen.queryByText("Total")).toBeNull();
    expect(bars(document.querySelector("ul")!)).toHaveLength(2);
    expect(screen.queryByText("Posted")).toBeNull();
  });

  it("drops the total row while it has no rows yet, as the ready grid does", () => {
    boot(<DataGrid label="Items" columns={COLUMNS} defaultRows={[]} totalRow={{ id: "total", product: "Total", qty: "0" }} />);
    expect(document.querySelector('[class~="totalCell"]')).toBeNull();
  });

  it("leaves nothing on the grid reachable by the keyboard, and says nothing itself", () => {
    boot(<DataGrid label="Items" columns={EDITORS} defaultRows={EDIT_ROWS} selectable canAddRows canRemoveRows canDeleteRows detail={() => "More"} />);
    expect(reachable()).toHaveLength(0);
    expect(document.querySelector("[data-data-grid]")).toHaveAttribute("aria-hidden", "true");
    expect(screen.queryAllByRole("status", { hidden: true })).toHaveLength(0);
  });

  it("is its real self outside a loading page", () => {
    render(<DataGrid label="Items" columns={COLUMNS} defaultRows={ROWS} />);
    expect(screen.getByRole("button", { name: "Product, row 1: Gold plan" })).toBeInTheDocument();
    expect(bars(document.body)).toHaveLength(0);
  });
});

// Usage rule conditions: how rows join (rowJoin) and the sample file's values for the field a row picked (suggestions).
describe("DataGrid rowJoin and suggestions", () => {
  const SAMPLE: Record<string, string[]> = {
    call_type: ["Local", "National", "International", "SMS", "Roaming", "PRS"],
    destination_zone: ["1", "2", "3", "9"],
  };
  const RULE_COLUMNS: DataGridColumn[] = [
    { key: "field", header: "Collector field" },
    { key: "condition", header: "Condition" },
    { key: "value", header: "Value", suggestions: (row) => SAMPLE[row.field] ?? [], multiple: (row) => row.condition === "in" },
  ];
  const RULES: DataGridRow[] = [
    { id: "a", field: "call_type", condition: "equals", value: "" },
    { id: "b", field: "destination_zone", condition: "in", value: "1" },
    { id: "c", field: "duration", condition: "greater", value: "60" },
  ];
  const listbox = () => screen.queryByRole("listbox");
  const options = () => within(screen.getByRole("listbox")).getAllByRole("option").map((o) => o.textContent);

  // join is how each row joins the row above it: (a AND b) OR (c AND d) OR e.
  const JOINED: DataGridRow[] = [
    { id: "a", field: "call_type", condition: "in", value: "Local", join: "" },
    { id: "b", field: "time_band", condition: "equals", value: "Weekend", join: "and" },
    { id: "c", field: "destination_zone", condition: "equals", value: "2", join: "OR" },
    { id: "d", field: "duration", condition: "greater", value: "60", join: "and" },
    { id: "e", field: "charge_band", condition: "equals", value: "Peak", join: "or" },
  ];
  const bodyRows = () => [...document.querySelectorAll<HTMLElement>("tbody tr")];
  const railOf = (tr: HTMLElement) => tr.querySelector<HTMLElement>("td")!;

  it("puts a badge on every seam in a rail before the rows, named for both rows", () => {
    render(<DataGrid label="Conditions" columns={RULE_COLUMNS} defaultRows={JOINED} rowJoin={{ key: "join" }} />);
    expect(screen.getByRole("columnheader", { name: "Joins" })).toBeInTheDocument();
    // Row 1 joins nothing above it, so its rail cell is empty.
    expect(railOf(bodyRows()[0]).textContent).toBe("");
    expect(screen.getByRole("button", { name: "Row 1 AND row 2. Separate rows 1 and 2" })).toBeInTheDocument();
    // Case does not matter: OR reads as or.
    expect(screen.getByRole("button", { name: "Row 2 OR row 3. Join rows 2 and 3" })).toBeInTheDocument();
    expect(screen.getAllByRole("button", { name: /^Row \d (AND|OR) row \d/ })).toHaveLength(JOINED.length - 1);
    // The rail comes before #.
    expect(bodyRows()[1].querySelectorAll("td")[1].textContent).toBe("2");
  });

  it("brackets each run of rows joined by AND, and leaves a row on its own alone", () => {
    render(<DataGrid label="Conditions" columns={RULE_COLUMNS} defaultRows={JOINED} rowJoin={{ key: "join" }} />);
    const ends = bodyRows().map((tr) => {
      const cls = railOf(tr).className;
      return `${cls.includes("railUp") ? "up" : ""}${cls.includes("railDown") ? "down" : ""}` || "none";
    });
    expect(ends).toEqual(["down", "up", "down", "up", "none"]);
  });

  it("marks the AND group under the pointer, so its seams show unlink, and clears it on leave", async () => {
    render(<DataGrid label="Conditions" columns={RULE_COLUMNS} defaultRows={JOINED} rowJoin={{ key: "join" }} />);
    const hot = () => bodyRows().map((tr) => railOf(tr).className.includes("groupHot"));
    await userEvent.hover(bodyRows()[3]);
    expect(hot()).toEqual([false, false, true, true, false]);
    await userEvent.unhover(document.querySelector("tbody")!);
    expect(hot()).toEqual([false, false, false, false, false]);
  });

  it("names the action in a tooltip on the switch", () => {
    render(<DataGrid label="Conditions" columns={RULE_COLUMNS} defaultRows={JOINED} rowJoin={{ key: "join" }} />);
    expect(screen.getByRole("button", { name: /^Row 3 AND row 4/ })).toHaveAccessibleDescription("Separate rows 3 and 4");
  });

  it("draws in only the row that joins: a 4th row joining a group of 3 animates alone", async () => {
    const FOUR: DataGridRow[] = [
      { id: "a", field: "call_type", condition: "in", value: "Local", join: "" },
      { id: "b", field: "time_band", condition: "equals", value: "Weekend", join: "and" },
      { id: "c", field: "destination_zone", condition: "equals", value: "2", join: "and" },
      { id: "d", field: "duration", condition: "greater", value: "60", join: "or" },
    ];
    render(<DataGrid label="Conditions" columns={RULE_COLUMNS} defaultRows={FOUR} rowJoin={{ key: "join" }} />);
    const ends = (tr: HTMLElement) => {
      const cls = railOf(tr).className;
      return `${cls.includes("railUp") ? "up" : ""}${cls.includes("railDown") ? "down" : ""}` || "none";
    };
    const joining = () => bodyRows().map((tr) => railOf(tr).hasAttribute("data-joining"));
    expect(bodyRows().map(ends)).toEqual(["down", "updown", "up", "none"]);
    expect(joining()).toEqual([false, false, false, false]);
    await userEvent.click(screen.getByRole("button", { name: "Row 3 OR row 4. Join rows 3 and 4" }));
    // Only row 4 animates. Rows 1 and 2 keep their pieces; row 3 turns from an end into a tick at once.
    expect(joining()).toEqual([false, false, false, true]);
    expect(bodyRows().map(ends)).toEqual(["down", "updown", "updown", "up"]);
    // A split draws nothing.
    await userEvent.click(screen.getByRole("button", { name: "Row 3 AND row 4. Separate rows 3 and 4" }));
    expect(joining()).toEqual([false, false, false, false]);
  });

  it("switches a join when its badge is clicked, and the bracket follows", async () => {
    const onRowsChange = vi.fn();
    render(<DataGrid label="Conditions" columns={RULE_COLUMNS} defaultRows={JOINED} rowJoin={{ key: "join" }} onRowsChange={onRowsChange} />);
    await userEvent.click(screen.getByRole("button", { name: "Row 2 OR row 3. Join rows 2 and 3" }));
    expect(onRowsChange).toHaveBeenLastCalledWith(expect.arrayContaining([expect.objectContaining({ id: "c", join: "and" })]));
    // a, b, c, d are now one group.
    expect(railOf(bodyRows()[2]).className).toMatch(/railUp.*railDown|railDown.*railUp/);
  });

  it("shows the joins without switching them when read only", () => {
    render(<DataGrid label="Conditions" columns={RULE_COLUMNS} defaultRows={JOINED} rowJoin={{ key: "join", readOnly: true }} />);
    expect(screen.queryByRole("button", { name: /Separate|Join rows/ })).toBeNull();
    expect(screen.getByText("Row 1 AND row 2")).toBeInTheDocument();
  });

  it("puts the joins in a Join column after # with display column, Where on the first row", () => {
    render(<DataGrid label="Conditions" columns={RULE_COLUMNS} defaultRows={JOINED} rowJoin={{ key: "join", display: "column" }} />);
    expect(screen.queryByRole("columnheader", { name: "Joins" })).toBeNull();
    const heads = screen.getAllByRole("columnheader").map((h) => h.textContent);
    expect(heads.slice(0, 3)).toEqual(["#", "Join", "Collector field"]);
    expect(bodyRows()[0].querySelectorAll("td")[1].textContent).toBe("Where");
    expect(within(bodyRows()[2]).getByRole("button", { name: "Row 2 OR row 3. Join rows 2 and 3" })).toBeInTheDocument();
  });

  it("draws no rail without rowJoin, and keeps # and the inline actions", () => {
    render(<DataGrid label="Conditions" columns={RULE_COLUMNS} defaultRows={RULES} canInsertRows canRemoveRows canDeleteRows inlineActions />);
    expect(screen.queryByRole("columnheader", { name: "Joins" })).toBeNull();
    expect(bodyRows()[1].querySelector("td")?.textContent).toBe("2");
    expect(within(bodyRows()[1]).getByRole("button", { name: "Delete row 2" })).toBeInTheDocument();
  });

  it("moves a row up or down with canMoveRows, so rows of one group can be brought together", async () => {
    const onRowsChange = vi.fn();
    render(<DataGrid label="Conditions" columns={RULE_COLUMNS} defaultRows={JOINED} rowJoin={{ key: "join" }} canMoveRows onRowsChange={onRowsChange} />);
    // Row 1 has no up and the last row no down.
    expect(screen.queryByRole("button", { name: "Move row 1 up" })).toBeNull();
    expect(screen.queryByRole("button", { name: "Move row 5 down" })).toBeNull();
    await userEvent.click(screen.getByRole("button", { name: "Move row 3 up" }));
    expect(onRowsChange.mock.lastCall?.[0].map((r: DataGridRow) => r.id)).toEqual(["a", "c", "b", "d", "e"]);
  });

  it("keeps the rail's room but draws no join while booting", () => {
    render(<FormLayoutContext.Provider value={{ loading: true }}><DataGrid label="Conditions" columns={RULE_COLUMNS} defaultRows={JOINED} rowJoin={{ key: "join" }} /></FormLayoutContext.Provider>);
    expect(screen.queryByText("AND")).toBeNull();
    expect(document.querySelectorAll("tbody tr")).toHaveLength(JOINED.length);
    expect(document.querySelectorAll("thead th").length).toBe(RULE_COLUMNS.length + 2);
  });

  it("draws a cell with choices as a dropdown at rest, and one without as plain text", () => {
    render(<DataGrid label="Conditions" columns={RULE_COLUMNS} defaultRows={RULES} />);
    const withChoices = screen.getByRole("button", { name: "Value, row 2: 1" });
    expect(withChoices).toHaveAttribute("aria-haspopup", "listbox");
    expect(withChoices.textContent).toContain("expand_more");
    // duration has no sample values: the plain cell, no chevron.
    const plain = screen.getByRole("button", { name: "Value, row 3: 60" });
    expect(plain).not.toHaveAttribute("aria-haspopup");
    expect(plain.textContent).not.toContain("expand_more");
    // A column without suggestions is untouched.
    expect(screen.getByRole("button", { name: "Condition, row 2: in" }).textContent).not.toContain("expand_more");
  });

  it("lists the row's own choices under the open cell, as a combobox", async () => {
    const user = userEvent.setup();
    render(<DataGrid label="Conditions" columns={RULE_COLUMNS} defaultRows={RULES} />);
    await user.click(screen.getByRole("button", { name: "Value, row 1: empty" }));
    expect(options()).toEqual(SAMPLE.call_type);
    const field = screen.getByRole("combobox", { name: "Value, row 1" });
    expect(field).toHaveAttribute("aria-expanded", "true");
    expect(field).toHaveAttribute("aria-controls", listbox()!.id);
    // Typing narrows the list; text that matches none hides it, and free text still saves.
    await user.type(field, "na");
    expect(options()).toEqual(["National", "International"]);
    await user.type(field, "xyz");
    expect(listbox()).toBeNull();
  });

  it("saves a single pick and closes the cell", async () => {
    const user = userEvent.setup();
    const onRowsChange = vi.fn();
    render(<DataGrid label="Conditions" columns={RULE_COLUMNS} defaultRows={RULES} onRowsChange={onRowsChange} />);
    await user.click(screen.getByRole("button", { name: "Value, row 1: empty" }));
    await user.click(screen.getByRole("option", { name: "Roaming" }));
    expect(onRowsChange).toHaveBeenLastCalledWith([{ ...RULES[0], value: "Roaming" }, RULES[1], RULES[2]]);
    expect(listbox()).toBeNull();
    expect(screen.getByRole("button", { name: "Value, row 1: Roaming" })).toHaveFocus();
  });

  it("walks the choices with the arrow keys and picks with Enter", async () => {
    const user = userEvent.setup();
    const onRowsChange = vi.fn();
    render(<DataGrid label="Conditions" columns={RULE_COLUMNS} defaultRows={RULES} onRowsChange={onRowsChange} />);
    await user.click(screen.getByRole("button", { name: "Value, row 1: empty" }));
    await user.keyboard("{ArrowDown}{ArrowDown}");
    const field = screen.getByRole("combobox", { name: "Value, row 1" });
    expect(field).toHaveAttribute("aria-activedescendant", screen.getByRole("option", { name: "National" }).id);
    await user.keyboard("{Enter}");
    expect(onRowsChange).toHaveBeenLastCalledWith([{ ...RULES[0], value: "National" }, RULES[1], RULES[2]]);
  });

  it("still saves free text with Enter", async () => {
    const user = userEvent.setup();
    const onRowsChange = vi.fn();
    render(<DataGrid label="Conditions" columns={RULE_COLUMNS} defaultRows={RULES} onRowsChange={onRowsChange} />);
    await user.click(screen.getByRole("button", { name: "Value, row 1: empty" }));
    await user.keyboard("Satellite{Enter}");
    expect(onRowsChange).toHaveBeenLastCalledWith([{ ...RULES[0], value: "Satellite" }, RULES[1], RULES[2]]);
  });

  it("adds several picks to a comma-separated list on a multiple row, and takes one off again", async () => {
    const user = userEvent.setup();
    const onRowsChange = vi.fn();
    render(<DataGrid label="Conditions" columns={RULE_COLUMNS} defaultRows={RULES} onRowsChange={onRowsChange} />);
    await user.click(screen.getByRole("button", { name: "Value, row 2: 1" }));
    expect(listbox()).toHaveAttribute("aria-multiselectable", "true");
    expect(screen.getByRole("option", { name: "1" })).toHaveAttribute("aria-selected", "true");
    await user.click(screen.getByRole("option", { name: "3" }));
    await user.click(screen.getByRole("option", { name: "9" }));
    // The cell stays open for more picks.
    expect(screen.getByRole("combobox", { name: "Value, row 2" })).toHaveValue("1, 3, 9, ");
    await user.click(screen.getByRole("option", { name: "1" }));
    await user.keyboard("{Enter}");
    expect(onRowsChange).toHaveBeenLastCalledWith([RULES[0], { ...RULES[1], value: "3, 9" }, RULES[2]]);
  });

  it("shows no list for a row with no choices, and leaves columns without suggestions as they were", async () => {
    const user = userEvent.setup();
    render(<DataGrid label="Conditions" columns={RULE_COLUMNS} defaultRows={RULES} />);
    await user.click(screen.getByRole("button", { name: "Value, row 3: 60" }));
    expect(listbox()).toBeNull();
    await user.click(screen.getByRole("button", { name: "Condition, row 1: equals" }));
    expect(listbox()).toBeNull();
    expect(screen.queryByRole("combobox")).toBeNull();
    expect(screen.getByRole("textbox", { name: "Condition, row 1" })).toBeInTheDocument();
  });
});

describe("a DataGrid cell opening for editing", () => {
  const flat = (file: string) => readFileSync(file, "utf8").replace(/\/\*[\s\S]*?\*\//g, "").replace(/\s+/g, " ");

  it("holds the column at its resting width with a hidden copy of the cell, and the editor adds no width", async () => {
    const user = userEvent.setup();
    render(<DataGrid label="Items" columns={COLUMNS} defaultRows={ROWS} />);
    await user.click(screen.getByRole("button", { name: "Product, row 1: Gold plan" }));
    const td = screen.getByRole("textbox", { name: "Product, row 1" }).closest("td")!;
    const wrap = td.querySelector('[class~="editWrap"]')!;
    expect(wrap).not.toBeNull();
    // The editor first, then the sizer: the cell at rest, hidden from people and screen readers, with no button in it.
    expect(wrap.firstElementChild).toHaveClass("control");
    const sizer = wrap.querySelector("[data-sizer]")!;
    expect(sizer).toHaveAttribute("aria-hidden", "true");
    expect(sizer).toHaveClass("sizer");
    expect(sizer.querySelector('[class~="cellButton"]')).toHaveTextContent("Gold plan");
    expect(sizer.querySelector("button, input, textarea")).toBeNull();
    // Closing the cell leaves no sizer behind.
    await user.keyboard("{Escape}");
    expect(td.querySelector("[data-sizer]")).toBeNull();
  });

  it("keeps every cell's content, at rest or open, at one height and the editor at the column's width", () => {
    const sheet = flat("src/ui/DataGrid/DataGrid.module.css");
    expect(sheet).toContain(".table .cellButton { min-height: var(--data-grid-cell-min); }");
    expect(sheet).toContain("min-height: var(--data-grid-cell-min); padding: var(--space-xxsmall) var(--space-xsmall);");
    expect(sheet).toContain(".editWrap > .control, .editWrap > .formula { width: 0; min-width: 100%; box-sizing: border-box; }");
    expect(sheet).toContain(".sizer { display: block; height: 0; overflow: hidden; visibility: hidden; }");
    expect(sheet).toContain(".table td.hugCell:not(.readOnly) { min-width: var(--data-grid-edit-min); }");
  });
});
