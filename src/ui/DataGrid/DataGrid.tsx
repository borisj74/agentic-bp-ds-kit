"use client";
import { Fragment, useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties, type FocusEvent, type KeyboardEvent, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { AlertDialog } from "../AlertDialog/AlertDialog";
import { Badge } from "../Badge/Badge";
import { Button } from "../Button/Button";
import { Checkbox } from "../Checkbox/Checkbox";
import { Count } from "../Count/Count";
import { DatePicker, formatDate } from "../DatePicker/DatePicker";
import { usePortalDensity } from "../Density/Density";
import { Dropdown } from "../Dropdown/Dropdown";
// A text cell's suggestions open in the kit's own menu panel, the one Dropdown and Select draw.
import menu from "../Dropdown/Dropdown.module.css";
import { FormulaEditor, type FormulaField } from "../FormulaEditor/FormulaEditor";
import { HeaderCell, type HeaderCellLine } from "../HeaderCell/HeaderCell";
import { Icon } from "../Icon/Icon";
import { Input } from "../Input/Input";
// A suggestions cell at rest is drawn as the Select field: Input's field box with Dropdown's field trigger.
import field from "../Input/Input.module.css";
import { Link } from "../Link/Link";
import { BOOT_ROWS_MAX, skeletonBarWidth, useFieldSkeleton } from "../LoadingLine/boot";
import { Select, type SelectOption } from "../Select/Select";
import { Skeleton } from "../Skeleton/Skeleton";
import { Tooltip } from "../Tooltip/Tooltip";
import { carryTheme } from "../Tooltip/useFloating";
import styles from "./DataGrid.module.css";
import { inspect } from "../inspect";

export type DataGridColumnType = "text" | "number" | "select" | "formula" | "date";
export type DataGridSize = "sm" | "md";
export interface DataGridColumn {
  key: string;
  header: string;
  type?: DataGridColumnType;
  options?: SelectOption[];
  searchable?: boolean;
  searchPlaceholder?: string;
  placeholder?: string;
  readOnly?: boolean;
  hug?: boolean;
  width?: string;
  fields?: FormulaField[];
  onCalculate?: (formula: string) => string;
  setForAll?: boolean;
  opensDetail?: boolean;
  suggestions?: (row: DataGridRow) => string[];
  multiple?: boolean | ((row: DataGridRow) => boolean);
}
export type DataGridRow = { id: string } & Record<string, string>;
export type DataGridRowAction = "insert" | "remove" | "delete" | "moveUp" | "moveDown";
// How a row joins the row above it, as in rule conditions: AND binds first, so rows chained by AND form a group and
// OR starts the next one.
export type DataGridJoin = "and" | "or";
export type DataGridRowJoinDisplay = "rail" | "column";
export interface DataGridRowJoin {
  key: string;
  display?: DataGridRowJoinDisplay;
  readOnly?: boolean;
  firstLabel?: string;
}
export type DataGridStatusIntent = "success" | "warning" | "danger" | "info" | "neutral";
// A mark after a cell's value, like posted or not posted, and (tint) a faint fill of its colour across the cell.
export interface DataGridCellStatus { intent: DataGridStatusIntent; label: string; icon?: string; tint?: boolean }
export interface DataGridLegendItem { intent: DataGridStatusIntent; label: string; icon?: string }
const STATUS_ICON: Record<DataGridStatusIntent, string> = {
  success: "check_circle", warning: "remove_circle", danger: "error", info: "info", neutral: "radio_button_unchecked",
};

export interface DataGridProps {
  columns: DataGridColumn[];
  rows?: DataGridRow[];
  defaultRows?: DataGridRow[];
  onRowsChange?: (rows: DataGridRow[]) => void;
  size?: DataGridSize;
  line?: HeaderCellLine;
  rowNumbers?: boolean;
  canAddRows?: boolean;
  canRemoveRows?: boolean;
  canDeleteRows?: boolean;
  onDeleteRow?: (row: DataGridRow) => void;
  deleteConfirm?: (row: DataGridRow) => { title: string; description: string };
  canInsertRows?: boolean;
  insertLabel?: string;
  actionsFor?: (row: DataGridRow) => DataGridRowAction[];
  inlineActions?: boolean;
  selectable?: boolean;
  selected?: string[];
  defaultSelected?: string[];
  onSelectionChange?: (ids: string[]) => void;
  rowLabel?: string;
  emptyLabel?: string;
  label?: string;
  stickyFirstColumn?: boolean;
  detail?: (row: DataGridRow) => ReactNode;
  detailCount?: (row: DataGridRow) => number | undefined;
  expanded?: string[];
  defaultExpanded?: string[];
  onExpandedChange?: (ids: string[]) => void;
  rowParent?: (row: DataGridRow) => string | undefined;
  collapsed?: string[];
  defaultCollapsed?: string[];
  onCollapsedChange?: (ids: string[]) => void;
  cellStatus?: (row: DataGridRow, key: string) => DataGridCellStatus | undefined;
  cellReadOnly?: (row: DataGridRow, key: string) => boolean;
  cellLink?: (row: DataGridRow, key: string) => boolean;
  onCellLink?: (row: DataGridRow, key: string) => void;
  totalRow?: DataGridRow;
  legend?: DataGridLegendItem[];
  rowJoin?: DataGridRowJoin;
  canMoveRows?: boolean;
}

// How many rows a booting grid stands in for when it has none yet, the same three a booting Table draws: enough to
// read as a grid without claiming a length it does not know. A grid that already has its rows boots at the length
// it has, up to BOOT_ROWS_MAX, so the page keeps its height without animating rows below the fold.
const BOOT_ROWS = 3;
// The gap between the cell and its suggestions, the same 4px a Dropdown leaves under its trigger.
const MENU_GAP = 4;

// A multiple text cell holds its picks as one comma-separated string, like "Local, National".
const splitList = (v: string) => v.split(",").map((s) => s.trim()).filter(Boolean);
const same = (a: string, b: string) => a.trim().toLowerCase() === b.trim().toLowerCase();
// multiple is on for the whole column, or row by row (like only the rows whose condition is In).
const isMultiple = (col: DataGridColumn | undefined, row: DataGridRow | undefined) =>
  Boolean(col?.suggestions && row && (typeof col.multiple === "function" ? col.multiple(row) : col.multiple));

type Spot = { row: string; key: string };
const spotSelector = (s: Spot) => `[data-cell="${CSS.escape(`${s.row}:${s.key}`)}"]`;

// Figma data-grid 4350:109705. A cell shows its value as a button; clicking it (or Enter) swaps in a kit editor.
// Text and number save on Enter or when focus leaves; formula cells stay open until Done or Escape.
export function DataGrid({
  columns, rows: rowsProp, defaultRows = [], onRowsChange, size: ownSize, line = "medium", rowNumbers = true,
  canAddRows = false, canRemoveRows = false, canDeleteRows = false, onDeleteRow, deleteConfirm, canInsertRows = false, insertLabel, actionsFor, inlineActions = false,
  selectable = false, selected: selectedProp, defaultSelected = [], onSelectionChange, rowLabel,
  emptyLabel = "No rows yet.", label = "Data grid", stickyFirstColumn = true,
  detail, detailCount, expanded: expandedProp, defaultExpanded = [], onExpandedChange,
  rowParent, collapsed: collapsedProp, defaultCollapsed = [], onCollapsedChange,
  cellStatus, cellReadOnly, cellLink, onCellLink, totalRow, legend, rowJoin, canMoveRows = false,
}: DataGridProps) {
  // A surrounding Density changes the row through the density tokens, not the size.
  const size = ownSize ?? "md";
  // A grid in a booting page draws its own columns and rows as bars, in its own box (see the booting branch below).
  const booting = useFieldSkeleton();
  const uid = useId();
  const added = useRef(0);
  // The row waiting on its Delete confirmation, with the number it is named by.
  const [confirming, setConfirming] = useState<{ row: DataGridRow; index: number } | null>(null);
  const tableRef = useRef<HTMLTableElement>(null);
  const returnTo = useRef<Spot | null>(null);
  const [innerRows, setInnerRows] = useState(defaultRows);
  const rows = rowsProp ?? innerRows;
  const [editing, setEditing] = useState<Spot | null>(null);
  // rowJoin rail: the AND group the pointer is over, so its bracket darkens and its seams show the unlink icon.
  const [hotGroup, setHotGroup] = useState<number | null>(null);
  const [draft, setDraftValue] = useState("");
  // The suggestion the arrow keys are on, by its place in the shown list (-1: none, so Enter saves what is typed).
  const [active, setActive] = useState(-1);
  const setDraft = (v: string) => { setDraftValue(v); setActive(-1); };
  const menuRef = useRef<HTMLDivElement>(null);
  // A multiple suggestions cell opens with its caret after its list, so the next pick adds rather than replaces.
  const caretAtEnd = useRef(false);
  const density = usePortalDensity();
  // Rows with a detail open, by id.
  const [innerExpanded, setInnerExpanded] = useState(defaultExpanded);
  const expanded = expandedProp ?? innerExpanded;
  const toggleRow = (id: string) => {
    const next = expanded.includes(id) ? expanded.filter((x) => x !== id) : [...expanded, id];
    if (expandedProp === undefined) setInnerExpanded(next);
    onExpandedChange?.(next);
  };
  // Each row's detail, worked out once per render. A row whose detail is empty (null, undefined or false) cannot
  // open, so whatever opens rows says the row has more to show.
  const details = new Map(rows.map((r) => [r.id, detail ? detail(r) : null]));
  const hasDetail = (id: string) => { const d = details.get(id); return d !== null && d !== undefined && d !== false; };
  // A column with opensDetail opens rows from its own cells (a "+N more" button after the value), so the grid drops
  // its toggle column.
  const toggleColumn = Boolean(detail) && !columns.some((c) => c.opensDetail);

  // Grouped rows: a row whose rowParent names another row sits under it, and the parent's toggle in the first
  // column hides and shows its rows. The toggle in the first column's header does every group at once.
  const [innerCollapsed, setInnerCollapsed] = useState(defaultCollapsed);
  const collapsed = collapsedProp ?? innerCollapsed;
  const setCollapsed = (next: string[]) => {
    if (collapsedProp === undefined) setInnerCollapsed(next);
    onCollapsedChange?.(next);
  };
  const parentOf = new Map(rows.map((r) => [r.id, rowParent?.(r)]));
  const parents = new Set([...parentOf.values()].filter((p): p is string => Boolean(p)));
  const hidden = (id: string) => {
    for (let p = parentOf.get(id); p; p = parentOf.get(p)) if (collapsed.includes(p)) return true;
    return false;
  };
  const depth = (id: string) => { let n = 0; for (let p = parentOf.get(id); p; p = parentOf.get(p)) n += 1; return n; };
  const allCollapsed = parents.size > 0 && [...parents].every((p) => collapsed.includes(p));
  const toggleGroup = (id: string) => setCollapsed(collapsed.includes(id) ? collapsed.filter((x) => x !== id) : [...collapsed, id]);

  // Ticked rows, by id, for actions on several rows at once. Select all ticks every row in the grid; clearing it
  // unticks only them, so a screen that filters the rows keeps the ticks on rows it is not showing.
  const [innerSelected, setInnerSelected] = useState(defaultSelected);
  const selected = selectedProp ?? innerSelected;
  const select = (next: string[]) => {
    if (selectedProp === undefined) setInnerSelected(next);
    onSelectionChange?.(next);
  };
  const ids = rows.map((r) => r.id);
  const picked = ids.filter((id) => selected.includes(id));
  const allPicked = ids.length > 0 && picked.length === ids.length;
  const tickRow = (id: string, on: boolean) => select(on ? [...selected, id] : selected.filter((s) => s !== id));
  const tickAll = (on: boolean) => select(on ? [...new Set([...selected, ...ids])] : selected.filter((s) => !ids.includes(s)));

  // Pinned columns sit one after another: the expand toggle, then #, then the first column, so each needs the
  // widths before it as its offset. An open detail is as wide as the visible grid, so it stays in view too.
  const wrapRef = useRef<HTMLDivElement>(null);
  // rowJoin: a join column sits after #, so it pushes the first column on. The rail in the margin is not pinned: it
  // scrolls away under the pinned columns, like the page margin it stands for.
  const joinColRef = useRef<HTMLTableCellElement>(null);
  const selectRef = useRef<HTMLTableCellElement>(null);
  const toggleRef = useRef<HTMLTableCellElement>(null);
  const indexRef = useRef<HTMLTableCellElement>(null);
  // The opensDetail column's header: an open detail lines up under it (see detailStart below).
  const detailColRef = useRef<HTMLTableCellElement>(null);
  const [offsets, setOffsets] = useState({ select: 0, toggle: 0, index: 0, join: 0, first: 0, view: 0, detailStart: 0 });
  useLayoutEffect(() => {
    const wrap = wrapRef.current;
    const measure = () => {
      // Pinned columns sit side by side: the row ticks, the detail toggle, then #, then the first column.
      const joinCol = joinColRef.current?.getBoundingClientRect().width ?? 0;
      const select = selectRef.current?.getBoundingClientRect().width ?? 0;
      const toggle = toggleRef.current?.getBoundingClientRect().width ?? 0;
      const index = indexRef.current?.getBoundingClientRect().width ?? 0;
      const view = wrap?.clientWidth ?? 0;
      // Where the opensDetail column starts in the visible part of the grid, so a detail can sit under it.
      const detailStart = Math.max(0, (detailColRef.current?.offsetLeft ?? 0) - (wrap?.scrollLeft ?? 0));
      const next = { select: 0, toggle: select, index: select + toggle, join: select + toggle + index, first: select + toggle + index + joinCol, view, detailStart };
      setOffsets((old) => ((Object.keys(next) as (keyof typeof next)[]).every((k) => old[k] === next[k]) ? old : next));
    };
    measure();
    wrap?.addEventListener("scroll", measure, { passive: true });
    if (typeof ResizeObserver === "undefined") return () => wrap?.removeEventListener("scroll", measure);
    const observer = new ResizeObserver(measure);
    [wrap, tableRef.current, selectRef.current, toggleRef.current, indexRef.current, joinColRef.current, detailColRef.current].forEach((el) => el && observer.observe(el));
    return () => { observer.disconnect(); wrap?.removeEventListener("scroll", measure); };
  }, [stickyFirstColumn, rowNumbers, detail, selectable, rowJoin?.display, rowJoin]);
  const pin = stickyFirstColumn ? styles.sticky : "";

  const commit = (next: DataGridRow[]) => {
    if (rowsProp === undefined) setInnerRows(next);
    onRowsChange?.(next);
  };
  const setValue = (row: string, key: string, value: string) =>
    commit(rows.map((r) => (r.id === row ? { ...r, [key]: value } : r)));

  // Opening a cell moves focus into its editor; closing it with the keyboard puts focus back on the cell.
  useEffect(() => {
    const table = tableRef.current;
    if (!table) return;
    if (editing) {
      // Text is selected, so typing replaces it, like a spreadsheet. A formula keeps its caret at the end.
      const field = table.querySelector(spotSelector(editing))?.querySelector<HTMLInputElement | HTMLTextAreaElement>("input, textarea");
      field?.focus();
      if (field instanceof HTMLInputElement && !caretAtEnd.current) field.select();
      else if (field) field.setSelectionRange(field.value.length, field.value.length);
    } else if (returnTo.current) {
      table.querySelector(spotSelector(returnTo.current))?.querySelector<HTMLElement>("button")?.focus();
      returnTo.current = null;
    }
  }, [editing]);

  const open = (row: DataGridRow, col: DataGridColumn) => {
    // Opening another cell saves the one that was open.
    if (editing) save(editing);
    // A multiple cell opens ready for the next pick: its list, a comma, and the caret after it.
    const value = row[col.key] ?? "";
    caretAtEnd.current = isMultiple(col, row);
    setDraft(caretAtEnd.current && value ? `${splitList(value).join(", ")}, ` : value);
    setEditing({ row: row.id, key: col.key });
  };
  // A multiple cell saves its picks tidied: trimmed, no empty ones, joined with ", ".
  const tidy = (spot: Spot, v: string) =>
    isMultiple(columns.find((c) => c.key === spot.key), rows.find((r) => r.id === spot.row)) ? splitList(v).join(", ") : v;
  const save = (spot: Spot) => {
    const current = rows.find((r) => r.id === spot.row)?.[spot.key] ?? "";
    const next = tidy(spot, draft);
    if (next !== current) setValue(spot.row, spot.key, next);
  };
  const close = (keep: boolean, refocus: boolean) => {
    if (!editing) return;
    if (keep) save(editing);
    if (refocus) returnTo.current = editing;
    setEditing(null);
  };

  // A new row goes at the end (Add row) or just under a row (its + button).
  const addRow = (after?: number) => {
    added.current += 1;
    const row = { id: `${uid}-new-${added.current}`, ...Object.fromEntries(columns.map((c) => [c.key, ""])) } as DataGridRow;
    commit(after === undefined ? [...rows, row] : [...rows.slice(0, after + 1), row, ...rows.slice(after + 1)]);
    // The first cell that edits in place opens, so typing can start at once.
    const first = columns.find((c) => !c.readOnly && c.type !== "select" && c.type !== "date");
    if (first) { caretAtEnd.current = false; setDraft(""); setEditing({ row: row.id, key: first.key }); }
  };
  const removeRow = (id: string) => {
    if (editing?.row === id) setEditing(null);
    commit(rows.filter((r) => r.id !== id));
  };
  // The trash is the destructive one: the record goes with the row, so the screen hears about it separately.
  // Asking first is the screen's job, since only it knows what the record is worth.
  const deleteRow = (row: DataGridRow) => {
    removeRow(row.id);
    onDeleteRow?.(row);
  };

  // Suggestions: a text column's choices for the open cell's row, in the kit menu panel under the cell. Free text
  // still goes in. A single cell lists the choices that match what is typed (all of them while it holds one exactly);
  // a multiple cell matches the part after the last comma and ticks the ones already in its list.
  const editCol = editing ? columns.find((c) => c.key === editing.key) : undefined;
  const editRow = editing ? rows.find((r) => r.id === editing.row) : undefined;
  const choices = editCol?.suggestions && (editCol.type ?? "text") === "text" && editRow ? editCol.suggestions(editRow) : [];
  const multi = isMultiple(editCol, editRow);
  const parts = draft.split(",").map((s) => s.trim());
  const last = multi ? parts.pop() ?? "" : draft.trim();
  const lastIsPick = choices.some((c) => same(c, last));
  const picks = multi ? [...parts.filter(Boolean), ...(lastIsPick ? [last] : [])] : [];
  const term = lastIsPick ? "" : last.toLowerCase();
  const shownChoices = choices.filter((c) => !term || c.toLowerCase().includes(term));
  const menuOpen = shownChoices.length > 0;
  const menuId = `${uid}-suggestions`;
  const optionId = (i: number) => `${uid}-suggestion-${i}`;
  const pick = (choice: string) => {
    if (!editing) return;
    if (!multi) {
      // A single pick is the value: it saves, and focus goes back to the cell.
      const current = rows.find((r) => r.id === editing.row)?.[editing.key] ?? "";
      if (choice !== current) setValue(editing.row, editing.key, choice);
      returnTo.current = editing;
      setEditing(null);
      return;
    }
    // A multiple pick adds the choice to the list, or takes it off if it is there; the cell stays open for more.
    const next = picks.some((p) => same(p, choice)) ? picks.filter((p) => !same(p, choice)) : [...picks, choice];
    setDraft(next.length ? `${next.join(", ")}, ` : "");
  };

  // The suggestion panel is portalled, like every kit menu, so the grid's sideways scroll never clips it. It sits
  // under the open cell (above it when there is no room), at least as wide as the cell.
  useLayoutEffect(() => {
    const panel = menuRef.current;
    const anchor = editing && menuOpen ? tableRef.current?.querySelector<HTMLElement>(spotSelector(editing)) : null;
    if (!panel || !anchor) return;
    const place = () => {
      const r = anchor.getBoundingClientRect();
      carryTheme(anchor, panel);
      const h = panel.offsetHeight;
      const below = r.bottom + MENU_GAP + h <= window.innerHeight || r.top < h + MENU_GAP;
      panel.style.top = `${below ? r.bottom + MENU_GAP : r.top - MENU_GAP - h}px`;
      panel.style.minWidth = `max(var(--dropdown-min-width), ${r.width}px)`;
      const w = panel.offsetWidth;
      panel.style.left = `${Math.min(Math.max(MENU_GAP, r.left), window.innerWidth - w - MENU_GAP)}px`;
      panel.style.visibility = "visible";
    };
    place();
    window.addEventListener("resize", place);
    window.addEventListener("scroll", place, true);
    return () => { window.removeEventListener("resize", place); window.removeEventListener("scroll", place, true); };
  });
  // The open cell's Input is the combobox for its suggestions: it says the list is there and which one the arrow
  // keys are on, while focus stays in the field so typing never stops.
  useEffect(() => {
    if (!editing || !choices.length) return;
    const field = tableRef.current?.querySelector(spotSelector(editing))?.querySelector<HTMLInputElement>("input");
    if (!field) return;
    field.setAttribute("role", "combobox");
    field.setAttribute("aria-autocomplete", "list");
    field.setAttribute("aria-expanded", String(menuOpen));
    if (menuOpen) field.setAttribute("aria-controls", menuId); else field.removeAttribute("aria-controls");
    if (menuOpen && active >= 0) field.setAttribute("aria-activedescendant", optionId(active)); else field.removeAttribute("aria-activedescendant");
  });

  const onEditorKey = (col: DataGridColumn) => (e: KeyboardEvent) => {
    // Up and Down walk the suggestions; Enter on one picks it, and with none chosen Enter saves what is typed.
    if (menuOpen && (e.key === "ArrowDown" || e.key === "ArrowUp")) {
      e.preventDefault();
      const n = shownChoices.length;
      setActive((a) => (e.key === "ArrowDown" ? (a + 1) % n : a <= 0 ? n - 1 : a - 1));
      return;
    }
    if (menuOpen && e.key === "Enter" && active >= 0 && active < shownChoices.length) {
      e.preventDefault();
      pick(shownChoices[active]);
      return;
    }
    // Menus inside the editor (Insert function, Select) mark their own Escape handled.
    if (e.key === "Escape" && !e.defaultPrevented) { e.preventDefault(); close(false, true); }
    else if (e.key === "Enter" && col.type !== "formula") { e.preventDefault(); close(true, true); }
  };
  // Text and number save when focus leaves the cell. Formula cells keep their portaled menus, so they only
  // close on Done, Escape or opening another cell. Focus going into the suggestions keeps the cell open.
  const onEditorBlur = (col: DataGridColumn) => (e: FocusEvent<HTMLElement>) => {
    const to = e.relatedTarget as Node | null;
    if (col.type === "formula" || e.currentTarget.contains(to) || menuRef.current?.contains(to)) return;
    close(true, false);
  };

  // Add, remove, delete and move share one column at the end of the row.
  const actionColumn = canInsertRows || canRemoveRows || canDeleteRows || canMoveRows;
  // rowJoin: a rail in the margin before the row (the default), or a Join column after #.
  const railed = Boolean(rowJoin) && (rowJoin?.display ?? "rail") === "rail";
  const joinColumn = rowJoin?.display === "column";
  const span = columns.length + (railed ? 1 : 0) + (selectable ? 1 : 0) + (toggleColumn ? 1 : 0) + (rowNumbers ? 1 : 0) + (joinColumn ? 1 : 0) + (actionColumn ? 1 : 0);
  const firstKey = columns[0]?.key;

  // Two actions stand on the row and the rest go in a More menu, so the column stays the same width however many
  // a grid turns on. Add and remove are the everyday pair, so Delete is the one that moves: behind the menu, and
  // then behind a confirmation, which suits the only one of the three that cannot be undone. inlineActions stands
  // all three on the row instead (+, X, then the trash), for a grid where the trash should be seen without a menu;
  // Delete still asks first.
  const visibleActions = inlineActions ? 3 : 2;
  // Names and icons only: what each one does is looked up when it is used, so nothing that reads a ref is built
  // while the row is drawing.
  // actionsFor narrows them row by row, like the trash on a saved row and the X on a row added since.
  const rowActions = (row: DataGridRow, i: number) => {
    const own = actionsFor?.(row);
    const all = [
      canInsertRows && { id: "insert", label: insertLabel ?? `Add row below row ${i + 1}`, icon: "add" },
      canRemoveRows && { id: "remove", label: `Remove row ${i + 1}`, icon: "close" },
      canDeleteRows && { id: "delete", label: `Delete row ${i + 1}`, icon: "delete", danger: true },
      canMoveRows && i > 0 && { id: "moveUp", label: `Move row ${i + 1} up`, icon: "arrow_upward" },
      canMoveRows && i < rows.length - 1 && { id: "moveDown", label: `Move row ${i + 1} down`, icon: "arrow_downward" },
    ].filter((a) => a && (!own || own.includes(a.id as DataGridRowAction))) as { id: string; label: string; icon: string; danger?: boolean }[];
    return { visible: all.slice(0, visibleActions), overflow: all.slice(visibleActions) };
  };
  const runAction = (id: string, row: DataGridRow, i: number) => {
    if (id === "insert") addRow(i);
    else if (id === "remove") removeRow(row.id);
    else if (id === "moveUp" || id === "moveDown") moveRow(i, id === "moveUp" ? -1 : 1);
    else setConfirming({ row, index: i + 1 });
  };
  // What the confirmation says. Without wording from the screen it names the row by its first column, which is
  // the one that names each row, and says plainly that the record goes with it.
  const confirmWords = ({ row, index }: { row: DataGridRow; index: number }) => deleteConfirm?.(row) ?? {
    title: `Delete ${(firstKey && row[firstKey]) || `row ${index}`}?`,
    description: "This deletes it everywhere it is used, not only from this grid. It cannot be undone.",
  };

  // Set for all: row 1's value goes to every row, or the column is cleared.
  const setForAllItems = (col: DataGridColumn) => {
    const first = rows[0]?.[col.key] ?? "";
    const shown = col.type === "select" ? col.options?.find((o) => o.value === first)?.label ?? first : first;
    return [
      { id: "copy", label: first ? `Use row 1 value: ${shown}` : "Use row 1 value", icon: "content_copy", disabled: !first || rows.length < 2 },
      { id: "clear", label: "Clear all rows", icon: "backspace", disabled: rows.every((r) => !r[col.key]) },
    ];
  };
  // When any column has Set for all, every header takes the same shape: title at the top, the menu (or empty
  // space) under it, and one header line along the bottom, so titles and lines stay level across the row.
  const hasSetForAll = columns.some((c) => c.setForAll);
  const head = (title: ReactNode, menu?: ReactNode, end = false) => (hasSetForAll ? (
    <div className={[styles.head, end ? styles.headEnd : "", line === "thin" ? styles.headThin : ""].join(" ")}>
      {title}
      {menu && <span className={styles.setAll}>{menu}</span>}
    </div>
  ) : title);
  const onSetForAll = (col: DataGridColumn) => (id: string) => {
    if (editing?.key === col.key) setEditing(null);
    const value = id === "copy" ? rows[0]?.[col.key] ?? "" : "";
    commit(rows.map((r) => ({ ...r, [col.key]: value })));
  };

  // Moving a row swaps it with its neighbour, so rows that belong to one AND group can be brought together.
  const moveRow = (i: number, by: number) => {
    const j = i + by;
    if (j < 0 || j >= rows.length) return;
    // Note where each row sits now, so the rows can slide from there to their new places once they render.
    flipFrom.current = new Map([...rowEls.current].map(([id, el]) => [id, el.getBoundingClientRect().top]));
    const next = [...rows];
    [next[i], next[j]] = [next[j], next[i]];
    commit(next);
  };
  // Motion after a change, run once the rows have rendered. Reduced motion skips all of it.
  // - A moved row and the neighbour it swapped with slide from where they were to where they are (FLIP).
  // - A join that flips traces its connector: joined with AND, a line draws from the upper row down into the lower
  //   one; split to OR, the line pulls back up out of the lower row. Only on click, never on load.
  const rowEls = useRef(new Map<string, HTMLTableRowElement>());
  const flipFrom = useRef<Map<string, number> | null>(null);
  const joltNext = useRef<{ above: string; below: string; join: DataGridJoin } | null>(null);
  useLayoutEffect(() => {
    const from = flipFrom.current;
    const jolt = joltNext.current;
    flipFrom.current = null;
    joltNext.current = null;
    if ((!from && !jolt) || typeof window === "undefined" || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    // A motion token as animate() options: durations resolve to seconds or milliseconds (".24s" or "240ms").
    const timing = (el: Element, duration: string, easing: string): KeyframeAnimationOptions => {
      const css = getComputedStyle(el);
      const raw = css.getPropertyValue(duration).trim();
      return { duration: (parseFloat(raw) || 0) * (raw.endsWith("ms") ? 1 : 1000), easing: css.getPropertyValue(easing).trim() || "ease" };
    };
    if (from) rowEls.current.forEach((el, id) => {
      const top = from.get(id);
      const dy = top === undefined ? 0 : top - el.getBoundingClientRect().top;
      if (!dy || typeof el.animate !== "function") return;
      el.animate([{ transform: `translateY(${dy}px)` }, { transform: "none" }], timing(el, "--motion-expand-duration", "--motion-expand-easing"));
    });
    const up = jolt && rowEls.current.get(jolt.above);
    const down = jolt && rowEls.current.get(jolt.below);
    const upRail = up?.querySelector<HTMLElement>(`.${styles.rail}`);
    if (jolt && up && down && upRail) traceJoin(upRail, up, down, jolt.join === "and");
  }, [rows]);
  // rowJoin: each row holds how it joins the row above it. Anything but "or" reads as AND, so a new row joins with AND.
  const joinOf = (row: DataGridRow | undefined): DataGridJoin =>
    rowJoin && (row?.[rowJoin.key] ?? "").trim().toLowerCase() === "or" ? "or" : "and";
  // The join between a row and the one above it: a kit Badge, AND in info (faint) and OR hollow. Editable, it is a
  // button that flips the join: on its own hover or focus, or while the pointer is over its AND group, an AND badge
  // turns into an unlink icon (Separate) and an OR badge into a link icon (Join), with a Tooltip naming the action.
  const joinChip = (row: DataGridRow, above: number, n: number) => {
    const j = joinOf(row);
    const word = j === "and" ? "AND" : "OR";
    const badge = <Badge size="sm" intent={j === "and" ? "info" : "hollow"} emphasis={j === "and" ? "faint" : "subtle"}>{word}</Badge>;
    if (rowJoin?.readOnly) {
      return <span className={styles.joinChip}><span aria-hidden="true">{badge}</span><span className={styles.srOnly}>{`Row ${above} ${word} row ${n}`}</span></span>;
    }
    const action = j === "and" ? `Separate rows ${above} and ${n}` : `Join rows ${above} and ${n}`;
    return (
      <Tooltip content={action} position="right">
        <button
          type="button" className={[styles.joinChip, styles.joinSwitch].join(" ")} data-join={j}
          aria-label={`Row ${above} ${word} row ${n}. ${action}`}
          onClick={() => {
            if (!rowJoin) return;
            const upper = rows[above - 1];
            if (upper) joltNext.current = { above: upper.id, below: row.id, join: j === "and" ? "or" : "and" };
            setValue(row.id, rowJoin.key, j === "and" ? "or" : "and");
          }}
        >
          <span key={j} aria-hidden="true" className={styles.joinBadge}>{badge}</span>
          <span aria-hidden="true" className={styles.joinIcon}><Icon name={j === "and" ? "link_off" : "link"} size="xs" /></span>
        </button>
      </Tooltip>
    );
  };
  const cell = (row: DataGridRow, n: number, col: DataGridColumn) => {
    const value = row[col.key] ?? "";
    const name = `${col.header}, row ${n}`;
    const type = col.type ?? "text";
    const isEditing = editing?.row === row.id && editing.key === col.key;
    const readOnly = col.readOnly || Boolean(cellReadOnly?.(row, col.key));
    const link = Boolean(cellLink?.(row, col.key));
    const status = cellStatus?.(row, col.key);
    const cls = [
      type === "number" ? styles.numeric : "", isEditing ? styles.editing : "", readOnly ? styles.readOnly : "", col.hug ? styles.hugCell : "",
      col.key === firstKey ? pin : "", status?.tint && !isEditing ? styles[`tint-${status.intent}`] : "",
    ].join(" ");
    // The status mark sits after the value; its label is read out with the value.
    const mark = status && (
      <span className={styles.status}><Icon name={status.icon ?? STATUS_ICON[status.intent]} size="sm" intent={status.intent === "neutral" ? "subtle" : status.intent} filled label={status.label} /></span>
    );

    let body;
    if (col.readOnly && col.opensDetail) {
      // The value, then a kit Button holding a Count of the row's other values: it opens and closes the detail.
      const more = hasDetail(row.id) ? detailCount?.(row) : undefined;
      const open = expanded.includes(row.id);
      body = (
        <span className={styles.valueMore}>
          <span className={styles.value}>{value}</span>
          {more ? (
            <Button
              emphasis="minimal" intent="brand" size="sm" iconEnd={open ? "expand_less" : "expand_more"}
              aria-label={`${more} more, row ${n}`} aria-expanded={open} aria-controls={open ? `${uid}-detail-${row.id}` : undefined}
              onClick={() => toggleRow(row.id)}
            >
              <Count count={more} size="sm" intent="neutral" label="more" />
            </Button>
          ) : null}
        </span>
      );
    } else if (readOnly && link) {
      // A value that opens something, like the product a schedule row is for.
      body = <span className={[styles.value, styles.linkValue].join(" ")}><Link onClick={() => onCellLink?.(row, col.key)}>{value}</Link>{mark}</span>;
    } else if (readOnly) {
      // A date is stored as an ISO day but read as the kit writes one, so a column people cannot change does not
      // read as code sitting next to the pickers in the same grid.
      const shown = type === "date" ? formatDate(value) : value;
      body = <span className={[styles.value, type === "formula" ? styles.mono : "", mark ? styles.withStatus : ""].join(" ")}>{shown}{mark}</span>;
    } else if (type === "select") {
      // Always a kit Select, like the Figma cell with its arrow button.
      body = (
        <span className={styles.control}>
          <Select size="sm" hideLabel label={name} options={col.options ?? []} searchable={col.searchable} searchPlaceholder={col.searchPlaceholder} placeholder={col.placeholder} value={value} onChange={(v) => setValue(row.id, col.key, Array.isArray(v) ? v[0] ?? "" : v)} />
        </span>
      );
    } else if (type === "date") {
      // Always a kit DatePicker, like a select cell: the value is an ISO date (YYYY-MM-DD), shown formatted.
      body = (
        <span className={styles.control}>
          <DatePicker size="sm" hideLabel label={name} placeholder={col.placeholder} value={value} onChange={(v) => setValue(row.id, col.key, typeof v === "string" ? v : v.start ?? "")} />
        </span>
      );
    } else if (isEditing) {
      // The open editor takes the column's width and adds none of its own (.editWrap), and a hidden, zero-height
      // copy of the cell at rest (.sizer) keeps the column exactly as wide as it was, so neither the column nor its
      // neighbours move when a cell opens or closes.
      const suggest = type === "text" && col.suggestions && col.suggestions(row).length > 0;
      const editor = type === "formula" ? (
        <span className={styles.formula}>
          <FormulaEditor
            size="sm" hideLabel label={name} placeholder={col.placeholder} value={draft} onChange={setDraft}
            fields={col.fields} onCalculate={col.onCalculate}
          />
          <span className={styles.done}>
            <Button emphasis="minimal" size="sm" iconStart="check" onClick={() => close(true, true)}>Done</Button>
          </span>
        </span>
      ) : (
        <span className={styles.control}>
          <Input size="sm" hideLabel label={name} type={type === "number" ? "number" : "text"} placeholder={col.placeholder} value={draft} onChange={setDraft} />
        </span>
      );
      body = (
        <span className={styles.editWrap}>
          {editor}
          <span className={styles.sizer} aria-hidden="true" data-sizer="">
            {suggest ? (
              <span className={[styles.control, styles.suggestControl].join(" ")}>
                <span className={[menu.rootField, field.sm].join(" ")}>
                  <span className={[field.field, menu.fieldTrigger].join(" ")}>
                    <span className={menu.fieldText}>{value || col.placeholder || "Select"}</span>
                    <Icon name="expand_more" size="sm" className={menu.fieldIcon} />
                  </span>
                </span>
              </span>
            ) : (
              <span className={styles.cellButton}>
                <span className={[value ? styles.value : styles.placeholder, type === "formula" ? styles.mono : "", link ? styles.linkText : ""].join(" ")}>{value || col.placeholder}</span>
                {status && <span className={styles.status}><Icon name={status.icon ?? STATUS_ICON[status.intent]} size="sm" filled /></span>}
              </span>
            )}
          </span>
        </span>
      );
    } else if (type === "text" && col.suggestions && col.suggestions(row).length > 0) {
      // A text cell with choices for this row reads as a dropdown at rest: the Select field's box, value and chevron,
      // at the select cells' size. Opening it gives the same Input and list as any suggestions cell.
      body = (
        <span className={[styles.control, styles.suggestControl].join(" ")}>
          <span className={[menu.rootField, field.sm].join(" ")}>
            <button
              type="button" className={[field.field, menu.fieldTrigger].join(" ")} aria-haspopup="listbox"
              aria-label={`${name}: ${value || "empty"}${status ? `, ${status.label}` : ""}`} onClick={() => open(row, col)}
            >
              <span className={[menu.fieldText, value ? "" : menu.fieldMuted].join(" ")}>{value || col.placeholder || "Select"}</span>
              <Icon name="expand_more" size="sm" className={menu.fieldIcon} />
            </button>
          </span>
        </span>
      );
    } else {
      body = (
        <button type="button" className={styles.cellButton} aria-label={`${name}: ${value || "empty"}${status ? `, ${status.label}` : ""}`} onClick={() => open(row, col)}>
          <span className={[value ? styles.value : styles.placeholder, type === "formula" ? styles.mono : "", link ? styles.linkText : ""].join(" ")}>{value || col.placeholder}</span>
          {mark}
        </button>
      );
    }
    // In grouped rows the first column carries the group's toggle, and rows under a group sit in from it.
    if (rowParent && col.key === firstKey) {
      const isParent = parents.has(row.id);
      const shut = collapsed.includes(row.id);
      body = (
        <span className={styles.group} style={{ "--data-grid-depth": depth(row.id) } as CSSProperties}>
          {isParent ? (
            <Button emphasis="minimal" size="sm" iconOnly iconStart={shut ? "add_box" : "indeterminate_check_box"} aria-expanded={!shut} onClick={() => toggleGroup(row.id)}>
              {`${shut ? "Show" : "Hide"} rows under ${value || `row ${n}`}`}
            </Button>
          ) : <span className={styles.groupSpace} aria-hidden="true" />}
          {body}
        </span>
      );
    }
    return (
      <td
        key={col.key} data-cell={`${row.id}:${col.key}`} className={cls}
        onKeyDown={isEditing ? onEditorKey(col) : undefined} onBlur={isEditing ? onEditorBlur(col) : undefined}
      >
        {body}
      </td>
    );
  };

  // Booting: the real grid, with bars where its column names and values will be, after Table's in-place skeleton
  // (BP COBALT "Skeleton / list row") at the grid's own sizes. The columns, their widths, the header line and the
  // row heights (38 / 40, from the body cell rule) are the grid's own, so the rows land where their bars stood. The
  // columns with no name — the ticks, the detail toggle, the actions — keep their width with an empty box the size
  // of what will stand there, and nothing is drawn over them. No cell is a button, an editor or a control, so
  // nothing can be reached or changed; the bars say nothing to a screen reader, since the page that is loading
  // says so once.
  if (booting) {
    const visibleRows = rows.filter((r) => !hidden(r.id)).length;
    const bodyRows = Math.min(visibleRows || BOOT_ROWS, BOOT_ROWS_MAX);
    // The action column holds two buttons on the row (three with inlineActions) and, past that, a More menu: as many
    // squares as that.
    const actionCount = [canInsertRows, canRemoveRows, canDeleteRows, canMoveRows, canMoveRows].filter(Boolean).length;
    const actionSlots = Math.min(actionCount, visibleActions) + (actionCount > visibleActions ? 1 : 0);
    const bar = (text: string) => (
      <Skeleton shape="rect" animation="pulse" width={skeletonBarWidth(text)} height="var(--skeleton-row-bar)" label="" />
    );
    const nameBar = () => (
      <Skeleton shape="rect" animation="pulse" width="var(--skeleton-column-name)" height="var(--skeleton-cell)" label="" />
    );
    // A header cell: the HeaderCell's own height and line, with the column's name as a bar (or nothing). With Set for
    // all on any column, every header keeps the room for the menu under its title, and those columns show a block.
    const bootHead = (name: ReactNode, opts: { end?: boolean; menu?: boolean } = {}) => (
      <span className={[styles.bootHead, opts.end ? styles.bootEnd : "", line === "thin" ? styles.bootHeadThin : "", hasSetForAll ? styles.bootHeadTall : ""].join(" ")}>
        <span className={styles.bootName}>{name}</span>
        {hasSetForAll && (
          <span className={styles.bootMenu}>
            {opts.menu && <Skeleton shape="rect" animation="pulse" width={skeletonBarWidth("Set for all")} height="var(--control-small)" label="" />}
          </span>
        )}
      </span>
    );
    const firstCls = (c: DataGridColumn) => [c.type === "number" ? styles.numeric : "", c.hug ? styles.hugCell : "", c.key === firstKey ? pin : ""].join(" ");
    const lead = (cls: string) => (
      <>
        {railed && <td className={styles.rail} />}
        {selectable && <td className={[cls, styles.select, stickyFirstColumn ? styles.stickySelect : ""].join(" ")}><span className={styles.bootTick} /></td>}
        {toggleColumn && <td className={[cls, styles.toggle, stickyFirstColumn ? styles.stickyToggle : ""].join(" ")}><span className={styles.bootSquare} /></td>}
      </>
    );
    const actions = (cls: string) => actionColumn && (
      <td className={[cls, styles.actions].join(" ")}>
        <span className={styles.bootActions} style={{ "--data-grid-boot-actions": actionSlots } as CSSProperties} />
      </td>
    );
    return (
      <div className={styles.grid} data-data-grid="" data-booting="" aria-hidden="true">
        <div className={styles.wrap}>
          <table className={[styles.table, styles[size]].join(" ")}>
            <thead>
              <tr>
                {railed && <th className={[styles.hug, styles.rail].join(" ")} />}
                {selectable && <th className={[styles.hug, styles.select, stickyFirstColumn ? styles.stickySelect : ""].join(" ")}>{bootHead(null)}</th>}
                {toggleColumn && <th className={[styles.hug, stickyFirstColumn ? styles.stickyToggle : ""].join(" ")}>{bootHead(null)}</th>}
                {rowNumbers && (
                  <th className={[styles.hug, stickyFirstColumn ? styles.stickyIndex : ""].join(" ")}>
                    {bootHead(<Skeleton shape="rect" animation="pulse" width="var(--skeleton-cell)" height="var(--skeleton-cell)" label="" />)}
                  </th>
                )}
                {joinColumn && <th className={[styles.hug, stickyFirstColumn ? styles.stickyJoin : ""].join(" ")}>{bootHead(nameBar())}</th>}
                {columns.map((c) => (
                  <th key={c.key} className={[c.hug ? styles.hug : styles.fill, c.key === firstKey ? pin : ""].join(" ")} style={c.width ? { width: c.width } : undefined}>
                    {bootHead(c.header ? nameBar() : null, { end: c.type === "number", menu: c.setForAll })}
                  </th>
                ))}
                {actionColumn && <th className={styles.hug}>{bootHead(null)}</th>}
              </tr>
            </thead>
            <tbody>
              {Array.from({ length: bodyRows }, (_, i) => (
                <tr key={i}>
                  {lead("")}
                  {rowNumbers && (
                    <td className={[styles.index, stickyFirstColumn ? styles.stickyIndex : ""].join(" ")}>
                      <span className={styles.bootIndex}><Skeleton shape="rect" animation="pulse" width="var(--skeleton-cell)" height="var(--skeleton-row-bar)" label="" /></span>
                    </td>
                  )}
                  {joinColumn && <td className={[styles.joinCol, stickyFirstColumn ? styles.stickyJoin : ""].join(" ")}><span className={styles.bootCell}>{bar("AND")}</span></td>}
                  {columns.map((c) => (
                    <td key={c.key} className={firstCls(c)}><span className={styles.bootCell}>{bar(c.header || c.key)}</span></td>
                  ))}
                  {actions("")}
                </tr>
              ))}
              {totalRow && rows.length > 0 && (
                <tr className={styles.total}>
                  {lead(styles.totalCell)}
                  {rowNumbers && <td className={[styles.totalCell, styles.index, stickyFirstColumn ? styles.stickyIndex : ""].join(" ")} />}
                  {joinColumn && <td className={[styles.totalCell, styles.joinCol, stickyFirstColumn ? styles.stickyJoin : ""].join(" ")} />}
                  {columns.map((c) => (
                    <td key={c.key} className={[styles.totalCell, firstCls(c)].join(" ")}>
                      <span className={styles.bootCell}>{totalRow[c.key] ? bar(totalRow[c.key]) : null}</span>
                    </td>
                  ))}
                  {actions(styles.totalCell)}
                </tr>
              )}
            </tbody>
          </table>
        </div>
        {legend && legend.length > 0 && (
          <ul className={[styles.legend, styles.bootLegend].join(" ")}>
            {legend.map((l) => (
              <li key={l.label} className={styles.legendItem}>
                <Skeleton shape="rect" animation="pulse" width={skeletonBarWidth(l.label)} height="var(--skeleton-row-bar)" label="" />
              </li>
            ))}
          </ul>
        )}
        {/* A kit Button in a booting page draws itself as a block its own size, so Add row keeps its room. */}
        {canAddRows && (
          <div className={styles.add}>
            <Button emphasis="minimal" size="sm" iconStart="add">Add row</Button>
          </div>
        )}
      </div>
    );
  }

  // rowJoin: the rows in the order they are drawn, so each finds the row shown above and below it.
  const shown = rows.filter((r) => !hidden(r.id));
  const shownAt = new Map(shown.map((r, p) => [r.id, p]));
  // Each shown row's AND group: an OR seam starts the next one.
  const groupOf: number[] = [];
  shown.forEach((r, p) => groupOf.push(p === 0 ? 0 : groupOf[p - 1] + (joinOf(r) === "or" ? 1 : 0)));
  const hoverable = railed && !rowJoin?.readOnly;
  return (
    <div {...inspect("DataGrid")} className={styles.grid} data-data-grid="">
      <div ref={wrapRef} className={styles.wrap}>
        <table
          ref={tableRef} className={[styles.table, styles[size]].join(" ")} aria-label={label}
          style={{ "--data-grid-select-offset": `${offsets.select}px`, "--data-grid-toggle-offset": `${offsets.toggle}px`, "--data-grid-index-offset": `${offsets.index}px`, "--data-grid-join-offset": `${offsets.join}px`, "--data-grid-sticky-offset": `${offsets.first}px`, "--data-grid-view-width": `${offsets.view}px`, "--data-grid-detail-start": `${offsets.detailStart}px` } as CSSProperties}
        >
          <thead>
            <tr>
              {railed && <th scope="col" className={[styles.hug, styles.rail].join(" ")}><span className={styles.srOnly}>Joins</span></th>}
              {selectable && (
                <th ref={selectRef} scope="col" className={[styles.hug, styles.select, stickyFirstColumn ? styles.stickySelect : ""].join(" ")}>
                  {head(<HeaderCell size={size} line={line} alignment="center" checkbox checked={allPicked} indeterminate={picked.length > 0 && !allPicked} onCheckedChange={tickAll} />)}
                </th>
              )}
              {toggleColumn && <th ref={toggleRef} scope="col" className={[styles.hug, stickyFirstColumn ? styles.stickyToggle : ""].join(" ")}>{head(<HeaderCell size={size} line={line} />)}<span className={styles.srOnly}>Details</span></th>}
              {rowNumbers && <th ref={indexRef} scope="col" className={[styles.hug, stickyFirstColumn ? styles.stickyIndex : ""].join(" ")}>{head(<HeaderCell size={size} line={line} alignment="center" label="#" />)}</th>}
              {joinColumn && <th ref={joinColRef} scope="col" className={[styles.hug, stickyFirstColumn ? styles.stickyJoin : ""].join(" ")}>{head(<HeaderCell size={size} line={line} label="Join" />)}</th>}
              {columns.map((c) => (
                <th
                  key={c.key} ref={c.opensDetail ? detailColRef : undefined} scope="col" className={[c.hug ? styles.hug : styles.fill, c.key === firstKey ? pin : ""].join(" ")}
                  style={c.width ? { width: c.width } : undefined}
                >
                  {head(
                    rowParent && c.key === firstKey && parents.size > 0 ? (
                      <span className={styles.groupHead}>
                        <span className={[styles.groupToggle, line === "thin" ? styles.headThin : ""].join(" ")}>
                        <Button emphasis="minimal" size="sm" iconOnly iconStart={allCollapsed ? "add_box" : "indeterminate_check_box"} aria-expanded={!allCollapsed} onClick={() => setCollapsed(allCollapsed ? [] : [...parents])}>
                          {allCollapsed ? "Show all rows" : "Hide rows under every group"}
                        </Button>
                        </span>
                        <HeaderCell size={size} line={line} label={c.header} />
                      </span>
                    ) : <HeaderCell size={size} line={line} alignment={c.type === "number" ? "end" : "start"} label={c.header} />,
                    c.setForAll ? (
                      <Dropdown
                        label="Set for all" emphasis="minimal" size="sm" alignment={c.type === "number" ? "right" : "left"}
                        items={setForAllItems(c)} onSelect={onSetForAll(c)}
                      />
                    ) : undefined,
                    c.type === "number",
                  )}
                </th>
              ))}
              {actionColumn && <th scope="col" className={styles.hug}>{head(<HeaderCell size={size} line={line} />)}<span className={styles.srOnly}>Actions</span></th>}
            </tr>
          </thead>
          <tbody onMouseLeave={hoverable ? () => setHotGroup(null) : undefined}>
            {rows.length === 0 ? (
              <tr><td colSpan={span} className={styles.empty}>{emptyLabel}</td></tr>
            ) : rows.map((row, i) => {
              if (hidden(row.id)) return null;
              // The row shown above and below this one: AND to the row above joins this row to it, and AND on the
              // row below carries the group on, so the rail draws the bracket's top, middle or end.
              const p = shownAt.get(row.id) ?? 0;
              const prev = p > 0 ? shown[p - 1] : undefined;
              const after = shown[p + 1];
              const aboveN = prev ? rows.indexOf(prev) + 1 : 0;
              const joinUp = Boolean(prev) && joinOf(row) === "and";
              const joinDown = Boolean(after) && joinOf(after) === "and";
              const group = groupOf[p] ?? 0;
              const content = details.get(row.id);
              const isOpen = hasDetail(row.id) && expanded.includes(row.id);
              const detailId = `${uid}-detail-${row.id}`;
              const { visible, overflow } = rowActions(row, i);
              const on = selected.includes(row.id);
              const name = (rowLabel ?? firstKey) ? row[(rowLabel ?? firstKey) as string] : "";
              return (
              <Fragment key={row.id}>
              <tr
                ref={(el) => { if (el) rowEls.current.set(row.id, el); else rowEls.current.delete(row.id); }}
                aria-selected={selectable ? on : undefined} onMouseEnter={hoverable ? () => setHotGroup(group) : undefined}>
                {railed && (
                  <td className={[styles.rail, joinUp ? styles.railUp : "", joinDown ? styles.railDown : "", hotGroup === group && (joinUp || joinDown) ? styles.groupHot : ""].join(" ")}>
                    {prev && <span className={styles.seam}>{joinChip(row, aboveN, i + 1)}</span>}
                  </td>
                )}
                {selectable && (
                  <td className={[styles.select, stickyFirstColumn ? styles.stickySelect : ""].join(" ")}>
                    <Checkbox size="sm" hideLabel label={`Select ${name || `row ${i + 1}`}`} checked={on} onChange={(v) => tickRow(row.id, v)} />
                  </td>
                )}
                {toggleColumn && (
                  <td className={[styles.toggle, stickyFirstColumn ? styles.stickyToggle : ""].join(" ")}>
                    {hasDetail(row.id) && (
                      <Button
                        emphasis="minimal" size="sm" iconOnly iconStart={isOpen ? "expand_more" : "chevron_right"}
                        aria-expanded={isOpen} aria-controls={isOpen ? detailId : undefined} onClick={() => toggleRow(row.id)}
                      >
                        {`${isOpen ? "Hide" : "Show"} details, row ${i + 1}`}
                      </Button>
                    )}
                  </td>
                )}
                {rowNumbers && (
                  <td className={[styles.index, stickyFirstColumn ? styles.stickyIndex : ""].join(" ")}>{i + 1}</td>
                )}
                {joinColumn && (
                  <td className={[styles.joinCol, stickyFirstColumn ? styles.stickyJoin : ""].join(" ")}>
                    {prev ? joinChip(row, aboveN, i + 1) : <span className={styles.placeholder}>{rowJoin?.firstLabel ?? "Where"}</span>}
                  </td>
                )}
                {columns.map((c) => cell(row, i + 1, c))}
                {actionColumn && (
                  <td className={styles.actions}>
                    <span className={styles.actionRow}>
                      {visible.map((a) => (
                        <Tooltip key={a.id} content={a.label} position="left">
                          <Button emphasis="minimal" size="sm" iconOnly iconStart={a.icon} onClick={() => runAction(a.id, row, i)}>{a.label}</Button>
                        </Tooltip>
                      ))}
                      {overflow.length > 0 && (
                        <Dropdown
                          label={`More actions, row ${i + 1}`} iconOnly icon="more_vert" emphasis="minimal" size="sm" alignment="right"
                          items={overflow.map((a) => ({ id: a.id, label: a.label, icon: a.icon, danger: a.danger }))}
                          onSelect={(id) => runAction(id, row, i)}
                        />
                      )}
                    </span>
                  </td>
                )}
              </tr>
              {isOpen && (
                <tr>
                  <td id={detailId} colSpan={span} className={styles.detail}>
                    {toggleColumn ? (
                      <div className={styles.detailBody} role="group" aria-label={`Details, row ${i + 1}`}>{content}</div>
                    ) : (
                      // Opened from a cell: the detail lines up under that column, and slides back toward the start
                      // (the spacer shrinks) when it would run past the grid's visible edge.
                      <div className={[styles.detailBody, styles.detailAligned].join(" ")}>
                        <span className={styles.detailSpacer} aria-hidden="true" />
                        <div className={styles.detailContent} role="group" aria-label={`Details, row ${i + 1}`}>{content}</div>
                      </div>
                    )}
                  </td>
                </tr>
              )}
              </Fragment>
              );
            })}
            {totalRow && rows.length > 0 && (
              <tr className={styles.total}>
                {railed && <td className={styles.rail} />}
                {selectable && <td className={[styles.totalCell, styles.select, stickyFirstColumn ? styles.stickySelect : ""].join(" ")} />}
                {toggleColumn && <td className={[styles.totalCell, styles.toggle, stickyFirstColumn ? styles.stickyToggle : ""].join(" ")} />}
                {rowNumbers && <td className={[styles.totalCell, styles.index, stickyFirstColumn ? styles.stickyIndex : ""].join(" ")} />}
                {joinColumn && <td className={[styles.totalCell, styles.joinCol, stickyFirstColumn ? styles.stickyJoin : ""].join(" ")} />}
                {columns.map((c) => (
                  <td key={c.key} className={[styles.totalCell, styles.readOnly, c.type === "number" ? styles.numeric : "", c.hug ? styles.hugCell : "", c.key === firstKey ? pin : ""].join(" ")}>
                    <span className={[styles.value, rowParent && c.key === firstKey ? styles.totalLabel : ""].join(" ")}>{totalRow[c.key] ?? ""}</span>
                  </td>
                ))}
                {actionColumn && <td className={[styles.totalCell, styles.actions].join(" ")} />}
              </tr>
            )}
          </tbody>
        </table>
      </div>
      {legend && legend.length > 0 && (
        <ul className={styles.legend} aria-label="Key">
          {legend.map((l) => (
            <li key={l.label} className={styles.legendItem}>
              <Icon name={l.icon ?? STATUS_ICON[l.intent]} size="sm" intent={l.intent === "neutral" ? "subtle" : l.intent} filled />
              {l.label}
            </li>
          ))}
        </ul>
      )}
      {canAddRows && (
        <div className={styles.add}>
          <Button emphasis="minimal" size="sm" iconStart="add" onClick={() => addRow()}>Add row</Button>
        </div>
      )}
      {editing && menuOpen && typeof document !== "undefined" && createPortal(
        // The kit menu panel and items, as a listbox the open cell's Input controls. Items take no focus and a
        // press does not take it from the field, so the cell stays open while people pick.
        <div ref={menuRef} data-density={density} id={menuId} role="listbox" aria-label={`${editCol?.header ?? ""} suggestions`} aria-multiselectable={multi || undefined} className={menu.panel}>
          <div className={menu.list}>
            {shownChoices.map((c, i) => {
              const on = multi ? picks.some((p) => same(p, c)) : same(c, draft);
              return (
                <div
                  key={c} id={optionId(i)} role="option" aria-selected={on}
                  className={[menu.item, on && !multi ? menu.selected : "", i === active ? styles.activeChoice : ""].join(" ")}
                  onMouseDown={(e) => e.preventDefault()} onClick={() => pick(c)}
                >
                  {multi && (
                    <span className={menu.checkbox} inert aria-hidden="true">
                      <Checkbox size="sm" hideLabel label={c} checked={on} onChange={() => {}} />
                    </span>
                  )}
                  <span className={menu.text}><span className={menu.label}>{c}</span></span>
                  {on && !multi && <Icon name="check" size="md" className={menu.end} />}
                </div>
              );
            })}
          </div>
        </div>,
        document.body,
      )}
      {confirming && (
        <AlertDialog
          open {...confirmWords(confirming)} actionLabel="Delete" actionIntent="danger"
          onCancel={() => setConfirming(null)}
          onAction={() => { deleteRow(confirming.row); setConfirming(null); }}
        />
      )}
    </div>
  );
}

// The connector a clicked join draws or pulls back, laid over the rail as paths in the bracket's own colour.
// Joining: one line draws from the upper row's middle down into the lower row's, while the bracket's new parts wait
// (a part that is all new waits hidden; a row that only gained half its line keeps the old half showing).
// Splitting: that line pulls back up out of the lower row, and each new end of the two groups left behind (the
// upper row's turn-in at the bottom, the lower row's at the top) draws out from its line into its row.
// Every value comes from the kit's tokens.
function traceJoin(rail: HTMLElement, up: HTMLElement, down: HTMLElement, joining: boolean) {
  if (typeof rail.animate !== "function") return;
  const css = getComputedStyle(rail);
  const px = (name: string) => parseFloat(css.getPropertyValue(name)) || 0;
  const ms = (name: string) => { const raw = css.getPropertyValue(name).trim(); return (parseFloat(raw) || 0) * (raw.endsWith("ms") ? 1 : 1000); };
  const bw = px("--border-width-medium") || 2;
  const r = px("--radius-medium");
  const top = up.getBoundingClientRect();
  const low = down.getBoundingClientRect();
  const w = rail.getBoundingClientRect().width;
  // Where the bracket draws: its upright, a tick or start turn-in (border on top of the row's middle) and an end
  // turn-in (border under it).
  const cx = w / 2 + bw / 2;
  const y1 = top.height / 2 + bw / 2;
  const y2 = low.top - top.top + low.height / 2 - bw / 2;
  const draw: KeyframeAnimationOptions = {
    duration: ms("--motion-expand-duration"), easing: css.getPropertyValue("--motion-ease-emphasized").trim() || "ease-out", fill: "forwards",
  };
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("class", styles.trace);
  svg.setAttribute("width", String(w));
  svg.setAttribute("height", String(y2 + bw + r));
  rail.appendChild(svg);
  const runs: Promise<unknown>[] = [];
  const line = (d: string, from: number, to: number) => {
    const path = document.createElementNS(ns, "path");
    path.setAttribute("d", d);
    path.setAttribute("pathLength", "1");
    path.setAttribute("stroke-width", String(bw));
    svg.appendChild(path);
    runs.push(path.animate([{ strokeDashoffset: from }, { strokeDashoffset: to }], draw).finished);
  };
  // Keep part of the bracket back for as long as the lines draw.
  const hold = (el: Element | null, frame: Keyframe, pseudoElement = "::before") =>
    el?.animate([frame, frame], { duration: draw.duration, pseudoElement });
  const downRail = down.querySelector(`.${styles.rail}`);
  const has = (el: Element | null, cls: string) => Boolean(el?.classList.contains(cls));
  const link = `M ${w} ${y1} H ${cx + r} A ${r} ${r} 0 0 0 ${cx} ${y1 + r} V ${y2 - r} A ${r} ${r} 0 0 0 ${cx + r} ${y2} H ${w}`;
  if (joining) {
    hold(rail, has(rail, styles.railUp) ? { clipPath: "inset(0 0 50% 0)" } : { opacity: 0 });
    hold(rail, { opacity: 0 }, "::after");
    hold(downRail, has(downRail, styles.railDown) ? { clipPath: "inset(50% 0 0 0)" } : { opacity: 0 });
    line(link, 1, 0);
  } else {
    line(link, 0, 1);
    const corner = `${r + bw}px`;
    if (has(rail, styles.railUp)) {
      hold(rail, { clipPath: `inset(0 0 ${corner} 0)` });
      line(`M ${cx} ${y1 - bw - r} A ${r} ${r} 0 0 0 ${cx + r} ${y1 - bw} H ${w}`, 1, 0);
    }
    if (has(downRail, styles.railDown)) {
      hold(downRail, { clipPath: `inset(${corner} 0 0 0)` });
      line(`M ${cx} ${y2 + bw + r} A ${r} ${r} 0 0 1 ${cx + r} ${y2 + bw} H ${w}`, 1, 0);
    }
  }
  const done = () => svg.remove();
  Promise.all(runs).then(done, done);
}
