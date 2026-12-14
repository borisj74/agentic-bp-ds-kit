"use client";
import { useEffect, useId, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from "react";
import { DATA_MS, type BootSpeed } from "./BootPlayer";
import { useBootNavFill } from "./bootNavFill";
import { Callout } from "@/ui/Callout/Callout";
import { AnchorNav, type AnchorNavProps } from "@/ui/AnchorNav/AnchorNav";
import { AlertDialog, type AlertDialogProps } from "@/ui/AlertDialog/AlertDialog";
import { Avatar } from "@/ui/Avatar/Avatar";
import { AppHeader, type AppHeaderDensity, type AppHeaderProps } from "@/ui/AppHeader/AppHeader";
import { AppShell, type AppShellProps } from "@/patterns/AppShell/AppShell";
import { APP_NAV, APP_NAV_END, appNavPlace } from "@/patterns/AppShell/appNav";
import { ListPage, type ListPageProps, type ListPageState } from "@/patterns/ListPage/ListPage";
import { FormPage, type FormPageProps } from "@/patterns/FormPage/FormPage";
import { AccountFlow, type AccountFlowView } from "@/patterns/AccountFlow/AccountFlow";
import { RadioGroup } from "@/ui/RadioGroup/RadioGroup";
import { Link } from "@/ui/Link/Link";
import { LinkList } from "@/ui/LinkList/LinkList";
import { GuidedProcessPage } from "@/patterns/GuidedProcessPage/GuidedProcessPage";
import { GuidedProcess, type GuidedProcessAction, type GuidedProcessPanelProps, type GuidedProcessShade, type GuidedProcessStatus, type GuidedProcessStep } from "@/ui/GuidedProcess/GuidedProcess";
import { RecordPage, type RecordPageLoadingShape } from "@/patterns/RecordPage/RecordPage";
import { Dashboard, type DashboardProps, type DashboardState } from "@/patterns/Dashboard/Dashboard";
import { SettingsPage, type SettingsPageProps } from "@/patterns/SettingsPage/SettingsPage";
import { ListDetail, type ListDetailLayout, type ListDetailLoadingShape } from "@/patterns/ListDetail/ListDetail";
import { ListView, type ListViewItem } from "@/ui/ListView/ListView";
import { Badge } from "@/ui/Badge/Badge";
import { Button } from "@/ui/Button/Button";
import { FilterButton, type FilterButtonProps, type FilterButtonToggle } from "@/ui/FilterButton/FilterButton";
import { Card } from "@/ui/Card/Card";
import { Cell, type CellSize, type CellTreeToggle, type CellAction } from "@/ui/Cell/Cell";
import { ChatComposer, type ChatComposerMode, type ChatComposerProps } from "@/ui/ChatComposer/ChatComposer";
import { ChatComposer as ChatComposerPiece } from "@/ui/ChatComposer/ChatComposer";
import { ChatHeader, type ChatHeaderProps } from "@/ui/ChatHeader/ChatHeader";
import { ChatList, type ChatListProps } from "@/ui/ChatList/ChatList";
import { ChatMessage, type ChatMessageActionId, type ChatMessageProps } from "@/ui/ChatMessage/ChatMessage";
import { Checkbox } from "@/ui/Checkbox/Checkbox";
import { DatePicker } from "@/ui/DatePicker/DatePicker";
import { EmptyState } from "@/ui/EmptyState/EmptyState";
import { ChatWindow, type ChatWindowProps } from "@/patterns/ChatWindow/ChatWindow";
import { Density, type DensityValue } from "@/ui/Density/Density";
import { Drawer, type DrawerProps } from "@/ui/Drawer/Drawer";
import { Dropdown, type DropdownProps } from "@/ui/Dropdown/Dropdown";
import { Form, type FormColumns, type FormLabelPosition, type FormProps } from "@/ui/Form/Form";
import { FormulaEditor, type FormulaEditorProps } from "@/ui/FormulaEditor/FormulaEditor";
import { FormDisplay } from "@/ui/FormDisplay/FormDisplay";
import { Input } from "@/ui/Input/Input";
import { BarChart } from "@/ui/BarChart/BarChart";
import { LineChart } from "@/ui/LineChart/LineChart";
import { PieChart } from "@/ui/PieChart/PieChart";
import { Legend, type LegendProps } from "@/ui/Legend/Legend";
import { Lookup, type LookupRow } from "@/ui/Lookup/Lookup";
import { Modal, type ModalProps } from "@/ui/Modal/Modal";
import { PageHeader } from "@/ui/PageHeader/PageHeader";
import { Meter } from "@/ui/Meter/Meter";
import { Pagination } from "@/ui/Pagination/Pagination";
import { Scoreboard } from "@/ui/Scoreboard/Scoreboard";
import { Section } from "@/ui/Section/Section";
import { Segmented } from "@/ui/Segmented/Segmented";
import { AppNav } from "@/ui/AppNav/AppNav";
import { Select } from "@/ui/Select/Select";
import { Skeleton, type SkeletonProps } from "@/ui/Skeleton/Skeleton";
import { Steps, type StepsProps } from "@/ui/Steps/Steps";
import { Switch } from "@/ui/Switch/Switch";
import { Table, type TableColumn, type TableRow } from "@/ui/Table/Table";
import { DataGrid, type DataGridColumn, type DataGridRow } from "@/ui/DataGrid/DataGrid";
import { Tabs, type TabItem } from "@/ui/Tabs/Tabs";
import { Textarea } from "@/ui/Textarea/Textarea";
import { Toast, type ToastProps } from "@/ui/Toast/Toast";
import { NavTile, type NavTileIntent } from "@/ui/NavTile/NavTile";
import { Timeline } from "@/ui/Timeline/Timeline";
import { Toolbar } from "@/ui/Toolbar/Toolbar";

export type ModalDemoContent = "text" | "form";
export type DrawerDemoContent = "details" | "form" | "blocks";
export type FormDemoContent = "fields" | "sections" | "details" | "rates";

const COUNTRIES = [
  { value: "us", label: "United States" },
  { value: "gb", label: "United Kingdom" },
  { value: "de", label: "Germany" },
  { value: "rs", label: "Serbia" },
];

// Playground harness: the real Form filled with sample kit fields. Save shows what was submitted. Not a kit piece.
// rates: a product's fields and its rate bands, a kit DataGrid passed in as grid.
export function FormDemo({ content = "fields", grid, ...p }: Omit<FormProps, "children" | "sections" | "actions" | "onSubmit"> & { content?: FormDemoContent; grid?: ReactNode }) {
  const [saved, setSaved] = useState("");
  const size = p.variant === "card" ? "sm" : "md";
  const actions = (
    <>
      <Button size={size} onClick={() => setSaved("")}>Cancel</Button>
      <Button size={size} emphasis="strong" intent="brand" type="submit">Save</Button>
    </>
  );
  const onSubmit = (data: FormData) => setSaved(`Saved: ${String(data.get("company") ?? data.get("name"))}`);

  return (
    <div style={{ display: "grid", gap: "var(--space-medium)" }}>
      {content === "details" ? (
        // Read-only rows sit flush as one list. Nothing to edit, so no Cancel or Save.
        <Form {...p}>
          <FormDisplay label="Account ID" value="ACC-2041" />
          <FormDisplay label="Account type" value="Customer" help="Set when the account is created." />
          <FormDisplay label="Billing email" value="billing@acme.com" />
          <FormDisplay label="Payment terms" value="Net 30" />
          <FormDisplay label="Tax ID" />
        </Form>
      ) : content === "rates" ? (
        // A DataGrid spans the row and, with start labels, starts at the section's edge under the title.
        <Form {...p} actions={actions} onSubmit={onSubmit}>
          <Input label="Product" name="name" defaultValue="Sandbox Environment" required />
          <Input label="Product code" name="code" defaultValue="SBX-100" />
          <Select label="Billing period" name="period" options={BILLING_PERIODS} defaultValue="monthly" />
          <Input label="Unit" name="unit" defaultValue="API calls" />
          {grid}
        </Form>
      ) : content === "sections" ? (
        <Form
          {...p}
          actions={actions}
          onSubmit={onSubmit}
          sections={[
            {
              title: "Profile",
              content: (
                <>
                  <Input label="Full name" name="name" defaultValue="Maya Chen" required />
                  <Input label="Email" name="email" type="email" defaultValue="maya@acme.com" />
                </>
              ),
            },
            {
              title: "Notifications",
              content: (
                <>
                  <Switch label="Invoice paid" name="paid" defaultChecked />
                  <Switch label="Payment failed" name="failed" defaultChecked />
                  <Switch label="Weekly summary" name="weekly" />
                </>
              ),
            },
          ]}
        />
      ) : (
        <Form {...p} actions={actions} onSubmit={onSubmit}>
          <Input label="Company" name="company" defaultValue="Acme Inc." required />
          <Input label="Tax ID" name="taxId" placeholder="US-00-0000000" />
          <Input label="Billing email" name="email" type="email" defaultValue="billing@acme.com" hint="Invoices and receipts go here." />
          <Select label="Country" name="country" options={COUNTRIES} defaultValue="us" />
          <Lookup label="Parent account" name="parentAccount" columns={ACCOUNT_LOOKUP_COLUMNS} rows={PARENT_ACCOUNTS} defaultValue="ACC-1001" />
          <Textarea label="Notes" name="notes" size="sm" placeholder="Shown at the bottom of every invoice" />
          <Checkbox label="Send invoices by email" name="sendInvoices" defaultChecked />
        </Form>
      )}
      {saved && <Callout intent="success">{saved}</Callout>}
    </div>
  );
}

const BILLING_PERIODS = [
  { value: "monthly", label: "Monthly" },
  { value: "quarterly", label: "Quarterly" },
  { value: "yearly", label: "Yearly" },
];

// Parent accounts for the Form demo's Lookup field.
const PARENT_ACCOUNTS: LookupRow[] = [
  { id: "ACC-1001", name: "Northwind Holdings", type: "Enterprise", region: "North America", owner: "Maya Chen" },
  { id: "ACC-1002", name: "Globex Corporation", type: "Enterprise", region: "Europe", owner: "Noah Williams" },
  { id: "ACC-1003", name: "Initech Group", type: "Mid-market", region: "North America", owner: "Iris Okafor" },
  { id: "ACC-1004", name: "Umbrella Health", type: "Enterprise", region: "Asia Pacific", owner: "Jordan Lee" },
  { id: "ACC-1005", name: "Stark Logistics", type: "Mid-market", region: "Europe", owner: "Maya Chen" },
];
const ACCOUNT_LOOKUP_COLUMNS: TableColumn[] = [
  { key: "name", header: "Account name" }, { key: "id", header: "ID" }, { key: "type", header: "Type" },
  { key: "region", header: "Region" }, { key: "owner", header: "Owner" },
];

// Playground harness: a kit Button opens the real Modal with sample body content. Not a kit piece.
export function ModalDemo({ content = "text", ...p }: Omit<ModalProps, "open" | "onClose" | "children" | "footer"> & { content?: ModalDemoContent }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const formId = useId();

  // In form mode, Save sits in the Modal footer and submits the Form through its id.
  const footer = (
    <>
      <Button size="sm" onClick={close}>Cancel</Button>
      {content === "form"
        ? <Button size="sm" emphasis="strong" intent="brand" type="submit" form={formId}>Save</Button>
        : <Button size="sm" emphasis="strong" intent="brand" onClick={close}>Done</Button>}
    </>
  );
  const trigger = content === "form" ? "Edit customer" : `Open ${p.size ?? "sm"} modal`;

  return (
    <>
      <Button onClick={() => setOpen(true)}>{trigger}</Button>
      <Modal {...p} open={open} onClose={close} footer={footer}>
        {content === "form" ? (
          <Form id={formId} onSubmit={close}>
            <Input label="Company" name="company" defaultValue="Acme Inc." required />
            <Input label="Billing email" name="email" type="email" defaultValue="billing@acme.com" />
            <Textarea label="Notes" name="notes" size="sm" placeholder="Add a note for your team" />
          </Form>
        ) : (
          <p style={{ margin: 0 }}>Modals hold a short task or extra detail. Press Escape, the ×, or click outside to close.</p>
        )}
      </Modal>
    </>
  );
}

// Playground harness: a kit Button opens the real Drawer with sample details or an edit form. Not a kit piece.
export function DrawerDemo({ content = "details", ...p }: Omit<DrawerProps, "open" | "onClose" | "children" | "footer"> & { content?: DrawerDemoContent }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const formId = useId();

  // Details only read, so the footer just closes; the form's Save submits it through its id.
  const footer = content === "form" ? (
    <>
      <Button size="sm" onClick={close}>Cancel</Button>
      <Button size="sm" emphasis="strong" intent="brand" type="submit" form={formId}>Save</Button>
    </>
  ) : (
    <Button size="sm" onClick={close}>Close</Button>
  );

  return (
    <>
      <Button onClick={() => setOpen(true)}>{`Open ${p.size ?? "narrow"} drawer`}</Button>
      <Drawer {...p} open={open} onClose={close} footer={footer}>
        {content === "form" ? (
          <Form id={formId} onSubmit={close}>
            <Input label="Name" name="name" defaultValue="Maria Anders" required />
            <Input label="Email" name="email" type="email" defaultValue="maria@northwind.com" />
            <Select label="Role" options={[{ value: "billing", label: "Billing contact" }, { value: "admin", label: "Admin" }]} defaultValue="billing" />
            <Textarea label="Notes" name="notes" size="sm" placeholder="Add a note for your team" />
          </Form>
        ) : content === "blocks" ? (
          // Layout blocks measure the drawer: one column in narrow, medium and wide, side by side in extended.
          <div className="layout-stack">
            <Scoreboard items={RECORD_NUMBERS} label="Invoice numbers" />
            <div className="layout-split">
              <Section title="Invoice">
                <FormDisplay label="Invoice" value="INV-1042" />
                <FormDisplay label="Amount" value="$2,500.00" />
              </Section>
              <Section title="Account">
                <FormDisplay label="Account" value="Northwind Traders" />
                <FormDisplay label="Status" value="Pending" />
              </Section>
            </div>
          </div>
        ) : (
          <div>
            <FormDisplay label="Invoice" value="INV-1042" />
            <FormDisplay label="Account" value="Northwind Traders" />
            <FormDisplay label="Amount" value="$2,500.00" />
            <FormDisplay label="Due date" value="30 Sep 2026" />
            <FormDisplay label="Status" value="Pending" />
          </div>
        )}
      </Drawer>
    </>
  );
}

// Playground harness: a kit Button shows the real Toast, as an action would. Its action reopens a note. Not a kit piece.
export function ToastDemo(p: Omit<ToastProps, "open" | "onClose" | "onAction">) {
  const [open, setOpen] = useState(false);
  const [done, setDone] = useState("");
  return (
    <div style={{ display: "grid", justifyItems: "center", gap: "var(--space-xsmall)" }}>
      <Button onClick={() => { setDone(""); setOpen(true); }}>{p.progress !== undefined ? "Show loading toast" : `Show ${p.intent ?? "info"} toast`}</Button>
      {done && <span style={{ fontSize: "var(--font-size-xsmall)", color: "var(--text-neutral)" }}>{done}</span>}
      <Toast {...p} open={open} onClose={() => setOpen(false)} onAction={() => setDone(`${p.actionLabel} picked`)} />
    </div>
  );
}

// Playground harness: the real AppHeader with its account menu wired to local state. Not a kit piece.
export function AppHeaderDemo(p: AppHeaderProps) {
  const [darkMode, setDarkMode] = useState(Boolean(p.darkMode));
  const [density, setDensity] = useState<AppHeaderDensity>(p.density ?? "default");
  const [navOpen, setNavOpen] = useState(Boolean(p.navOpen));
  // assistant in props turns on BP AI; here pressing it flips a local open flag, as the AppShell assistant would.
  const [aiOpen, setAiOpen] = useState(Boolean(p.assistant?.open));
  // onNavToggle="{toggleNav}" in props turns on the menu button; here it flips a local open flag.
  // Dark mode sets the theme on the block around it, so the switch changes what you are looking at.
  return (
    <div data-theme={darkMode ? "dark" : undefined}>
      <AppHeader
        {...p} darkMode={darkMode} onDarkModeChange={setDarkMode} density={density} onDensityChange={setDensity}
        onUserSettings={() => {}} onLogout={() => {}}
        navOpen={navOpen} onNavToggle={p.onNavToggle ? () => setNavOpen((o) => !o) : undefined}
        assistant={p.assistant ? { ...p.assistant, open: aiOpen, onToggle: () => setAiOpen((o) => !o) } : undefined}
      />
    </div>
  );
}

// Playground harness: real kit controls with no size set, so the Density tokens around them decide. Not a kit piece.
export function DensityDemo({ value = "default" }: { value?: DensityValue }) {
  return (
    <Density value={value}>
      <div style={{ display: "grid", gap: "var(--space-medium)", width: 360, maxWidth: "100%" }}>
        <Input label="Company" defaultValue="Acme Inc." />
        <Select label="Country" options={COUNTRIES} defaultValue="us" />
        <Segmented label="View" options={[{ value: "list", label: "List" }, { value: "board", label: "Board" }]} defaultValue="list" />
        <Switch label="Email notifications" defaultChecked />
        <div style={{ display: "flex", gap: "var(--space-xsmall)" }}>
          <Button>Cancel</Button>
          <Button emphasis="strong" intent="brand">Save</Button>
        </div>
      </div>
    </Density>
  );
}

// Playground harness: a kit Button that opens the real AlertDialog. Not a kit piece.
export function AlertDialogDemo(p: Omit<AlertDialogProps, "open" | "onCancel" | "onAction">) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Show dialog</Button>
      <AlertDialog {...p} open={open} onCancel={() => setOpen(false)} onAction={() => setOpen(false)} />
    </>
  );
}

// Playground harness: keeps the real Dropdown's items in state so checkbox and single-choice items respond. Not a kit piece.
export function DropdownMenuDemo(p: DropdownProps) {
  const [items, setItems] = useState(p.items);
  const onSelect = (id: string) =>
    setItems((list) =>
      list.map((e) => {
        if ("divider" in e) return e;
        if (e.checkbox) return e.id === id ? { ...e, selected: !e.selected } : e;
        if (e.selected !== undefined) return { ...e, selected: e.id === id };
        return e;
      }),
    );
  const count = p.trigger === "filter" ? items.filter((e) => !("divider" in e) && e.checkbox && e.selected).length : p.count;
  return <Dropdown {...p} items={items} count={count} onSelect={onSelect} />;
}

// Playground-only Calculate for FormulaEditor: fills sample field values, then works out + - * / and brackets.
// Not a kit formula engine; real screens pass their own onCalculate.
const SAMPLE_FIELDS: Record<string, number> = { Amount: 1250, "Account.Discount": 0.1, "Invoice.Quantity": 3, "Invoice.Total": 1250 };

export function calculate(formula: string): string {
  const src = formula.replace(/\{!([\w.]+)\}/g, (_, id: string) => String(SAMPLE_FIELDS[id] ?? 0));
  if (!/^[\d\s+\-*/().]+$/.test(src)) throw new Error("This preview only calculates numbers, fields and + - * /.");
  let i = 0;
  const skip = () => { while (/\s/.test(src[i] ?? "")) i++; };
  const atom = (): number => {
    skip();
    if (src[i] === "(") { i++; const v = sum(); skip(); if (src[i++] !== ")") throw new Error("A closing ) is missing."); return v; }
    if (src[i] === "-") { i++; return -atom(); }
    const m = /^\d+(\.\d+)?/.exec(src.slice(i));
    if (!m) throw new Error("A number is missing.");
    i += m[0].length;
    return Number(m[0]);
  };
  const product = (): number => {
    let v = atom();
    for (skip(); src[i] === "*" || src[i] === "/"; skip()) { const op = src[i++]; const r = atom(); v = op === "*" ? v * r : v / r; }
    return v;
  };
  const sum = (): number => {
    let v = product();
    for (skip(); src[i] === "+" || src[i] === "-"; skip()) { const op = src[i++]; const r = product(); v = op === "+" ? v + r : v - r; }
    return v;
  };
  const v = sum();
  skip();
  if (i < src.length) throw new Error("There is extra text at the end.");
  return new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 }).format(v);
}

// Playground harness: onToggle="{toggleStatus}" in props turns on the split; here it flips a local on/off.
export function ButtonFilterDemo({ children, toggle, onToggle, ...p }: Omit<FilterButtonProps, "children" | "onToggle"> & { children?: string; onToggle?: unknown }) {
  const [state, setState] = useState<FilterButtonToggle | undefined>(toggle);
  const local = onToggle !== undefined || p.hasDropdown === false;
  return (
    <FilterButton
      {...p} toggle={local ? state : toggle}
      onToggle={local ? () => setState((s) => (s === "on" ? "off" : "on")) : undefined}
    >
      {children || "Status"}
    </FilterButton>
  );
}

// Playground harness for Toolbar: real filter chips (kit Dropdown trigger filter) with their value and on/off in
// local state. Contract props arrive as "{name}" placeholders; each one present turns on that part.
type FilterOption = { id: string; label: string };
const FILTER_SETS: { id: string; label: string; options: FilterOption[]; start?: string }[] = [
  { id: "status", label: "Status", start: "pending", options: [{ id: "pending", label: "Pending" }, { id: "paid", label: "Paid" }, { id: "overdue", label: "Overdue" }] },
  { id: "account", label: "Account Name", options: [{ id: "acme", label: "Acme Inc." }, { id: "globex", label: "Globex" }, { id: "initech", label: "Initech" }] },
  { id: "accountId", label: "Account ID", options: [{ id: "a-1001", label: "A-1001" }, { id: "a-1002", label: "A-1002" }] },
  { id: "period", label: "Period", options: [{ id: "month", label: "This month" }, { id: "last", label: "Last month" }, { id: "quarter", label: "This quarter" }] },
];
const QUICK_LINKS = [{
  heading: "Quick navigation",
  items: ["Salesforce", "Sales Tax", "Sales Team", "Team Sales", "Workgroup Sales", "Acme Inc.", "Globex", "Invoices", "Payments"].map((label) => ({ id: label.toLowerCase().replace(/[^a-z0-9]+/g, "-"), label })),
}];
const START = Object.fromEntries(FILTER_SETS.map((f) => [f.id, f.start]));

export function ToolbarDemo(p: Record<string, unknown>) {
  const [values, setValues] = useState<Record<string, string | undefined>>(START);
  const [off, setOff] = useState<Record<string, boolean>>({});
  const [query, setQuery] = useState("");
  const [effective, setEffective] = useState("2026-05-15");
  const chips = FILTER_SETS.map((f) => {
    const value = values[f.id];
    return (
      <Dropdown
        key={f.id} trigger="filter" size="sm" label={f.label}
        text={f.options.find((o) => o.id === value)?.label}
        toggle={value ? (off[f.id] ? "off" : "on") : undefined}
        onToggle={value ? () => setOff((o) => ({ ...o, [f.id]: !o[f.id] })) : undefined}
        items={f.options.map((o) => ({ ...o, selected: o.id === value }))}
        onSelect={(id) => { setValues((v) => ({ ...v, [f.id]: v[f.id] === id ? undefined : id })); setOff((o) => ({ ...o, [f.id]: false })); }}
      />
    );
  });
  return (
    <Toolbar
      defaultFiltersOpen={Boolean(p.defaultFiltersOpen)}
      filters={p.filters ? <>{chips}</> : undefined}
      onReset={p.onReset ? () => { setValues({}); setOff({}); } : undefined}
      onApply={p.onApply ? () => {} : undefined}
      filterHelp={typeof p.filterHelp === "string" ? p.filterHelp : undefined}
      onSearchChange={p.onSearchChange ? setQuery : undefined}
      searchValue={query}
      searchGroups={p.searchGroups ? QUICK_LINKS : undefined}
      onSearchSelect={() => {}}
      onSearchViewAll={p.onSearchViewAll ? () => {} : undefined}
      views={p.views ? [{ id: "list", label: "List View" }, { id: "board", label: "Board View" }, { id: "calendar", label: "Calendar View" }] : undefined}
      onRefresh={p.onRefresh ? () => {} : undefined}
      moreActions={p.moreActions ? [{ id: "import", label: "Import", icon: "upload" }, { id: "columns", label: "Edit columns", icon: "view_column" }, { divider: true }, { id: "delete", label: "Delete all", icon: "delete", danger: true }] : undefined}
      onMoreSelect={() => {}}
      actions={p.actions ? <><Button size="sm">Export</Button><Button size="sm" emphasis="strong" intent="brand">Create</Button></> : undefined}
      buttons={p.buttons === "subtle" ? "subtle" : undefined}
      field={p.field ? (
        <>
          <DatePicker size="sm" labelPosition="start" label="Effective on" value={effective} onChange={(v) => setEffective(typeof v === "string" ? v : v.start ?? "")} />
          {/* pair: two controls in the one slot, so the example shows the slot spacing them itself. */}
          {p.field === "pair" && <Button size="sm" iconStart="unfold_less">Collapse all</Button>}
        </>
      ) : undefined}
      selectedCount={typeof p.selectedCount === "number" ? p.selectedCount : undefined}
    />
  );
}

// Playground harness: a kit Table whose first column is tree Cells, parent and child accounts that open and close.
// The Table and Cells are the real kit; this only keeps which rows are open. Not a kit piece.
interface AccountNode { id: string; name: string; owner: string; mrr: string; icon?: string; children?: AccountNode[] }
const ACCOUNT_TREE: AccountNode[] = [
  { id: "acme", name: "Acme Holdings", owner: "Maya Chen", mrr: "$48,200", icon: "domain", children: [
    { id: "acme-us", name: "Acme US", owner: "Noah Williams", mrr: "$31,500", icon: "domain", children: [
      { id: "acme-east", name: "Acme East", owner: "Iris Okafor", mrr: "$18,900", icon: "store" },
      { id: "acme-west", name: "Acme West", owner: "Jordan Lee", mrr: "$12,600", icon: "store" },
    ] },
    { id: "acme-eu", name: "Acme EU", owner: "Maya Chen", mrr: "$16,700", icon: "store" },
  ] },
  { id: "globex", name: "Globex", owner: "Jordan Lee", mrr: "$22,400", icon: "domain", children: [
    { id: "globex-retail", name: "Globex Retail", owner: "Iris Okafor", mrr: "$22,400", icon: "store" },
  ] },
  { id: "initech", name: "Initech", owner: "Noah Williams", mrr: "$9,800", icon: "store" },
];

export function CellTreeDemo({ size, checkbox = false, showLines = true, icons = true, treeToggle }: { size?: CellSize; checkbox?: boolean; showLines?: boolean; icons?: boolean; treeToggle?: CellTreeToggle }) {
  const [open, setOpen] = useState<string[]>(["acme", "acme-us"]);
  const rows: { id: string; account: ReactNode; owner: string; mrr: string }[] = [];
  const add = (list: AccountNode[], level: number) => list.forEach((a) => {
    const isOpen = open.includes(a.id);
    rows.push({
      id: a.id, owner: a.owner, mrr: a.mrr,
      account: (
        <Cell
          type="tree" size={size} label={a.name} level={level} checkbox={checkbox} showLines={showLines} treeToggle={treeToggle} icon={icons ? a.icon : undefined}
          expanded={a.children ? isOpen : undefined}
          onExpandedChange={(next) => setOpen((o) => (next ? [...o, a.id] : o.filter((id) => id !== a.id)))}
        />
      ),
    });
    if (a.children && isOpen) add(a.children, level + 1);
  });
  add(ACCOUNT_TREE, 1);
  return (
    <Table
      size={size} caption="Accounts and their sub-accounts"
      columns={[{ key: "account", header: "Account", width: "45%" }, { key: "owner", header: "Owner" }, { key: "mrr", header: "MRR", numeric: true }]}
      rows={rows}
    />
  );
}

// Playground harness: the reference table's cell types in one Table. The table keeps the switches and the open
// popup, so every control works. Not a kit piece.
const SUBSCRIPTIONS = [
  { id: "basic", plan: "Basic", parent: "Acme Inc.", start: "2024-03-12", status: ["Active", "success"], renew: true, seats: 12, contacts: ["Maya Chen", "Noah Williams"], note: "Billed monthly." },
  { id: "pro", plan: "Pro", parent: "Globex", start: "2024-07-01", status: ["Pending", "warning"], renew: false, seats: 1250, contacts: ["Iris Okafor"], note: "Billed yearly in advance. Usage above the plan is billed monthly in arrears at the list price." },
  { id: "legacy", plan: "Legacy", parent: "Initech", start: "2023-11-20", status: ["Discarded", "neutral"], renew: false, seats: 3, contacts: ["Jordan Lee", "Maya Chen", "Ada Jones"], note: "Moved to Pro." },
] as const;
export function CellTypesDemo({ size }: { size?: CellSize }) {
  const [renew, setRenew] = useState<string[]>(SUBSCRIPTIONS.filter((s) => s.renew).map((s) => s.id));
  const [popup, setPopup] = useState<(typeof SUBSCRIPTIONS)[number] | null>(null);
  const rows: TableRow[] = SUBSCRIPTIONS.map((s) => ({
    id: s.id,
    plan: s.plan,
    parent: <Cell type="link" size={size} label={s.parent} href="#" />,
    start: <Cell type="date" size={size} value={s.start} />,
    status: <Cell type="status" size={size} label={s.status[0]} intent={s.status[1]} />,
    renew: <Cell type="switch" size={size} label={`Auto-renew ${s.plan}`} checked={renew.includes(s.id)} onCheckedChange={(on) => setRenew((r) => (on ? [...r, s.id] : r.filter((id) => id !== s.id)))} />,
    seats: <Cell type="number" size={size} value={s.seats} />,
    contacts: <Cell type="popupTrigger" size={size} label={`${s.contacts.length} ${s.contacts.length === 1 ? "contact" : "contacts"}`} onClick={() => setPopup(s)} />,
    note: <Cell type="textBlock" size={size} label={s.note} />,
    usage: <Cell type="redirect" size={size} label={`${s.plan} usage`} href="#" />,
  }));
  return (
    <>
      <Table
        size={size} caption="Subscriptions"
        columns={[
          { key: "plan", header: "Plan", emphasis: true }, { key: "parent", header: "Account" },
          { key: "start", header: "Start" }, { key: "status", header: "Status" }, { key: "renew", header: "Auto-renew" },
          { key: "seats", header: "Seats", alignment: "end" }, { key: "contacts", header: "Contacts" }, { key: "note", header: "Note", width: "320px" },
          { key: "usage", header: "Usage" },
        ]}
        rows={rows}
      />
      <Modal open={popup !== null} title={popup ? `${popup.plan} contacts` : ""} onClose={() => setPopup(null)}>
        <LinkList items={(popup?.contacts ?? []).map((c) => ({ id: c, label: c, href: "#" }))} />
      </Modal>
    </>
  );
}

// Playground harness: kit Skeletons in the layout of real content (a card, a list, a table), each wrapping the content
// it stands for, so turning loading off swaps in the real thing. Not a kit piece.
export type SkeletonDemoLayout = "single" | "card" | "list" | "table";
const PEOPLE = [
  { name: "Maya Chen", email: "maya@acme.com", src: "/faces/maya-chen.jpg" },
  { name: "Noah Williams", email: "noah@acme.com", src: "/faces/noah-williams.jpg" },
  { name: "Iris Okafor", email: "iris@acme.com", src: "/faces/iris-okafor.jpg" },
];
const panel = { display: "grid", gap: "var(--space-small)", padding: "var(--space-medium)", background: "var(--surface-flat)", borderRadius: "var(--radius-medium)", border: "var(--border-width-thin) solid var(--border-neutral-faint)" } as const;
const person = { display: "grid", gridTemplateColumns: "auto 1fr", alignItems: "center", gap: "var(--space-small)" } as const;
const copy = { display: "grid", gap: "var(--space-xxxsmall)", minWidth: 0, fontSize: "var(--font-size-small)" } as const;

export function SkeletonDemo({ layout = "single", ...p }: SkeletonProps & { layout?: SkeletonDemoLayout }) {
  const { loading = true, animation } = p;
  const bone = (props: SkeletonProps, content: ReactNode) => <Skeleton loading={loading} animation={animation} label="" {...props}>{content}</Skeleton>;
  const row = (who: (typeof PEOPLE)[number], first: boolean) => (
    <div key={who.name} style={person}>
      {bone({ shape: "circle", size: "md", label: first ? "Loading people" : "" }, <Avatar name={who.name} src={who.src} size="md" />)}
      <div style={copy}>
        {bone({ size: "sm", width: "40%" }, <strong>{who.name}</strong>)}
        {bone({ size: "sm", width: "60%" }, <span style={{ color: "var(--text-neutral)" }}>{who.email}</span>)}
      </div>
    </div>
  );

  if (layout === "card") {
    return (
      <div style={{ ...panel, width: 320 }}>
        {row(PEOPLE[0], true)}
        {bone({ shape: "rect", height: 96 }, <div style={{ height: 96, borderRadius: "var(--radius-medium)", background: "var(--bg-brand-faint)", display: "grid", placeItems: "center", color: "var(--text-brand)" }}>Q3 revenue up 12%</div>)}
        {bone({ lines: 2, size: "sm" }, <p style={{ margin: 0, fontSize: "var(--font-size-small)" }}>Renewals closed early this quarter, and two new accounts signed annual plans.</p>)}
      </div>
    );
  }
  if (layout === "list") return <div style={{ ...panel, width: 320 }}>{PEOPLE.map((who, i) => row(who, i === 0))}</div>;
  if (layout === "table") {
    // One text line per cell, padded like a Cell, keeps the columns in place while rows load.
    const cell = (text: string, first = false) => (
      <div style={{ padding: "var(--space-small)" }}>{bone({ size: "sm", width: first ? "70%" : "50%", label: first ? "Loading invoices" : "" }, <span style={{ fontSize: "var(--font-size-small)" }}>{text}</span>)}</div>
    );
    const rows = [["INV001", "Paid", "$250.00"], ["INV002", "Pending", "$150.00"], ["INV003", "Unpaid", "$350.00"], ["INV004", "Paid", "$450.00"]]
      .map(([invoice, status, amount], i) => ({ id: invoice, invoice: cell(invoice, i === 0), status: cell(status), amount: cell(amount) }));
    return (
      <div style={{ width: 480 }}>
        <Table size="sm" columns={[{ key: "invoice", header: "Invoice" }, { key: "status", header: "Status" }, { key: "amount", header: "Amount" }]} rows={rows} />
      </div>
    );
  }
  // One Skeleton, wrapping the content it stands for.
  const real = p.shape === "circle"
    ? <Avatar name="Maya Chen" src="/faces/maya-chen.jpg" size={p.size === "sm" ? "sm" : p.size === "lg" ? "lg" : "md"} />
    : p.shape === "rect"
      ? <div style={{ height: 96, borderRadius: "var(--radius-medium)", background: "var(--bg-brand-faint)", display: "grid", placeItems: "center", color: "var(--text-brand)" }}>Chart ready</div>
      : <p style={{ margin: 0 }}>Invoices sync every night at 2 AM. Failed payments retry after three days, then the account owner gets an email.</p>;
  return <div style={{ width: 320 }}><Skeleton {...p}>{real}</Skeleton></div>;
}

// Playground harness: the real Steps walked with Back and Next, and done steps clickable. Not a kit piece.
export function StepperDemo({ current = 1, steps, ...p }: StepsProps) {
  const [at, setAt] = useState(current);
  const [from, setFrom] = useState(current);
  // A new start step from the controls resets the walk.
  if (from !== current) { setFrom(current); setAt(current); }
  const last = steps.length;
  return (
    <div style={{ display: "grid", gap: "var(--space-large)", width: "100%" }}>
      <Steps {...p} steps={steps} current={at} onStepClick={setAt} />
      <div style={{ display: "flex", justifyContent: "center", gap: "var(--space-xsmall)" }}>
        <Button size="sm" disabled={at <= 1} onClick={() => setAt(Math.max(at - 1, 1))}>Back</Button>
        <Button size="sm" emphasis="strong" intent="brand" disabled={at > last} onClick={() => setAt(at + 1)}>{at >= last ? "Finish" : "Next"}</Button>
      </div>
    </div>
  );
}

const PAGE_SECTIONS = [
  { id: "demo-details", label: "Details", body: "Name, owner and the account this record belongs to." },
  { id: "demo-billing", label: "Billing", body: "Terms, the billing day and the invoice the run writes to." },
  { id: "demo-usage", label: "Usage", body: "Metered lines, the rate they are billed at and this period's totals." },
  { id: "demo-history", label: "History", body: "Every change on the record, newest first." },
];

// Playground harness: the real AnchorNav beside a short scrolling page, so the caret follows. Not a kit piece.
export function AnchorNavDemo(p: Omit<AnchorNavProps, "items">) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "220px minmax(0, 1fr)", gap: "var(--space-xlarge)", alignItems: "start" }}>
      <AnchorNav {...p} items={PAGE_SECTIONS.map(({ id, label }) => ({ id, label }))} />
      <div tabIndex={0} role="region" aria-label="Sample page" style={{ height: 260, overflowY: "auto", display: "grid", gap: "var(--space-large)", padding: "var(--space-medium)", background: "var(--surface-flat)", border: "var(--border-width-thin) solid var(--border-neutral-faint)", borderRadius: "var(--radius-large)" }}>
        {PAGE_SECTIONS.map((s) => (
          <section key={s.id} id={s.id} style={{ display: "grid", gap: "var(--space-xsmall)", minHeight: 200 }}>
            <h3 style={{ margin: 0, font: "var(--font-weight-semibold) var(--font-size-regular) / var(--line-height-snug) var(--font-sans)", color: "var(--text-neutral-strong)" }}>{s.label}</h3>
            <p style={{ margin: 0, fontSize: "var(--font-size-small)", lineHeight: "var(--line-height-normal)", color: "var(--text-neutral)" }}>{s.body}</p>
          </section>
        ))}
      </div>
    </div>
  );
}

// Playground harness: the real Legend with its keys wired up, so switching one off shows. Not a kit piece.
export function LegendDemo(p: LegendProps) {
  const [hidden, setHidden] = useState<string[]>([]);
  return <Legend {...p} hidden={hidden} onHiddenChange={setHidden} />;
}

const CHAT_MENU = [
  { id: "edit", label: "Edit message", icon: "edit" },
  { id: "copy", label: "Copy message", icon: "content_copy" },
];
const CHAT_SECTIONS = [
  { id: "reasoning", label: "Reasoning", count: 1, content: "Checked the account list for the last sign-in date, then counted the ones over 90 days." },
  { id: "tools", label: "Tool References", count: 2, content: "bp_entity_schema, bp_entity_schema2" },
];
const CHAT_SUGGESTIONS = [
  { id: "new", label: "Create a new account" },
  { id: "trends", label: "Show revenue trends across accounts" },
  { id: "more", label: "View more suggestions" },
];

// Playground harness: a short conversation with the real ChatMessage, so votes and menus work. Not a kit piece.
export function ChatMessageDemo(p: Omit<ChatMessageProps, "author">) {
  const [vote, setVote] = useState<ChatMessageActionId[]>([]);
  const [said, setSaid] = useState("");
  const act = (a: ChatMessageActionId) => {
    if (a === "up" || a === "down") setVote(vote.includes(a) ? [] : [a]);
    setSaid(a === "copy" ? "Copied" : a === "share" ? "Shared" : a === "speak" ? "Reading aloud" : a === "up" ? "Marked good work" : "Marked needs work");
  };
  return (
    <div style={{ display: "grid", gap: "var(--space-large)", width: "100%", maxWidth: 460 }}>
      <ChatMessage author="user" text="How many accounts are inactive?" person={{ name: "Ana Petrovic" }} menu={CHAT_MENU} onMenuSelect={(id) => setSaid(id === "edit" ? "Editing the message" : "Copied the message")} />
      <ChatMessage
        {...p} author="assistant"
        text="42 accounts have had no activity for 90 days or more. Most sit on the Standard plan, and 11 of them still have an open balance."
        sections={CHAT_SECTIONS} suggestions={CHAT_SUGGESTIONS} pressed={vote} onAction={act} onSuggestion={(_, labelText) => setSaid(`Asked: ${labelText}`)}
      />
      {said && <p style={{ margin: 0, fontSize: "var(--font-size-xsmall)", color: "var(--text-neutral)" }}>{said}</p>}
    </div>
  );
}

// Playground harness: the real FormulaEditor with a stand-in for the screen that would open the assistant, so the
// AI assistant button toggles the way it does in a product. Not a kit piece.
export function FormulaEditorDemo({ assist, ...p }: FormulaEditorProps & { assist?: boolean }) {
  const [open, setOpen] = useState(false);
  if (!assist) return <FormulaEditor {...p} />;
  return (
    <div style={{ display: "grid", gap: "var(--space-small)" }}>
      <FormulaEditor {...p} aiActive={open} onAiAssist={() => setOpen(!open)} />
      <p style={{ margin: 0, fontSize: "var(--font-size-xsmall)", color: "var(--text-neutral)" }}>
        {open ? `Assistant open, with ${p.label} attached. A screen opens the kit ChatWindow here.` : "Ask the assistant for a formula instead of writing one."}
      </p>
    </div>
  );
}

const ASK_HINTS = ["Ask questions", "Analyze data", "Build dashboards", "Create reports", "Develop widgets"];
const ADD_MENU = [
  { id: "file", label: "Add file or image", icon: "attach_file" },
  { id: "playbook", label: "Run playbook", icon: "play_arrow" },
];

// Playground harness: the real ChatComposer wired up, so sending, attachments and the switches work. Not a kit piece.
export function ChatComposerDemo({ selecting: askSelecting, dictating: askDictating, mode: askMode, scopeLabel, ...p }: ChatComposerProps) {
  const [scoping, setScoping] = useState(true);
  const [files, setFiles] = useState([{ id: "raw", label: "Raw-Data.xls" }, { id: "photo", label: "Photo1.jpg" }]);
  const [selecting, setSelecting] = useState(Boolean(askSelecting));
  const [dictating, setDictating] = useState(Boolean(askDictating));
  const [mode, setMode] = useState<ChatComposerMode>(askMode ?? "quick");
  const [sent, setSent] = useState<string[]>([]);
  // The control panel sets the switches; pressing them in the box then carries on from there.
  const [from, setFrom] = useState({ askSelecting, askDictating, askMode, scopeLabel });
  if (from.askSelecting !== askSelecting || from.askDictating !== askDictating || from.askMode !== askMode || from.scopeLabel !== scopeLabel) {
    setFrom({ askSelecting, askDictating, askMode, scopeLabel });
    setScoping(true);
    setSelecting(Boolean(askSelecting));
    setDictating(Boolean(askDictating));
    setMode(askMode ?? "quick");
  }
  return (
    <div style={{ display: "grid", gap: "var(--space-small)", width: "100%", maxWidth: 460 }}>
      {sent.map((t, i) => (
        <p key={i} style={{ margin: 0, fontSize: "var(--font-size-xsmall)", color: "var(--text-neutral)" }}>{`Sent: ${t}`}</p>
      ))}
      <ChatComposer
        {...p} scopeLabel={scoping ? scopeLabel : undefined} onScopeClose={() => setScoping(false)}
        hints={ASK_HINTS} addMenu={ADD_MENU} attachments={files} onAttachmentRemove={(id) => setFiles(files.filter((f) => f.id !== id))}
        selecting={selecting} onSelectingChange={setSelecting} dictating={dictating} onDictatingChange={setDictating}
        mode={mode} onModeChange={setMode} onSend={(text) => setSent([...sent, text].slice(-3))}
        onAdd={(id) => setFiles([...files, { id: `${id}-${files.length}`, label: id === "playbook" ? "Monthly close" : "New-file.csv" }])}
      />
    </div>
  );
}

const CHAT_ROW_MENU = [
  { id: "pin", label: "Pin", icon: "push_pin" },
  { id: "rename", label: "Rename", icon: "edit" },
  { id: "delete", label: "Delete", icon: "delete", danger: true },
];
const PINNED_MENU = [{ ...CHAT_ROW_MENU[0], id: "unpin", label: "Unpin" }, CHAT_ROW_MENU[1], CHAT_ROW_MENU[2]];
export const CHAT_GROUPS = [
  {
    id: "pinned", label: "Pinned Chats",
    items: [
      { id: "unpaid", label: "What invoices have not been paid", menu: PINNED_MENU },
      { id: "renew", label: "What customers renew in 30 days", menu: PINNED_MENU },
      { id: "failed", label: "List customers with failed payments", menu: PINNED_MENU },
    ],
  },
  {
    id: "recent", label: "Recent Chats",
    items: [
      { id: "revenue", label: "How much is our total revenue", menu: CHAT_ROW_MENU },
      { id: "invoice", label: "Create a $3450 invoice for Acme Corp", menu: CHAT_ROW_MENU },
      { id: "reminders", label: "Send reminders on overdue invoices", menu: CHAT_ROW_MENU },
      { id: "delinquent", label: "List all delinquent accounts", menu: CHAT_ROW_MENU },
    ],
  },
];
export const PLAYBOOK_ITEMS = [
  { id: "entity", label: "Create Entity", icon: "play_circle" },
  { id: "field", label: "Create Entity Field", icon: "play_circle" },
  { id: "coupling", label: "Coupling Account & Billing Profile", icon: "play_circle" },
  { id: "template", label: "Editing Invoice Template", icon: "play_circle" },
  { id: "action", label: "Setup Workflow Action", icon: "play_circle" },
  { id: "rule", label: "Setup Workflow Rule", icon: "play_circle" },
  { id: "custom", label: "Custom User Playbook", icon: "play_circle", menu: [{ id: "edit", label: "Edit", icon: "edit" }, { id: "delete", label: "Delete", icon: "delete", danger: true }] },
];

// Playground harness: the real ChatList with the open row and its menus wired up. Not a kit piece.
export function ChatListDemo(p: ChatListProps) {
  const [open, setOpen] = useState(p.groups ? "unpaid" : "entity");
  const [said, setSaid] = useState("");
  return (
    <div style={{ display: "grid", gap: "var(--space-xsmall)", width: 340 }}>
      <div style={{ height: 420, border: "var(--border-width-thin) solid var(--border-neutral-subtle)", borderRadius: "var(--radius-medium)", overflow: "hidden" }}>
        <ChatList
          {...p} selected={open} onSelect={(id) => { setOpen(id); setSaid(`Opened ${id}`); }}
          onItemMenuSelect={(itemId, actionId) => setSaid(`${actionId} on ${itemId}`)}
          onCreate={() => setSaid("Started a new one")} onClose={() => setSaid("Closed the panel")}
          more={p.groups ? { label: "View chats older than 30 days", onClick: () => setSaid("Looked further back") } : undefined}
        />
      </div>
      {said && <p style={{ margin: 0, fontSize: "var(--font-size-xsmall)", color: "var(--text-neutral)" }}>{said}</p>}
    </div>
  );
}

// Playground harness: the real ChatHeader with Plan Mode and full screen wired up. Not a kit piece.
export function ChatHeaderDemo(p: ChatHeaderProps) {
  const [plan, setPlan] = useState(Boolean(p.planMode));
  const [full, setFull] = useState(Boolean(p.expanded));
  const [said, setSaid] = useState("");
  const [from, setFrom] = useState({ planMode: p.planMode, expanded: p.expanded });
  if (from.planMode !== p.planMode || from.expanded !== p.expanded) {
    setFrom({ planMode: p.planMode, expanded: p.expanded });
    setPlan(Boolean(p.planMode));
    setFull(Boolean(p.expanded));
  }
  return (
    <div style={{ display: "grid", gap: "var(--space-xsmall)", width: "100%", maxWidth: 460 }}>
      <ChatHeader
        {...p} planMode={plan} onPlanModeChange={setPlan} expanded={full} onExpandedChange={setFull}
        onNewChat={() => setSaid("Started a new chat")} onClose={() => setSaid("Closed the assistant")}
        onMenuSelect={(id) => setSaid(id === "planMode" ? "Switched Plan Mode" : `Opened ${id}`)}
      />
      {said && <p style={{ margin: 0, fontSize: "var(--font-size-xsmall)", color: "var(--text-neutral)" }}>{said}</p>}
    </div>
  );
}

const START_SUGGESTIONS = [
  { id: "learn", label: "Learn about the assistant" },
  { id: "dashboard", label: "Build a dashboard" },
  { id: "records", label: "Create or update records" },
  { id: "draft", label: "Draft document" },
  { id: "overview", label: "Review recent message overview" },
  { id: "trends", label: "Review message volume trends" },
  { id: "more", label: "View more suggestions" },
];

// Whatever page the assistant is opened from: the scope row takes its name, or is gone when there is none.
const SCOPE_PAGES: Record<string, string | undefined> = {
  accounts: "Accounts page",
  product: "Product page",
  invoice: "Invoice page",
  none: undefined,
};

// Playground harness: the ChatWindow pattern driven like a screen would drive it. Not a kit piece.
export function ChatWindowDemo({ started = false, page = "accounts", size: asked = "panel", ...p }: Omit<ChatWindowProps, "composer"> & { started?: boolean; page?: string }) {
  const [turns, setTurns] = useState<{ id: string; author: "user" | "assistant"; text: string }[]>(
    started ? [{ id: "q1", author: "user", text: "How many accounts are inactive?" }, { id: "a1", author: "assistant", text: "42 accounts have had no activity for 90 days or more." }] : [],
  );
  const [view, setView] = useState<"chat" | "chats" | "playbooks">("chat");
  const [notice, setNotice] = useState(true);
  const [plan, setPlan] = useState(false);
  const [scoping, setScoping] = useState(true);
  // A new chat opens on the magnifier art; the first opening of the assistant on the AI chip.
  const [freshChat, setFreshChat] = useState(false);
  // The screen owns the size, so the full-screen button in the header works like it does on its own.
  const [size, setSize] = useState(asked);
  const [from, setFrom] = useState({ started, asked, page });
  if (from.started !== started || from.asked !== asked || from.page !== page) {
    setFrom({ started, asked, page });
    setSize(asked);
    setScoping(true);
    setFreshChat(false);
    setTurns(started ? [{ id: "q1", author: "user", text: "How many accounts are inactive?" }, { id: "a1", author: "assistant", text: "42 accounts have had no activity for 90 days or more." }] : []);
  }
  const ask = (text: string) => setTurns((old) => [
    ...old,
    { id: `q${old.length}`, author: "user" as const, text },
    { id: `a${old.length}`, author: "assistant" as const, text: "Here is what I found. 42 accounts have had no activity for 90 days or more." },
  ]);
  return (
    // Tall enough to show the whole window, the way it stands beside a real screen (Figma panel 411 x 1044).
    <div style={{ height: 800, display: "flex", justifyContent: "center", background: "var(--bg-neutral-subtle)" }}>
      <ChatWindow
        {...p}
        size={size} expanded={size === "full"} onExpandedChange={(full) => setSize(full ? "full" : "panel")}
        title="Assistant" chatsCount={7} playbooksCount={9} planMode={plan} onPlanModeChange={setPlan}
        onNewChat={() => { setTurns([]); setView("chat"); setFreshChat(true); }} onClose={() => setView("chat")}
        onMenuSelect={(id) => { if (id === "chats" || id === "playbooks") setView(view === id ? "chat" : id); }}
        notice={notice ? "AI can make mistakes, verify important information." : undefined}
        onNoticeDismiss={() => setNotice(false)}
        panelOpen={view !== "chat"}
        panel={
          <ChatList
            title={view === "playbooks" ? "Playbooks" : "Chats"}
            groups={view === "playbooks" ? undefined : CHAT_GROUPS}
            items={view === "playbooks" ? PLAYBOOK_ITEMS : undefined}
            onClose={() => setView("chat")} onCreate={() => setView("chat")}
            more={view === "playbooks" ? undefined : { label: "View chats older than 30 days" }}
          />
        }
        starters={START_SUGGESTIONS} onStarter={(_, label) => ask(label)}
        art={freshChat ? "chat-search" : "ai-chip"} artAnimated={freshChat}
        // The scope row names whatever page the person is on, and is gone on a page with nothing to scope to.
        composer={<ChatComposerPiece scopeLabel={scoping ? SCOPE_PAGES[page] : undefined} onScopeClose={() => setScoping(false)} defaultScoped hints={ASK_HINTS} addMenu={ADD_MENU} onSend={ask} />}
      >
        {turns.length > 0 ? turns.map((t) => <ChatMessage key={t.id} author={t.author} text={t.text} person={{ name: "Ana Petrovic" }} />) : null}
      </ChatWindow>
    </div>
  );
}

// Sample screens for the AppShell harness pass the kit's full app nav (src/patterns/AppShell/appNav.ts), like any screen.

const SHELL_SCORES = [
  { id: "open", title: "Open invoices", metric: "1,284", trend: { value: "4.2", unit: "%", status: "success" as const, direction: "up" as const } },
  // One card carries a badge and one a sparkline, so both show beside the plain ones.
  { id: "overdue", title: "Overdue", metric: "312", badge: "Needs review", trend: { value: "1.8", unit: "%", status: "danger" as const, direction: "up" as const } },
  {
    id: "collected", title: "Collected", metric: "$4.1M", metadata: "Last 30 days",
    trend: { value: "6.5", unit: "%", status: "success" as const, direction: "up" as const },
    chart: { points: [12, 18, 15, 24, 22, 31, 29, 38], status: "success" as const, area: true },
  },
  { id: "disputed", title: "Disputed", metric: "48", trend: { value: "0.4", unit: "%", status: "success" as const, direction: "down" as const } },
  { id: "credits", title: "Credit memos", metric: "$212K", trend: { value: "2.1", unit: "%", status: "neutral" as const, direction: "none" as const } },
  { id: "dso", title: "Days sales outstanding", metric: "41", metadata: "Target 38", trend: { value: "3", unit: "days", status: "danger" as const, direction: "up" as const } },
];
const SHELL_COLUMNS: TableColumn[] = [
  { key: "id", header: "Invoice", emphasis: true }, { key: "account", header: "Account" }, { key: "due", header: "Due" },
  { key: "amount", header: "Amount", numeric: true }, { key: "actions", header: "", alignment: "end", width: "96px" },
];
// An invoice's own actions, the same in every view: the two it is used for as icon buttons, the rest behind More.
const INVOICE_ACTIONS = [
  { id: "send", label: "Send", icon: "send" },
  { id: "download", label: "Download PDF", icon: "download" },
];
const INVOICE_MENU = [
  { id: "view", label: "View invoice", icon: "open_in_new" },
  { id: "payment", label: "Record payment", icon: "payments" },
  { id: "duplicate", label: "Duplicate", icon: "content_copy" },
  { id: "credit", label: "Credit memo", icon: "receipt_long" },
  { id: "void", label: "Void", icon: "block", danger: true },
];
// Table View and List View on the ListPage keep every action in the More menu; Card View keeps its buttons.
const INVOICE_ALL_MENU = [...INVOICE_ACTIONS, ...INVOICE_MENU];
const menuActions = (
  <Cell
    type="actionIcons" alignment="end"
    menu={INVOICE_ALL_MENU.map(({ label, icon, ...a }): CellAction => ("danger" in a && a.danger ? { label, icon, emphasis: "strong", intent: "danger" } : { label, icon }))}
  />
);
const rowActions = (
  <Cell
    type="actionIcons" alignment="end"
    actions={INVOICE_ACTIONS.map(({ label, icon }) => ({ label, icon }))}
    menu={INVOICE_MENU.map(({ label, icon, danger }): CellAction => (danger ? { label, icon, emphasis: "strong", intent: "danger" } : { label, icon }))}
  />
);
const SHELL_ROWS: TableRow[] = [
  { id: "INV-4471", account: "Northwind Holdings", due: "12 Sep 2026", amount: "$18,400.00", actions: rowActions },
  { id: "INV-4472", account: "Globex Corporation", due: "14 Sep 2026", amount: "$7,250.00", actions: rowActions },
  { id: "INV-4473", account: "Initech Group", due: "18 Sep 2026", amount: "$2,980.00", actions: rowActions },
  { id: "INV-4474", account: "Umbrella Health", due: "21 Sep 2026", amount: "$44,120.00", actions: rowActions },
];

// What the bar carries on a product screen: recent records in the search, the scopes it can search in,
// and the three utility buttons.
const SHELL_SEARCH = [
  {
    heading: "Recent",
    items: [
      { id: "r1", label: "Acme Inc. \u2014 renewal quote", icon: "description" },
      { id: "r2", label: "Premium support plan", icon: "radio_button_unchecked" },
      { id: "r3", label: "Q3 revenue report", icon: "bar_chart" },
      { id: "r4", label: "INV-1042", icon: "description" },
    ],
  },
];
const SHELL_SEARCH_SCOPES = [
  { value: "products", label: "Products" },
  { value: "accounts", label: "Accounts" },
  { value: "invoices", label: "Invoices" },
];
// The kit header's standard icons: Notifications with its unread count, Help and Feedback (three at most).
const SHELL_HEADER_ACTIONS = [
  { id: "notifications", label: "Notifications", icon: "notifications", count: 3 },
  { id: "help", label: "Help", icon: "help" },
  { id: "feedback", label: "Feedback", icon: "chat_info" },
];

// Playground harness: the AppShell pattern driven like a screen would drive it. Not a kit piece.
// How wide the preview box is, so the frame can be watched answering to its own width.
const STAGE_WIDTHS: Record<string, number | undefined> = { desktop: undefined, laptop: 1024, tablet: 768, phone: 390 };
// Big screens for record and form views: 1920 is 40% of users, 2560 and 3008 the widest seen.
const SCREEN_WIDTHS: Record<string, number | undefined> = { "1920": 1920, "2560": 2560, "3008": 3008 };

// Playground harness, not a kit piece: the app frame at a stage width, the way the other pattern demos show it. A
// big-screen stage lays the frame out at that screen's true width and 16:9 height, then scales it down to fit the
// catalog, so the columns and the empty space past them show in their real proportions on any monitor.
function StageFrame({ stage, dark, children }: { stage: string; dark: boolean; children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const [room, setRoom] = useState(0);
  const screen = SCREEN_WIDTHS[stage];
  useEffect(() => {
    const el = box.current;
    if (!screen || !el) return;
    const watch = new ResizeObserver(([entry]) => setRoom(entry.contentRect.width));
    watch.observe(el);
    return () => watch.disconnect();
  }, [screen]);
  const frame: CSSProperties = {
    border: "var(--border-width-thin) solid var(--border-neutral-subtle)", borderRadius: "var(--radius-medium)", overflow: "hidden",
  };
  if (!screen) {
    return (
      <div data-theme={dark ? "dark" : undefined} style={{ ...frame, height: 900, width: STAGE_WIDTHS[stage] ?? "100%", maxWidth: "100%", marginInline: "auto" }}>
        {children}
      </div>
    );
  }
  const tall = Math.round((screen * 9) / 16);
  const scale = room ? Math.min(1, room / screen) : 0;
  return (
    <div ref={box} style={{ width: "100%", height: tall * scale }}>
      <div
        data-theme={dark ? "dark" : undefined}
        style={{ ...frame, width: screen, height: tall, transform: `scale(${scale})`, transformOrigin: "0 0", visibility: scale ? undefined : "hidden" }}
      >
        {children}
      </div>
    </div>
  );
}

export function AppShellDemo({ assistant = false, stage = "desktop", navOpen: navOpenProp, ...p }: Omit<AppShellProps, "children" | "assistant"> & { assistant?: boolean; stage?: string }) {
  const bootNavFill = useBootNavFill();
  // The rail starts open, at 170px, the way the Cobalt screens draw it; on a phone-width stage the nav is a
  // drawer over the page, so there it starts away. The screen owns the boolean, so the menu button still
  // collapses it, and the catalog's own Nav open switch moves it like any other control.
  const [navOpen, setNavOpen] = useState(navOpenProp ?? stage !== "phone");
  const [fromNav, setFromNav] = useState(navOpenProp);
  if (fromNav !== navOpenProp) { setFromNav(navOpenProp); setNavOpen(navOpenProp ?? stage !== "phone"); }
  const [section, setSection] = useState("billing-invoices");
  const [scope, setScope] = useState("invoices");
  const [notice, setNotice] = useState(true);
  const [scoping, setScoping] = useState(true);
  const [dark, setDark] = useState(false);
  const [density, setDensity] = useState<AppHeaderDensity>("default");
  const [chatOpen, setChatOpen] = useState(assistant);
  // The screen holds whether the top of the page has scrolled away; the frame only reports the crossing.
  const [compact, setCompact] = useState(false);
  const [turns, setTurns] = useState<{ id: string; author: "user" | "assistant"; text: string }[]>([]);
  const [from, setFrom] = useState(assistant);
  if (from !== assistant) { setFrom(assistant); setChatOpen(assistant); }
  // The screen owns the assistant's size, so its full-screen button and the Assistant size control both work.
  const [chatSize, setChatSize] = useState(p.assistantSize ?? "panel");
  const [fromSize, setFromSize] = useState(p.assistantSize);
  if (fromSize !== p.assistantSize) { setFromSize(p.assistantSize); setChatSize(p.assistantSize ?? "panel"); }
  const ask = (text: string) => setTurns((old) => [
    ...old,
    { id: `q${old.length}`, author: "user" as const, text },
    { id: `a${old.length}`, author: "assistant" as const, text: "312 invoices are overdue, worth $1.2M in total." },
  ]);

  return (
    // Tall enough for the whole frame: the bar, the nav down to its end items, the page and the assistant.
    // The box narrows with the Stage control, and the frame answers to the box, not to the window.
    <div
      data-theme={dark ? "dark" : undefined}
      style={{
        height: 900, width: STAGE_WIDTHS[stage] ?? "100%", maxWidth: "100%", marginInline: "auto",
        border: "var(--border-width-thin) solid var(--border-neutral-subtle)", borderRadius: "var(--radius-medium)", overflow: "hidden",
      }}
    >
      <AppShell
        {...p}
        header={
          <AppHeader
            navOpen={navOpen} onNavToggle={() => setNavOpen((o) => !o)}
            environment="UAT-2" environmentIntent="success"
            searchShortcut="Ctrl+K" searchGroups={SHELL_SEARCH} searchVariant="list" searchIconStyle="tile"
            searchScopes={SHELL_SEARCH_SCOPES} searchScope={scope} onSearchScopeChange={setScope}
            onSearchSelect={() => {}}
            assistant={{ open: chatOpen, onToggle: () => setChatOpen((o) => !o) }}
            actions={SHELL_HEADER_ACTIONS} onAction={() => {}}
            user={{ name: "Ana Petrovic" }} company={{ name: "Northwind Holdings" }}
            darkMode={dark} onDarkModeChange={setDark}
            density={density} onDensityChange={setDensity}
            onUserSettings={() => {}} onLogout={() => {}}
          />
        }
        nav={<AppNav items={APP_NAV} endItems={APP_NAV_END} current={section} onNavigate={setSection} expanded={navOpen} loadingFill={bootNavFill} />}
        navOpen={navOpen} onNavClose={() => setNavOpen(false)}
        onPageHeaderStick={setCompact}
        pageHeader={
          <PageHeader
            title="Invoices" breadcrumbs={[{ label: "Home", href: "#" }, { label: "Billing", href: "#" }]}
            sticky={compact}
            actions={
              <>
                <Button size="sm" emphasis="strong" intent="brand">New invoice</Button>
              </>
            }
          />
        }
        assistantOpen={chatOpen}
        assistantSize={chatSize}
        assistant={
          <ChatWindow
            title="Assistant" chatsCount={7} onClose={() => setChatOpen(false)} onNewChat={() => setTurns([])}
            size={chatSize} expanded={chatSize === "full"} onExpandedChange={(full) => setChatSize(full ? "full" : "panel")}
            // Opened from the page's button, the caret goes straight into the box; open from the start, the page keeps focus.
            autoFocus={!assistant}
            notice={notice ? "AI can make mistakes, verify important information." : undefined}
            onNoticeDismiss={() => setNotice(false)}
            starters={START_SUGGESTIONS} onStarter={(_, label) => ask(label)}
            composer={
              <ChatComposerPiece
                scopeLabel={scoping ? "Invoices page" : undefined} onScopeClose={() => setScoping(false)}
                defaultScoped hints={ASK_HINTS} addMenu={ADD_MENU} onSend={ask}
              />
            }
          >
            {turns.length > 0 ? turns.map((t) => <ChatMessage key={t.id} author={t.author} text={t.text} person={{ name: "Ana Petrovic" }} />) : null}
          </ChatWindow>
        }
      >
        <Section title="Summary" collapsible>
          <Scoreboard items={SHELL_SCORES} selectable defaultSelected="overdue" scroll label="Billing summary" />
        </Section>
        <Section title="Invoices" collapsible actions={<Button size="sm" iconStart="download">Export</Button>}>
          <Table columns={SHELL_COLUMNS} rows={SHELL_ROWS} />
        </Section>
        {/* Enough page to scroll, so the page header can be watched staying at the top and shrinking. */}
        <Section title="Billing settings" collapsible>
          <Form columns={2} labelPosition="start">{recordRows(BILLING_FIELDS)}</Form>
        </Section>
      </AppShell>
    </div>
  );
}

// Playground harness: the ListPage pattern driven like a screen would drive it. Not a kit piece.
// A longer invoice list, so the pages and the ticked-row bar have something to work on.
// The records behind every view: the table, the list and the cards all read from these.
const LIST_RECORDS = Array.from({ length: 12 }, (_, i) => {
  const accounts = ["Northwind Holdings", "Globex Corporation", "Initech Group", "Umbrella Health", "Stark Logistics"];
  const paid = ["Paid", "Partially paid", "Unpaid"][i % 3];
  return {
    id: `INV-44${71 + i}`,
    account: accounts[i % accounts.length],
    paid,
    active: i % 4 !== 3,
    due: `${12 + i} Sep 2026`,
    amount: `$${(2_980 + i * 1_450).toLocaleString("en-US")}.00`,
  };
});
const LIST_PAID: Record<string, string> = Object.fromEntries(LIST_RECORDS.map((r) => [r.id, r.paid]));
const paidIntent = (paid: string) => (paid === "Paid" ? "success" : paid === "Unpaid" ? "danger" : "warning");
const LIST_ROWS: TableRow[] = LIST_RECORDS.map((r) => ({
  id: r.id,
  account: r.account,
  status: <Cell type="badge" intent={paidIntent(r.paid)} label={r.paid} />,
  due: r.due,
  amount: r.amount,
  actions: menuActions,
}));
// List View: the same records as kit ListView rows. The account leads with its avatar, the invoice number,
// due date and amount under it, and how it is paid as the badge; every action is in the More menu, as in the table.
const listViewItem = (r: (typeof LIST_RECORDS)[number]): ListViewItem => ({
  id: r.id, primary: r.account, secondary: `${r.id} \u00b7 Due ${r.due} \u00b7 ${r.amount}`, avatar: r.account,
  badge: r.paid, badgeIntent: paidIntent(r.paid), menu: INVOICE_ALL_MENU,
});
// The same records as a kit DataGrid, for a list whose rows people edit in place: how each invoice is paid is a
// select, the due date a date cell and the amount a number. Shown when the catalog's Rows as control is DataGrid.
const LIST_GRID_COLUMNS: DataGridColumn[] = [
  { key: "id", header: "Invoice", readOnly: true }, { key: "account", header: "Account" },
  { key: "paid", header: "Status", type: "select", width: "180px", options: ["Paid", "Partially paid", "Unpaid"].map((p) => ({ value: p, label: p })) },
  { key: "due", header: "Due" }, { key: "amount", header: "Amount", type: "number" },
];
const LIST_GRID_ROWS: DataGridRow[] = LIST_RECORDS.map((r) => ({ id: r.id, account: r.account, paid: r.paid, due: r.due, amount: r.amount }));
const LIST_COLUMNS: TableColumn[] = [
  { key: "id", header: "Invoice", emphasis: true }, { key: "account", header: "Account" }, { key: "status", header: "Status" },
  { key: "due", header: "Due" }, { key: "amount", header: "Amount", numeric: true },
  // One More button, so the column is only as wide as it.
  { key: "actions", header: "", alignment: "end", width: "56px" },
];

export function ListPageDemo({ state = "ready", shell = false, stage = "desktop", rowsAs = "table", ...p }: Omit<ListPageProps, "children"> & { state?: ListPageState; shell?: boolean; stage?: string; rowsAs?: "table" | "datagrid" }) {
  const bootNavFill = useBootNavFill();
  // The rail starts open, at 170px, the way the Cobalt screens draw it; on a phone-width stage the nav is a
  // drawer over the page, so there it starts away.
  const [navOpen, setNavOpen] = useState(stage !== "phone");
  const [section, setSection] = useState("billing-invoices");
  const [dark, setDark] = useState(false);
  const [density, setDensity] = useState<AppHeaderDensity>("default");
  const [values, setValues] = useState<Record<string, string | undefined>>(START);
  const [off, setOff] = useState<Record<string, boolean>>({});
  const [query, setQuery] = useState("");
  const [view, setView] = useState("table");
  const [picked, setPicked] = useState<string[]>([]);
  const [page, setPage] = useState(1);
  const [size, setSize] = useState(10);
  const [gridRows, setGridRows] = useState(LIST_GRID_ROWS);
  // The control panel sets the state; clearing the ticks and the page then carries on from there.
  const [from, setFrom] = useState(state);
  if (from !== state) { setFrom(state); setPicked([]); setPage(1); }

  const chips = FILTER_SETS.map((f) => {
    const value = values[f.id];
    return (
      <Dropdown
        key={f.id} trigger="filter" size="sm" label={f.label}
        text={f.options.find((o) => o.id === value)?.label}
        toggle={value ? (off[f.id] ? "off" : "on") : undefined}
        onToggle={value ? () => setOff((o) => ({ ...o, [f.id]: !o[f.id] })) : undefined}
        items={f.options.map((o) => ({ ...o, selected: o.id === value }))}
        onSelect={(id) => { setValues((v) => ({ ...v, [f.id]: v[f.id] === id ? undefined : id })); setOff((o) => ({ ...o, [f.id]: false })); }}
      />
    );
  });
  const shown = LIST_ROWS.filter((r) => String(r.id).toLowerCase().includes(query.toLowerCase()));
  const start = (page - 1) * size;

  const list = (
    <ListPage
      {...p}
      state={state}
      label="Invoices"
      toolbar={
        <Toolbar
          loading={state === "loading"}
          label="Invoices" filters={<>{chips}</>} filterCount={FILTER_SETS.filter((f) => values[f.id] && !off[f.id]).length}
          onReset={() => { setValues({}); setOff({}); }} onApply={() => {}}
          searchValue={query} onSearchChange={setQuery} searchPlaceholder="Search invoices"
          views={[{ id: "table", label: "Table View" }, { id: "list", label: "List View" }, { id: "card", label: "Card View" }]}
          view={view} onViewChange={setView} onRefresh={() => {}}
          moreActions={[{ id: "import", label: "Import", icon: "upload" }, { id: "export", label: "Export all", icon: "download" }]} onMoreSelect={() => {}}
          actions={<Button size="sm" emphasis="strong" intent="brand" iconStart="add">New invoice</Button>}
        />
      }
      bulk={
        picked.length > 0 ? (
          <>
            <strong style={{ fontSize: "var(--font-size-small)" }}>{`${picked.length} selected`}</strong>
            <Button size="sm" iconStart="send">Send</Button>
            <Button size="sm" iconStart="download">Download</Button>
            <Button size="sm" emphasis="strong" intent="danger" iconStart="block">Void</Button>
            <span style={{ marginInlineStart: "auto" }}>
              <Button size="sm" emphasis="minimal" onClick={() => setPicked([])}>Clear</Button>
            </span>
          </>
        ) : undefined
      }
      pagination={
        <Pagination
          total={shown.length} page={page} onPageChange={setPage}
          pageSize={size} onPageSizeChange={(next) => { setSize(next); setPage(1); }} label="Invoices"
        />
      }
      empty={<EmptyState headingLevel={2} icon="receipt_long" title="No invoices yet" description="Invoices appear here once a billing run completes." actions={<Button size="sm" emphasis="strong" intent="brand" iconStart="add">New invoice</Button>} />}
      error="The invoice list could not be loaded."
      onRetry={() => {}}
    >
      {view === "card" ? (
        // Card View: the same records as kit Cards, wrapped by the layout class rather than a new grid.
        <div className="layout-metrics">
          {shown.slice(start, start + size).map((r) => (
            <Card
              key={String(r.id)} overline={String(r.id)} title={String(r.account)} amount={String(r.amount)}
              badge={LIST_PAID[String(r.id)]} badgeIntent={paidIntent(LIST_PAID[String(r.id)])}
              description={`Due ${String(r.due)}`}
              selectable selected={picked.includes(String(r.id))}
              onSelectedChange={(on) => setPicked((old) => (on ? [...old, String(r.id)] : old.filter((id) => id !== String(r.id))))}
              actions={INVOICE_ACTIONS} menu={INVOICE_MENU} onAction={() => {}}
            />
          ))}
        </div>
      ) : (
        view === "list" ? (
          // List View: kit ListView rows with checkboxes, so ticking feeds the same bulk bar as the table.
          <ListView
            label="Invoices" selection="multiple" selected={picked} onSelectedChange={setPicked} onAction={() => {}}
            items={LIST_RECORDS.filter((r) => shown.some((row) => row.id === r.id)).slice(start, start + size).map(listViewItem)}
          />
        ) : rowsAs === "datagrid" ? (
          // The rows as a kit DataGrid: the same ticks feed the bulk bar, and each cell edits in place.
          <DataGrid
            label="Invoices" columns={LIST_GRID_COLUMNS} rowNumbers={false} selectable selected={picked} onSelectionChange={setPicked} rowLabel="id"
            rows={gridRows.filter((r) => shown.some((row) => row.id === r.id)).slice(start, start + size)}
            onRowsChange={(next) => setGridRows((all) => all.map((r) => next.find((n) => n.id === r.id) ?? r))}
          />
        ) : (
          <Table columns={LIST_COLUMNS} rows={shown.slice(start, start + size)} selectable selected={picked} onSelectionChange={setPicked} rowLabel="id" />
        )
      )}
    </ListPage>
  );

  if (!shell) return list;
  // In the frame, the way a screen would ship it.
  return (
    <div
      data-theme={dark ? "dark" : undefined}
      style={{
        height: 900, width: STAGE_WIDTHS[stage] ?? "100%", maxWidth: "100%", marginInline: "auto",
        border: "var(--border-width-thin) solid var(--border-neutral-subtle)", borderRadius: "var(--radius-medium)", overflow: "hidden",
      }}
    >
      <AppShell
        header={
          <AppHeader
            navOpen={navOpen} onNavToggle={() => setNavOpen((o) => !o)}
            environment="UAT-2" searchShortcut="Ctrl+K" searchGroups={SHELL_SEARCH} searchScopes={SHELL_SEARCH_SCOPES}
            actions={SHELL_HEADER_ACTIONS} onAction={() => {}}
            user={{ name: "Ana Petrovic" }} company={{ name: "Northwind Holdings" }}
            darkMode={dark} onDarkModeChange={setDark}
            density={density} onDensityChange={setDensity}
            onUserSettings={() => {}} onLogout={() => {}}
          />
        }
        nav={<AppNav items={APP_NAV} endItems={APP_NAV_END} current={section} onNavigate={setSection} expanded={navOpen} loadingFill={bootNavFill} />}
        navOpen={navOpen} onNavClose={() => setNavOpen(false)}
        loading={state === "loading"} loadingLabel="Loading invoices"
        pageHeader={
          // No actions on the bar: a list keeps them in its own Toolbar, which owns the one strong brand Button.
          <PageHeader title="Invoices" icon="receipt_long" loading={state === "loading"} breadcrumbs={[{ label: "Home", href: "#" }, { label: "Billing", href: "#" }]} />
        }
      >
        {list}
      </AppShell>
    </div>
  );
}

// Playground harness: the RecordPage pattern in the AppShell frame, driven like a screen would drive it.
// Not a kit piece. Follows the BP DS Hub record layout: name and actions, the record's tabs, a notice,
// the bar, the numbers, then the details in folding sections of two-column pairs.
const RECORD_TABS: TabItem[] = [
  { id: "details", label: "Details" },
  { id: "contacts", label: "Contacts", count: 4, countLabel: "contacts" },
  { id: "invoices", label: "Invoices", count: 12, countLabel: "invoices" },
  { id: "payments", label: "Payments" },
  { id: "usage", label: "Usage" },
  { id: "history", label: "History" },
];
const RECORD_NUMBERS = [
  { id: "status", title: "Status", metric: "Active", trend: { value: "2.1", unit: "% YoY", status: "success" as const, direction: "up" as const } },
  { id: "balance", title: "Current balance", metric: "$12,600.50", trend: { value: "4.8", unit: "% MoM", status: "success" as const, direction: "up" as const } },
  { id: "next", title: "Next payment", metric: "05/26/2026", trend: { value: "0", unit: "", status: "neutral" as const, direction: "none" as const } },
  { id: "since", title: "Customer since", metric: "12/02/2017", trend: { value: "8.4", unit: "% YoY", status: "success" as const, direction: "up" as const } },
];
// Each pair is a FormDisplay; the value is text unless the record says otherwise.
const ACCOUNT_FIELDS: { label: string; value: ReactNode; help: string }[] = [
  { label: "Account name", value: "Apex Digital Services", help: "The name on invoices and statements." },
  { label: "Status", value: <Badge intent="success">Active</Badge>, help: "Whether the account can be billed." },
  { label: "Account number", value: "ACC-10428", help: "Set when the account is created." },
  { label: "Industry", value: "Software & Technology", help: "Used for reporting." },
  { label: "Account type", value: "Customer", help: "Customer, prospect or partner." },
  { label: "Account owner", value: "Jordan Ellis", help: "Who looks after this account." },
  { label: "Parent account", value: "Apex Holdings", help: "The account this one rolls up to." },
  { label: "Created on", value: "Mar 14, 2024", help: "When the record was created." },
];
const BILLING_FIELDS: { label: string; value: ReactNode; help: string }[] = [
  { label: "Billing cycle", value: "Monthly", help: "How often invoices are raised." },
  { label: "Invoice delivery", value: "Email + customer portal", help: "How invoices reach the account." },
  { label: "Billing day", value: "1st of the month", help: "The day the cycle runs." },
  { label: "Billing contact", value: "Priya Raman", help: "Who receives the invoice." },
  { label: "Payment terms", value: "Net 30", help: "How long they have to pay." },
  { label: "Billing address", value: "480 Harrison Street, Suite 220, Seattle, WA 98104", help: "Where invoices are addressed." },
  { label: "Currency", value: "USD — US Dollar", help: "The currency invoices are raised in." },
  { label: "Tax ID", value: "US-91-4820117", help: "Used on tax documents." },
];
const USAGE_FIELDS: { label: string; value: ReactNode; help: string }[] = [
  { label: "API calls", value: <RecordMeter value={78} label="API calls used" of="3.9M of 5M" />, help: "Against the plan's monthly allowance." },
  { label: "Seats", value: <RecordMeter value={92} label="Seats used" of="184 of 200" />, help: "Named users against the plan." },
  { label: "Storage", value: <RecordMeter value={46} label="Storage used" of="920 GB of 2 TB" />, help: "Against the plan's storage." },
  { label: "Sandbox environments", value: <RecordMeter value={33} label="Sandboxes used" of="1 of 3" />, help: "Against the plan's sandboxes." },
];

// A used-against-allowance value: the kit Meter with its percent, and the raw figures beside it.
function RecordMeter({ value, label, of }: { value: number; label: string; of: string }) {
  return (
    <span style={{ display: "flex", alignItems: "center", gap: "var(--space-xsmall)", minWidth: 0 }}>
      <span style={{ flex: "1 1 auto", minWidth: 0 }}><Meter value={value} label={label} size="sm" showValue /></span>
      <span style={{ flex: "none", fontSize: "var(--font-size-xsmall)", color: "var(--text-neutral)" }}>{of}</span>
    </span>
  );
}

// The rows go straight into the Section: the record sets the columns and the labels for every Section of them.
function recordRows(fields: { label: string; value: ReactNode; help: string }[]) {
  return fields.map((f) => <FormDisplay key={f.label} label={f.label} value={f.value} help={f.help} />);
}

// A related list under the details: a Section of a Table keeps the full width while the rows above sit in columns.
const RECORD_INVOICE_COLUMNS: TableColumn[] = [
  { key: "invoice", header: "Invoice" }, { key: "date", header: "Date" }, { key: "due", header: "Due" },
  { key: "amount", header: "Amount", numeric: true }, { key: "status", header: "Status" },
];
const RECORD_INVOICES = [
  { id: "r1", invoice: <Cell type="link" label="INV-30211" onClick={() => {}} />, date: "08/31/2026", due: "09/30/2026", amount: "$12,600.50", status: <Cell type="badge" label="Open" intent="info" /> },
  { id: "r2", invoice: <Cell type="link" label="INV-29874" onClick={() => {}} />, date: "07/31/2026", due: "08/30/2026", amount: "$11,470.00", status: <Cell type="badge" label="Past due" intent="danger" /> },
  { id: "r3", invoice: <Cell type="link" label="INV-29502" onClick={() => {}} />, date: "06/30/2026", due: "07/30/2026", amount: "$11,470.00", status: <Cell type="badge" label="Past due" intent="danger" /> },
  { id: "r4", invoice: <Cell type="link" label="INV-29133" onClick={() => {}} />, date: "05/31/2026", due: "06/30/2026", amount: "$10,980.25", status: <Cell type="badge" label="Paid" intent="success" /> },
];

// How the harness drives the record: default is the record with its numbers and its actions beside the name;
// readOnly is the read-only record, actions in the bar and no Scoreboard.
export type RecordPageDemoView = "default" | "readOnly";

export function RecordPageDemo({ sticky = true, shell = true, stage = "desktop", columns = 2, loading = false, reloading = false, tabLoading = false, speed = "off", loadingShape, view = "default" }: { sticky?: boolean; shell?: boolean; stage?: string; columns?: FormColumns; loading?: boolean; reloading?: boolean; tabLoading?: boolean; speed?: BootSpeed; loadingShape?: RecordPageLoadingShape; view?: RecordPageDemoView }) {
  const bootNavFill = useBootNavFill();
  // readOnly is a record you can only read: its own actions sit in the bar rather than beside the name, and it
  // carries no Scoreboard, because not every record has numbers to show. The edit form is FormPage, not this.
  const readOnly = view === "readOnly";
  const [tab, setTab] = useState("details");
  // The tabs opened so far, and what the tab that is showing is waiting for: a tab opened before reloads (its
  // content held at --opacity-disabled), a tab opened the first time boots (its content as the skeleton). Boot speed says how
  // long its data takes; with Boot off it takes the typical time. A click before the last load lands starts over,
  // so rapid switching follows the same rule.
  const [visited, setVisited] = useState<ReadonlySet<string>>(() => new Set(["details"]));
  const [pending, setPending] = useState<"reload" | "first" | null>(null);
  const landing = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(landing.current), []);
  const wait = (kind: "reload" | "first") => {
    clearTimeout(landing.current);
    setPending(kind);
    landing.current = setTimeout(() => setPending(null), DATA_MS[speed === "off" ? "typical" : speed]);
  };
  const openTab = (id: string) => {
    if (id === tab) return;
    wait(visited.has(id) ? "reload" : "first");
    setVisited((v) => new Set(v).add(id));
    setTab(id);
  };
  const [dark, setDark] = useState(false);
  const [density, setDensity] = useState<AppHeaderDensity>("default");
  const [notice, setNotice] = useState(true);
  // The rail starts open, at 170px, the way the Cobalt screens draw it; on a phone-width stage the nav is a
  // drawer over the page, so there it starts away.
  const [navOpen, setNavOpen] = useState(stage !== "phone");
  const [section, setSection] = useState("accounts");
  // The screen holds whether the top has scrolled away; the pattern only reports the crossing.
  const [compact, setCompact] = useState(false);

  const record = (
    <RecordPage
      label="Account" sticky={sticky} onStickyChange={setCompact} columns={columns} loading={loading} loadingShape={loadingShape}
      reloading={reloading || pending === "reload"} tabLoading={tabLoading || pending === "first"}
      header={
        <PageHeader
          breadcrumbs={[{ label: "Home", href: "#" }, { label: "Accounts", href: "#" }]}
          title="Apex Digital Services" badge="Active" badgeIntent="success"
          sticky={sticky && compact} loading={loading}
          actions={readOnly ? undefined : <><Button size="sm">Clone</Button><Button size="sm" emphasis="strong" intent="brand">Edit</Button></>}
        />
      }
      tabs={<Tabs label="What belongs to this account" items={RECORD_TABS} value={tab} onChange={openTab} />}
      notice={
        notice ? (
          <Callout intent="warning" closeButton onDismiss={() => setNotice(false)} actionLabel="Review invoices" onAction={() => openTab("invoices")}>
            This account has 2 invoices past due, totalling $22,940.00.
          </Callout>
        ) : undefined
      }
      toolbar={
        <Toolbar
          loading={loading}
          label="Account details" onRefresh={() => wait("reload")}
          moreActions={[{ id: "print", label: "Print", icon: "print" }, { id: "export", label: "Export", icon: "download" }]} onMoreSelect={() => {}}
          actions={
            readOnly
              ? <><Button size="sm">Record payment</Button><Button size="sm">Clone</Button><Button size="sm" emphasis="strong" intent="brand">Edit</Button></>
              : <><Button size="sm">Record payment</Button><Button size="sm" iconStart="add">New invoice</Button></>
          }
        />
      }
      summary={readOnly ? undefined : <Scoreboard items={RECORD_NUMBERS} />}
    >
      {tab === "details" ? (
        <>
          <Section title="Account information" collapsible>{recordRows(ACCOUNT_FIELDS)}</Section>
          <Section title="Billing information" collapsible>{recordRows(BILLING_FIELDS)}</Section>
          <Section title="Product utilization" collapsible>{recordRows(USAGE_FIELDS)}</Section>
          <Section title="Recent invoices" actions={<Button size="sm" onClick={() => openTab("invoices")}>View all</Button>}>
            <Table columns={RECORD_INVOICE_COLUMNS} rows={RECORD_INVOICES} />
          </Section>
        </>
      ) : (
        <Section title={RECORD_TABS.find((t) => t.id === tab)?.label ?? "Details"}>
          <EmptyState icon="folder_open" title={`${RECORD_TABS.find((t) => t.id === tab)?.label} go here`} description="Each tab holds its own list or details." />
        </Section>
      )}
    </RecordPage>
  );

  if (!shell) return record;
  // In the frame, the way a screen would ship it.
  return (
    <StageFrame stage={stage} dark={dark}>
      <AppShell
        header={
          <AppHeader
            navOpen={navOpen} onNavToggle={() => setNavOpen((o) => !o)}
            environment="UAT-2" searchShortcut="Ctrl+K" searchGroups={SHELL_SEARCH} searchScopes={SHELL_SEARCH_SCOPES}
            actions={SHELL_HEADER_ACTIONS} onAction={() => {}}
            user={{ name: "Ana Petrovic" }} company={{ name: "Northwind Holdings" }}
            darkMode={dark} onDarkModeChange={setDark}
            density={density} onDensityChange={setDensity}
            onUserSettings={() => {}} onLogout={() => {}}
          />
        }
        nav={<AppNav items={APP_NAV} endItems={APP_NAV_END} current={section} onNavigate={setSection} expanded={navOpen} loadingFill={bootNavFill} />}
        navOpen={navOpen} onNavClose={() => setNavOpen(false)}
        loading={loading} loadingLabel="Loading account"
      >
        {record}
      </AppShell>
    </StageFrame>
  );
}

// Playground harness: the Dashboard pattern driven like a screen would drive it. Not a kit piece.
// The numbers, charts and lists of an accounting home dashboard: what is owed, what is due, what closed.
const AR_SCORES = [
  { id: "open-ar", title: "Open AR", metric: "$1.2M", trend: { value: "3.2", unit: "% MoM", direction: "up" as const, status: "success" as const } },
  { id: "credits", title: "Credits Applied", metric: "$84k", trend: { value: "11.2", unit: "% MoM", direction: "down" as const, status: "danger" as const } },
  { id: "write-offs", title: "Write-offs", metric: "$12k", trend: { value: "2.8", unit: "% MoM", direction: "up" as const, status: "danger" as const } },
  { id: "dso", title: "DSO", metric: "42", trend: { value: "5.2", unit: "% MoM", direction: "up" as const, status: "danger" as const } },
  { id: "collection", title: "Collection Rate", metric: "96%", trend: { value: "2.1", unit: "% MoM", direction: "up" as const, status: "success" as const } },
];
const INVOICE_SCORES = [
  { id: "cash", title: "Cash Position", metric: "$2.4M", trend: { value: "4.1", unit: "% MoM", direction: "up" as const, status: "success" as const } },
  { id: "dso-2", title: "DSO", metric: "42", trend: { value: "5.2", unit: "% MoM", direction: "up" as const, status: "danger" as const } },
  { id: "working", title: "Working Capital", metric: "$6.1M", trend: { value: "1.8", unit: "% MoM", direction: "down" as const, status: "danger" as const } },
  { id: "balance", title: "Total AR Balance", metric: "$1.2M", trend: { value: "3.2", unit: "% MoM", direction: "up" as const, status: "success" as const } },
];
const CASH_SCORES = [
  { id: "unapplied", title: "Unapplied Cash", metric: "$128k", trend: { value: "6.4", unit: "% MoM", direction: "down" as const, status: "success" as const } },
  { id: "excess", title: "Excess Payments", metric: "$22k", trend: { value: "3.1", unit: "% MoM", direction: "up" as const, status: "danger" as const } },
  { id: "unreconciled", title: "Unreconciled Payments", metric: "$41k", trend: { value: "8.7", unit: "% MoM", direction: "up" as const, status: "danger" as const } },
  { id: "pending", title: "Credit Pending Approval", metric: "$18k", trend: { value: "2.4", unit: "% MoM", direction: "up" as const, status: "danger" as const } },
];
const REVENUE_SCORES = [
  { id: "revenue", title: "Revenue | 30D", metric: "$4.9M", trend: { value: "6.8", unit: "% MoM", direction: "up" as const, status: "success" as const } },
  { id: "payments", title: "Total Payments | 30D", metric: "$4.2M", trend: { value: "5.1", unit: "% MoM", direction: "up" as const, status: "success" as const } },
  { id: "billed", title: "Invoice Billed | 30D", metric: "$5.1M", trend: { value: "4.4", unit: "% MoM", direction: "up" as const, status: "success" as const } },
  { id: "gl", title: "GL Entries | 30D", metric: "128", trend: { value: "3.0", unit: "% MoM", direction: "up" as const, status: "success" as const } },
];
const GL_SCORES = [
  { id: "entries", title: "GL Entries", metric: "128", trend: { value: "3.0", unit: "% MoM", direction: "up" as const, status: "success" as const } },
  { id: "unposted", title: "Unposted Entries", metric: "7", trend: { value: "2", unit: " WoW", direction: "up" as const, status: "danger" as const } },
  { id: "credits-total", title: "Total Credits", metric: "$2.4M", trend: { value: "0", unit: "% MoM", direction: "none" as const, status: "neutral" as const } },
  { id: "debits-total", title: "Total Debits", metric: "$2.4M", trend: { value: "0", unit: "% MoM", direction: "none" as const, status: "neutral" as const } },
];

const AGING_BUCKETS = ["Current", "1-30", "31-60", "61-90", "91-120", "120+"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];

const AGING_COLUMNS: TableColumn[] = [
  { key: "account", header: "Account" },
  { key: "current", header: "Current", numeric: true },
  { key: "d30", header: "1-30", numeric: true },
  { key: "d60", header: "31-60", numeric: true },
  { key: "d90", header: "61-90", numeric: true },
  { key: "d120", header: "91-120", numeric: true },
  { key: "over", header: "120+", numeric: true },
  { key: "total", header: "Total", numeric: true, emphasis: true },
];
const AGING_RECORDS = [
  { id: "apex", account: "Apex Digital Services", current: "$84,200", d30: "$12,400", d60: "$4,100", d90: "$1,250", d120: "$0", over: "$0", total: "$101,950", overdue: "$17,750 overdue" },
  { id: "bright", account: "Bright Future Labs", current: "$61,080", d30: "$8,220", d60: "$2,640", d90: "$980", d120: "$410", over: "$0", total: "$73,330", overdue: "$12,250 overdue" },
  { id: "northwind", account: "Northwind Retail", current: "$44,500", d30: "$15,800", d60: "$6,200", d90: "$2,100", d120: "$1,050", over: "$420", total: "$70,070", overdue: "$25,570 overdue" },
  { id: "helios", account: "Helios Cloud", current: "$38,120", d30: "$5,640", d60: "$1,880", d90: "$0", d120: "$0", over: "$0", total: "$45,640", overdue: "$7,520 overdue" },
];
// List View: one line per account with its balance beside it, the way the invoice list reads.
const AGING_LIST_COLUMNS: TableColumn[] = [
  { key: "account", header: "Account" },
  { key: "aging", header: "Overdue" },
  { key: "total", header: "Total", numeric: true, emphasis: true },
];
const LEDGER_COLUMNS: TableColumn[] = [
  { key: "date", header: "Date" },
  { key: "account", header: "Account" },
  { key: "debit", header: "Debit", numeric: true },
  { key: "credit", header: "Credit", numeric: true },
];
const LEDGER_ROWS: TableRow[] = [
  { id: "gl1", date: "04/22/2026", account: "4000 — Product Revenue", debit: "—", credit: "$18,400.00" },
  { id: "gl2", date: "04/21/2026", account: "1100 — Accounts Receivable", debit: "$12,250.00", credit: "—" },
  { id: "gl3", date: "04/20/2026", account: "1200 — Unapplied Cash", debit: "—", credit: "$3,180.00" },
  { id: "gl4", date: "04/18/2026", account: "5100 — Bad Debt Expense", debit: "$1,250.00", credit: "—" },
];

const CLOSE_TASKS = [
  { id: "t1", title: "Review and approve invoices", timestamp: "Apr 12", subtitle: "Jordan Ellis", icon: "check_circle", intent: "success" as const },
  { id: "t2", title: "Post recurring charges", timestamp: "Apr 14", subtitle: "Priya Raman", icon: "check_circle", intent: "success" as const },
  { id: "t3", title: "Reconcile unapplied cash", timestamp: "Due Apr 28", subtitle: "Billing Operations", icon: "schedule", intent: "warning" as const },
  { id: "t4", title: "Run revenue recognition", timestamp: "Due Apr 30", subtitle: "Finance", icon: "schedule", intent: "warning" as const },
];
const PRIOR_ADJUSTMENTS = [
  { id: "a1", title: "Credit memo CM-10428", timestamp: "New", subtitle: "Apex Digital Services · $2,140.00", icon: "receipt_long", intent: "brand" as const },
  { id: "a2", title: "Balance transfer BT-331", timestamp: "Posted", subtitle: "Bright Future Labs · $880.00", icon: "swap_horiz", intent: "neutral" as const },
  { id: "a3", title: "Write-off WO-8821", timestamp: "Draft", subtitle: "Northwind Retail · $410.00", icon: "block", intent: "neutral" as const },
  { id: "a4", title: "Late-fee reversal LF-19", timestamp: "Posted", subtitle: "Helios Cloud · $125.00", icon: "undo", intent: "neutral" as const },
];
const PERIODS = [
  { id: "mtd", label: "Month to date" },
  { id: "qtd", label: "Quarter to date" },
  { id: "ytd", label: "Year to date" },
];
const BUCKET_FILTERS = [
  { id: "all", label: "All buckets" },
  { id: "over", label: "Overdue only" },
];
const SAVED_DASHBOARDS = [
  { id: "accounting", label: "Accounting Dashboard" },
  { id: "collections", label: "Collections Dashboard" },
  { id: "revenue", label: "Revenue Dashboard" },
];

// Two tiles side by side, from the layout classes. Never a grid of its own.
function Tiles({ children }: { children: ReactNode }) {
  return <div className="layout-split">{children}</div>;
}

export function DashboardDemo({ state = "ready", shell = true, stage = "desktop", ...p }: Omit<DashboardProps, "children"> & { state?: DashboardState; shell?: boolean; stage?: string }) {
  const bootNavFill = useBootNavFill();
  // The rail starts open, at 170px, the way the Cobalt screens draw it; on a phone-width stage the nav is a
  // drawer over the page, so there it starts away.
  const [navOpen, setNavOpen] = useState(stage !== "phone");
  const [section, setSection] = useState("home-home-dashboards");
  const [saved, setSaved] = useState("accounting");
  const [query, setQuery] = useState("");
  const [dark, setDark] = useState(false);
  const [density, setDensity] = useState<AppHeaderDensity>("default");
  const [period, setPeriod] = useState("");
  const [bucket, setBucket] = useState("");
  const [aging, setAging] = useState("table");
  const [agingQuery, setAgingQuery] = useState("");
  // The assistant beside the dashboard: open or shut is the screen's, like everything else here.
  const [chatOpen, setChatOpen] = useState(false);
  const [chatNotice, setChatNotice] = useState(true);
  const [scoping, setScoping] = useState(true);
  const [turns, setTurns] = useState<{ id: string; author: "user" | "assistant"; text: string }[]>([]);
  const ask = (text: string) => setTurns((old) => [
    ...old,
    { id: `q${old.length}`, author: "user" as const, text },
    { id: `a${old.length}`, author: "assistant" as const, text: "Open AR is $1.2M, up 3.2% on last month. $312k of it is more than 60 days past due." },
  ]);
  // The screen holds whether the top of the page has scrolled away; the frame only reports the crossing.
  const [compact, setCompact] = useState(false);
  const name = SAVED_DASHBOARDS.find((d) => d.id === saved)?.label ?? "Dashboard";
  const agingShown = AGING_RECORDS
    .filter((r) => r.account.toLowerCase().includes(agingQuery.toLowerCase()))
    .filter((r) => bucket !== "over" || r.overdue !== "$0 overdue");
  // The side nav says which page is open: the header follows it, and the dashboard itself belongs to
  // Home Dashboards, so anywhere else the page stands empty.
  const place = appNavPlace(section);
  const onDashboards = section === "home-home-dashboards";
  const shown = shell && !onDashboards ? "empty" : state;

  const dash = (
    <Dashboard
      {...p}
      state={shown}
      label={onDashboards ? name : place.page}
      empty={onDashboards
        ? <EmptyState icon="dashboard" title="No dashboard yet" description="Build one from the numbers your team watches every morning." actions={<Button size="sm" iconStart="add">New dashboard</Button>} />
        : <EmptyState icon="construction" title={`${place.page} is not built here`} description="This playground only ships the Home Dashboards page. The frame, the bar and the page header are the kit's own." />}
      toolbar={!onDashboards ? undefined : (
        <Toolbar
          loading={shown === "loading"}
          label={name} searchValue={query} onSearchChange={setQuery} searchPlaceholder="Search"
          filterCount={period ? 1 : 0}
          filters={
            <Dropdown
              trigger="filter" size="sm" label="Period"
              text={PERIODS.find((o) => o.id === period)?.label}
              toggle={period ? "on" : undefined} onToggle={period ? () => setPeriod("") : undefined}
              items={PERIODS.map((o) => ({ ...o, selected: o.id === period }))}
              onSelect={(id) => setPeriod((was) => (was === id ? "" : id))}
            />
          }
          views={SAVED_DASHBOARDS}
          view={saved} onViewChange={setSaved} onRefresh={() => {}}
        />
      )}
      name={onDashboards ? name : undefined}
    >
      <Section title="All" help="Every account, every period. Narrow it with the bar above." collapsible>
        <Scoreboard items={AR_SCORES} selectable defaultSelected="open-ar" scroll label="Receivables summary" />
        <Tiles>
          <BarChart
            label="AR aging by time" title="AR Aging By Time" showHeader categories={AGING_BUCKETS}
            series={[{ name: "Balance", values: [230, 60, 22, 8, 3, 1], intent: "orange" }]}
            height={220}
          />
          <LineChart
            label="DSO by time" title="DSO By Time" showHeader categories={MONTHS}
            series={[{ name: "DSO", values: [38, 51, 43, 57, 45, 42], intent: "cyan" }]}
            showPoints height={220}
          />
        </Tiles>
        <Section title="AR Aging By Account" collapsible>
          <Toolbar
            label="AR aging by account" onRefresh={() => {}}
            searchValue={agingQuery} onSearchChange={setAgingQuery} searchPlaceholder="Search accounts"
            filterCount={bucket ? 1 : 0}
            filters={
              <Dropdown
                trigger="filter" size="sm" label="Aging"
                text={BUCKET_FILTERS.find((o) => o.id === bucket)?.label}
                toggle={bucket ? "on" : undefined} onToggle={bucket ? () => setBucket("") : undefined}
                items={BUCKET_FILTERS.map((o) => ({ ...o, selected: o.id === bucket }))}
                onSelect={(id) => setBucket((was) => (was === id ? "" : id))}
              />
            }
            views={[{ id: "table", label: "Table View" }, { id: "list", label: "List View" }, { id: "card", label: "Card View" }]}
            view={aging} onViewChange={setAging}
            actions={<Button size="sm" iconStart="download">Export</Button>}
          />
          {aging === "card" ? (
            // Card View: the same accounts as kit Cards, wrapped by the layout class rather than a new grid.
            <div className="layout-metrics">
              {agingShown.map((r) => (
                <Card key={r.id} overline={r.overdue} title={r.account} amount={r.total} description={`${r.current} current`} />
              ))}
            </div>
          ) : (
            <Table
              columns={aging === "list" ? AGING_LIST_COLUMNS : AGING_COLUMNS}
              rows={agingShown.map((r) => (aging === "list"
                ? { id: r.id, account: <Cell type="avatar" name={r.account} label={`${r.current} current`} />, aging: <Cell type="badge" intent={r.over === "$0" ? "warning" : "danger"} label={r.overdue} />, total: r.total }
                : r))}
            />
          )}
          <Button size="sm" emphasis="minimal" iconEnd="arrow_forward">View AR Aging by Account Report</Button>
        </Section>
      </Section>

      <Section title="Month-End Close" help="What has to happen before the period can close." collapsible>
        <Tiles>
          <Section title="Close Tasks | April 2026">
            <Timeline items={CLOSE_TASKS} label="Close tasks" />
          </Section>
          <Section title="Prior Adjustments | 30D">
            <Timeline items={PRIOR_ADJUSTMENTS} label="Prior adjustments" />
          </Section>
        </Tiles>
      </Section>

      <Section title="Invoices" help="Where this period's invoices stand." collapsible>
        <Scoreboard items={INVOICE_SCORES} scroll label="Invoice summary" />
        <BarChart
          label="Invoices by status" title="Invoice By Status" showHeader orientation="horizontal"
          categories={["Draft", "Waiting", "Open", "Approved", "Sent", "Paid"]}
          series={[{ name: "Invoices", values: [8, 12, 25, 18, 15, 44], intent: "purple" }]}
          showValues height={240}
        />
      </Section>

      <Section title="Cash & Credits" help="Money in that is not yet applied to an invoice." collapsible>
        <Scoreboard items={CASH_SCORES} scroll label="Cash summary" />
        <Tiles>
          <PieChart
            label="Payments by method" title="Payment Methods" showHeader donut showTotal
            data={[{ label: "Bank", value: 52 }, { label: "Credit Card", value: 28 }, { label: "Check", value: 12 }, { label: "Other", value: 8 }]}
          />
          <BarChart
            label="Unapplied cash by time" title="Unapplied Cash By Time" showHeader categories={MONTHS}
            series={[{ name: "Unapplied", values: [96, 112, 128, 140, 132, 128], intent: "mint" }]}
            height={220}
          />
        </Tiles>
      </Section>

      <Section title="Revenue" help="What was earned, and what is still deferred." collapsible>
        <Scoreboard items={REVENUE_SCORES} scroll label="Revenue summary" />
        <Tiles>
          <LineChart
            label="Revenue by time" title="Revenue by Time" showHeader categories={MONTHS}
            series={[{ name: "Revenue", values: [4300, 4400, 4600, 4500, 4800, 4900], intent: "green" }]}
            area showPoints height={220}
          />
          <BarChart
            label="Revenue recognition schedule" title="Revenue Recognition Schedule" showHeader categories={MONTHS}
            series={[
              { name: "Recognized", values: [3200, 3400, 3600, 3500, 3800, 3900] },
              { name: "Deferred", values: [820, 780, 760, 800, 740, 720] },
            ]}
            showLegend legendPosition="bottom" height={220}
          />
        </Tiles>
      </Section>

      <Section title="GL Entries" help="What posted to the ledger this period." collapsible>
        <Scoreboard items={GL_SCORES} scroll label="Ledger summary" />
        <Table columns={LEDGER_COLUMNS} rows={LEDGER_ROWS} />
        <Button size="sm" emphasis="minimal" iconEnd="arrow_forward">View GL Entries Report</Button>
      </Section>
    </Dashboard>
  );

  if (!shell) return dash;
  // In the frame, the way a screen would ship it.
  return (
    <div
      data-theme={dark ? "dark" : undefined}
      style={{
        height: 900, width: STAGE_WIDTHS[stage] ?? "100%", maxWidth: "100%", marginInline: "auto",
        border: "var(--border-width-thin) solid var(--border-neutral-subtle)", borderRadius: "var(--radius-medium)", overflow: "hidden",
      }}
    >
      <AppShell
        header={
          <AppHeader
            navOpen={navOpen} onNavToggle={() => setNavOpen((o) => !o)}
            environment="UAT-2" searchShortcut="Ctrl+K" searchGroups={SHELL_SEARCH} searchScopes={SHELL_SEARCH_SCOPES}
            assistant={{ open: chatOpen, onToggle: () => setChatOpen((o) => !o) }}
            actions={SHELL_HEADER_ACTIONS} onAction={() => {}}
            user={{ name: "Ana Petrovic" }} company={{ name: "Northwind Holdings" }}
            darkMode={dark} onDarkModeChange={setDark}
            density={density} onDensityChange={setDensity}
            onUserSettings={() => {}} onLogout={() => {}}
          />
        }
        nav={<AppNav items={APP_NAV} endItems={APP_NAV_END} current={section} onNavigate={setSection} expanded={navOpen} loadingFill={bootNavFill} />}
        navOpen={navOpen} onNavClose={() => setNavOpen(false)}
        loading={shown === "loading"} loadingLabel="Loading dashboard"
        onPageHeaderStick={setCompact}
        pageHeader={
          <PageHeader
            title={place.page} breadcrumbs={[{ label: "Home", href: "#" }, { label: place.section, href: "#" }]}
            sticky={compact} loading={shown === "loading"}
            actions={
              <>
                <Button size="sm" emphasis="strong" intent="brand" iconStart="add">New dashboard</Button>
              </>
            }
          />
        }
        assistantOpen={chatOpen}
        assistant={
          <ChatWindow
            title="Assistant" chatsCount={7} onClose={() => setChatOpen(false)} onNewChat={() => setTurns([])}
            notice={chatNotice ? "AI can make mistakes, verify important information." : undefined}
            onNoticeDismiss={() => setChatNotice(false)}
            starters={START_SUGGESTIONS} onStarter={(_, label) => ask(label)}
            composer={
              <ChatComposerPiece
                scopeLabel={scoping ? `${place.page} page` : undefined} onScopeClose={() => setScoping(false)}
                defaultScoped hints={ASK_HINTS} addMenu={ADD_MENU} onSend={ask}
              />
            }
          >
            {turns.length > 0 ? turns.map((t) => <ChatMessage key={t.id} author={t.author} text={t.text} person={{ name: "Ana Petrovic" }} />) : null}
          </ChatWindow>
        }
      >
        {dash}
      </AppShell>
    </div>
  );
}

// Playground harness: the SettingsPage pattern in the AppShell frame, driven like a screen would drive it.
// Not a kit piece. The places are the real Settings entries from the side nav, with the descriptions and
// colors of the BP DS Hub settings home.
const SETTINGS_PLACES: { id: string; title: string; description: string; icon: string; intent: NavTileIntent }[] = [
  { id: "settings-develop", title: "Develop", description: "Includes entities, workflows, functions, data presentations, OAuth, and APIs.", icon: "handyman", intent: "yellow" },
  { id: "settings-external-connectors", title: "External Connectors", description: "Includes application, data and tax connectors.", icon: "account_tree", intent: "olive" },
  { id: "settings-security-users", title: "Security & Users", description: "Includes roles, sharing groups, approvals, authentication, and user management.", icon: "shield_person", intent: "red" },
  { id: "settings-monitoring-logs", title: "Monitoring & Logs", description: "Includes process console, alerts, scheduled jobs, logs, events and recycle bin.", icon: "monitor_heart", intent: "cyan" },
  { id: "settings-system", title: "System", description: "Includes company setup, system parameters, reference, localization, and email settings.", icon: "settings_applications", intent: "pink" },
  { id: "settings-ai-settings", title: "AI Settings", description: "Includes assistants, prompts and the data they are allowed to read.", icon: "auto_awesome", intent: "purple" },
  { id: "settings-billing", title: "Billing", description: "Includes invoices, statements, templates, periods and tiered pricing.", icon: "receipt_long", intent: "brand" },
  { id: "settings-payments", title: "Payments", description: "Includes gateways, payment methods and retry rules.", icon: "credit_card", intent: "green" },
  { id: "settings-financials-revenue", title: "Financials & Revenue", description: "Includes accounting periods, legal entities and revenue contracts.", icon: "paid", intent: "gray" },
  { id: "settings-collections", title: "Collections", description: "Includes collection modules and dunning templates.", icon: "account_balance", intent: "orange" },
];

export function SettingsPageDemo({ shell = true, notice = false, stage = "desktop", ...p }: Omit<SettingsPageProps, "children"> & { shell?: boolean; notice?: boolean; stage?: string }) {
  const bootNavFill = useBootNavFill();
  // The rail starts open, at 170px, the way the Cobalt screens draw it; on a phone-width stage the nav is a
  // drawer over the page, so there it starts away.
  const [navOpen, setNavOpen] = useState(stage !== "phone");
  const [section, setSection] = useState("settings-settings-home");
  const [dark, setDark] = useState(false);
  const [density, setDensity] = useState<AppHeaderDensity>("default");
  const [open, setOpen] = useState(true);
  // Picking a tile goes to that place, and only the landing itself is built here.
  const chosen = SETTINGS_PLACES.find((s) => s.id === section);

  const settings = (
    <SettingsPage
      {...p}
      label="Settings"
      intro={notice && open ? (
        <Callout intent="warning" closeButton onDismiss={() => setOpen(false)} actionLabel="Review users" onAction={() => {}}>
          Four users have not signed in for 90 days.
        </Callout>
      ) : undefined}
    >
      {SETTINGS_PLACES.map((s) => (
        <NavTile
          key={s.id} title={s.title} description={s.description} icon={s.icon} intent={s.intent}
          onClick={() => setSection(s.id)}
        />
      ))}
    </SettingsPage>
  );

  if (!shell) return settings;
  // In the frame, the way a screen would ship it.
  return (
    <div
      data-theme={dark ? "dark" : undefined}
      style={{
        height: 900, width: STAGE_WIDTHS[stage] ?? "100%", maxWidth: "100%", marginInline: "auto",
        border: "var(--border-width-thin) solid var(--border-neutral-subtle)", borderRadius: "var(--radius-medium)", overflow: "hidden",
      }}
    >
      <AppShell
        header={
          <AppHeader
            navOpen={navOpen} onNavToggle={() => setNavOpen((o) => !o)}
            environment="UAT-2" searchShortcut="Ctrl+K" searchGroups={SHELL_SEARCH} searchScopes={SHELL_SEARCH_SCOPES}
            actions={SHELL_HEADER_ACTIONS} onAction={() => {}}
            user={{ name: "Ana Petrovic" }} company={{ name: "Northwind Holdings" }}
            darkMode={dark} onDarkModeChange={setDark}
            density={density} onDensityChange={setDensity}
            onUserSettings={() => {}} onLogout={() => {}}
          />
        }
        nav={<AppNav items={APP_NAV} endItems={APP_NAV_END} current={section} onNavigate={setSection} expanded={navOpen} loadingFill={bootNavFill} />}
        navOpen={navOpen} onNavClose={() => setNavOpen(false)}
        loading={p.loading} loadingLabel="Loading settings"
        pageHeader={
          <PageHeader
            title={chosen ? chosen.title : "Settings"}
            breadcrumbs={chosen
              ? [{ label: "Home", href: "#" }, { label: "Settings", onClick: () => setSection("settings-settings-home") }]
              : [{ label: "Home", href: "#" }]}
          />
        }
      >
        {chosen ? (
          <EmptyState
            icon="construction" title={`${chosen.title} is not built here`}
            description="This playground ships the settings home. Go back to Settings for the way in."
            actions={<Button size="sm" onClick={() => setSection("settings-settings-home")}>Back to Settings</Button>}
          />
        ) : settings}
      </AppShell>
    </div>
  );
}

// Playground harness: the FormPage pattern driven like a screen would drive it. Not a kit piece.
// The fields of a new account, from the portal's create-account form: what the account is, then how it bills.
const TIME_ZONES = [
  { value: "us-mountain", label: "US/Mountain" },
  { value: "us-eastern", label: "US/Eastern" },
  { value: "us-pacific", label: "US/Pacific" },
  { value: "europe-london", label: "Europe/London" },
  { value: "europe-belgrade", label: "Europe/Belgrade" },
];
const CURRENCIES = [
  { value: "usd", label: "US Dollars" },
  { value: "eur", label: "Euros" },
  { value: "gbp", label: "Pounds Sterling" },
];
const ACCOUNT_TYPES = [
  { value: "account", label: "Account" },
  { value: "parent", label: "Parent account" },
  { value: "child", label: "Child account" },
];
const ACCOUNT_STATUSES = [
  { value: "active", label: "Active" },
  { value: "pending", label: "Pending" },
  { value: "inactive", label: "Inactive" },
];
const VENDOR_NUMBERS = [
  { value: "none", label: "Not set" },
  { value: "vcn-1", label: "VCN-4471" },
  { value: "vcn-2", label: "VCN-4472" },
];
const BILLING_CYCLES = [
  { value: "monthly", label: "Monthly" },
  { value: "quarterly", label: "Quarterly" },
  { value: "annual", label: "Annual" },
];
const CLOSING_DAYS = ["1", "15", "28", "30", "31"].map((d) => ({ value: d, label: d }));
const STATEMENT_RUNS = [
  { value: "monthly", label: "Monthly" },
  { value: "quarterly", label: "Quarterly" },
  { value: "never", label: "Never" },
];
const DATE_FORMATS = [
  { value: "mdy", label: "MM/DD/YYYY" },
  { value: "dmy", label: "DD/MM/YYYY" },
  { value: "iso", label: "YYYY-MM-DD" },
];
const INVOICE_TEMPLATES: LookupRow[] = [
  { id: "TPL-1", name: "Standard invoice", use: "Default", updated: "12 Aug 2026" },
  { id: "TPL-2", name: "Usage summary", use: "Metered accounts", updated: "02 Sep 2026" },
  { id: "TPL-3", name: "Credit memo", use: "Credits", updated: "28 Jul 2026" },
];
const TEMPLATE_COLUMNS: TableColumn[] = [
  { key: "name", header: "Template" }, { key: "use", header: "Used for" }, { key: "updated", header: "Updated" },
];

const FORM_CONTACT_COLUMNS: TableColumn[] = [
  { key: "name", header: "Name" }, { key: "role", header: "Role" }, { key: "email", header: "Email" }, { key: "phone", header: "Phone" },
];
const FORM_CONTACTS = [
  { id: "c1", name: "Priya Raman", role: "Billing contact", email: "priya.raman@apexdigital.com", phone: "(206) 555-0142" },
  { id: "c2", name: "Jordan Ellis", role: "Account owner", email: "jordan.ellis@apexdigital.com", phone: "(206) 555-0187" },
  { id: "c3", name: "Mei Tanaka", role: "Accounts payable", email: "ap@apexdigital.com", phone: "(206) 555-0110" },
];

// Where the playground remembers that someone put the preview away, the way a screen would keep it in the person's
// settings: closed stays closed on the next visit, which is how a person turns the preview off for good, while the
// rail keeps the way back in reach. localStorage is the source of truth; the event keeps this tab in step.
const PREVIEW_KEY = "playground:formpage-preview";
const PREVIEW_CHANGE = "playground:formpage-preview-change";
function subscribePreviewChoice(cb: () => void) {
  window.addEventListener("storage", cb);
  window.addEventListener(PREVIEW_CHANGE, cb);
  return () => { window.removeEventListener("storage", cb); window.removeEventListener(PREVIEW_CHANGE, cb); };
}
function getPreviewChoice() {
  try { return localStorage.getItem(PREVIEW_KEY) !== "closed"; } catch { return true; }
}
function setPreviewChoice(open: boolean) {
  try { localStorage.setItem(PREVIEW_KEY, open ? "open" : "closed"); } catch {}
  window.dispatchEvent(new Event(PREVIEW_CHANGE));
}

// A rate ramp method, for the FormPage preview: the price goes up by a step every period, and the preview beside the
// fields shows what the method makes — the increase, the dates and an example price year by year — as they are
// typed. The screen works it out from the values it holds; the pattern only places it.
const RAMP_KINDS = [
  { value: "percent", label: "Percentage" },
  { value: "amount", label: "Fixed amount" },
];
const RAMP_EVERY = [
  { value: "12", label: "Every year" },
  { value: "6", label: "Every 6 months" },
  { value: "3", label: "Every quarter" },
];
const RAMP_COLUMNS: TableColumn[] = [
  { key: "period", header: "Period" }, { key: "from", header: "From" }, { key: "price", header: "Price", numeric: true },
];
const rampMoney = (n: number) => `$${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const rampDate = (d: Date) => d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });

// onEdit hears every change to a field, so the screen can open the preview the first time someone fills one in.
// blank starts the typed fields empty, the way a create form with nothing filled in yet arrives; otherwise they start
// with sensible values, so the preview already has something to show.
function useRampMethod(onEdit?: () => void, blank = false) {
  const [kind, setKindNow] = useState("percent");
  const [step, setStepNow] = useState(blank ? "" : "3");
  const [every, setEveryNow] = useState("12");
  const [price, setPriceNow] = useState(blank ? "" : "100");
  const [start, setStartNow] = useState(blank ? "" : "2027-01-01");
  const [periods, setPeriodsNow] = useState(blank ? "" : "5");
  const edited = <T,>(set: (v: T) => void) => (v: T) => { set(v); onEdit?.(); };
  const setKind = edited(setKindNow), setStep = edited(setStepNow), setEvery = edited(setEveryNow);
  const setPrice = edited(setPriceNow), setStart = edited(setStartNow), setPeriods = edited(setPeriodsNow);

  // Each line of the summary shows once what it needs has been filled in, and the empty mark until then.
  const hasStep = step.trim() !== "", hasPrice = price.trim() !== "", hasStart = /^\d{4}-\d{2}-\d{2}$/.test(start);
  const n = Math.min(10, Math.max(1, Math.round(Number(periods) || 1)));
  const by = Number(step) || 0;
  const base = Number(price) || 0;
  const months = Number(every);
  const first = new Date(`${hasStart ? start : "2027-01-01"}T00:00:00Z`);
  const rows: TableRow[] = !hasPrice ? [] : Array.from({ length: n }, (_, i) => {
    const from = new Date(first);
    from.setUTCMonth(from.getUTCMonth() + i * months);
    const at = kind === "percent" ? base * (1 + by / 100) ** i : base + by * i;
    return { id: String(i), period: String(i + 1), from: hasStart ? rampDate(from) : `Year ${Math.floor((i * months) / 12) + 1}`, price: rampMoney(at) };
  });
  const last = new Date(first);
  last.setUTCMonth(last.getUTCMonth() + n * months);
  last.setUTCDate(last.getUTCDate() - 1);
  const often = RAMP_EVERY.find((e) => e.value === every)?.label.toLowerCase();
  const increase = !hasStep ? undefined : !by ? "No increase" : kind === "percent" ? `${by}% ${often}` : `${rampMoney(by)} ${often}`;

  const sections = [
    {
      title: "Method",
      help: "What the method is called and how the price goes up.",
      collapsible: true,
      content: (
        <>
          <Input label="Method name" name="name" placeholder="Enter a value" defaultValue={blank ? undefined : "Annual uplift"} required />
          <Select label="Increase by" name="kind" options={RAMP_KINDS} value={kind} onChange={(v) => setKind(String(v))} />
          <Input label={kind === "percent" ? "Increase (%)" : "Increase ($)"} name="step" type="number" placeholder="Enter a value" value={step} onChange={setStep} />
          <Select label="How often" name="every" options={RAMP_EVERY} value={every} onChange={(v) => setEvery(String(v))} />
        </>
      ),
    },
    {
      title: "Example",
      help: "A price and a start date to try the method on. They are not saved with it.",
      collapsible: true,
      content: (
        <>
          <Input label="Starting price" name="price" type="number" prefix="$" placeholder="Enter a value" value={price} onChange={setPrice} />
          <DatePicker label="Start date" name="start" value={start} onChange={(v) => typeof v === "string" && setStart(v)} />
          <Input label="Periods" name="periods" type="number" placeholder="5" value={periods} onChange={setPeriods} hint="Up to 10." />
        </>
      ),
    },
  ];

  const preview = (
    <>
      <Section title="At a glance">
        <FormDisplay label="Increase" value={increase} />
        <FormDisplay label="Dates" value={hasStart ? `${rampDate(first)} – ${rampDate(last)}` : undefined} />
        <FormDisplay label="Example price" value={rows.length ? `${rows[0].price} → ${rows[rows.length - 1].price}` : undefined} />
      </Section>
      <Section title="Price by period">
        <Table columns={RAMP_COLUMNS} rows={rows} size="sm" caption="The example price in each period" emptyLabel="Fill in a starting price to see the price in each period." />
      </Section>
    </>
  );
  return { sections, preview };
}

export type FormPagePreviewStart = "open" | "first input" | "closed" | "remembered";

export function FormPageDemo({ shell = true, notice = true, stage = "desktop", labels = "start", columns, withPreview = false, previewStart = "first input", ...p }:
  Omit<FormPageProps, "children" | "preview" | "previewOpen" | "onPreviewOpenChange"> & { shell?: boolean; notice?: boolean; stage?: string; labels?: FormLabelPosition; columns?: FormColumns; withPreview?: boolean; previewStart?: FormPagePreviewStart }) {
  // The screen owns whether the preview is open, the way a real screen would; the pattern only draws it. Preview
  // starts picks one of the screen's ways to hold it:
  // - open, closed: where it starts, and Hide and Show change it from there.
  // - first input: a first visit starts with the whole width for the fields, and the preview slides in the first
  //   time someone fills a field in, once there is something to show. After a press it is theirs: typing never
  //   opens it again.
  // - remembered: the person's last choice, kept for the next visit, so closing it turns it off until they bring
  //   it back.
  const [open, setOpen] = useState(previewStart === "open");
  const [chose, setChose] = useState(false);
  const remembered = useSyncExternalStore(subscribePreviewChoice, getPreviewChoice, () => true);
  // The rule the contract writes: is there anything to show yet? A blank create form has nothing, so first input
  // starts it closed with the fields empty; the other starts arrive with sensible values filled in.
  const ramp = useRampMethod(() => { if (previewStart === "first input" && !chose && !open) setOpen(true); }, previewStart === "first input");
  const shown = previewStart === "remembered" ? remembered : open;
  const turn = (next: boolean) => {
    setChose(true);
    if (previewStart === "remembered") setPreviewChoice(next); else setOpen(next);
  };
  const bootNavFill = useBootNavFill();
  const [dark, setDark] = useState(false);
  const [density, setDensity] = useState<AppHeaderDensity>("default");
  // The rail starts open, at 170px, the way the Cobalt screens draw it; on a phone-width stage the nav is a
  // drawer over the page, so there it starts away.
  const [navOpen, setNavOpen] = useState(stage !== "phone");
  const [section, setSection] = useState("accounts");
  const [said, setSaid] = useState(true);
  const [saved, setSaved] = useState("");
  // The screen holds whether the top has scrolled away; the pattern only reports the crossing.
  const [compact, setCompact] = useState(false);
  // One form for the whole page, so the save in the page header submits every group at once.
  const formId = useId();

  const sections = [
    {
      title: "Account information",
      help: "What the account is and who it belongs to. The name is the only field that has to be filled in.",
      collapsible: true,
      content: (
        <>
          <Input label="Account name" name="name" placeholder="Enter a value" required />
          <Select label="Account type" name="type" options={ACCOUNT_TYPES} defaultValue="account" />
          <Lookup label="Parent account" name="parent" columns={ACCOUNT_LOOKUP_COLUMNS} rows={PARENT_ACCOUNTS} placeholder="Select a value" clearable />
          <Input label="Total due in collections" name="collections" placeholder="Enter a value" />
          <Select label="Invoice time zone" name="timeZone" options={TIME_ZONES} defaultValue="us-mountain" />
          <Select label="Status" name="status" options={ACCOUNT_STATUSES} defaultValue="active" />
          <Select label="Invoice currency" name="currency" options={CURRENCIES} defaultValue="usd" />
          <Input label="Legal entity" name="legalEntity" placeholder="Enter a value" />
          <Checkbox label="Restricted rate hierarchy" name="restrictedRates" />
          <Select label="Vendor customer number" name="vendorNumber" options={VENDOR_NUMBERS} defaultValue="none" />
          <Checkbox label="Allow different currency" name="differentCurrency" />
        </>
      ),
    },
    {
      title: "Billing profile information",
      help: "How and when this account is invoiced. These are the defaults every new invoice starts from.",
      collapsible: true,
      content: (
        <>
          <Select label="Default billing cycle" name="cycle" options={BILLING_CYCLES} defaultValue="monthly" />
          <Select label="Bill cycle closing day" name="closingDay" options={CLOSING_DAYS} defaultValue="31" />
          <DatePicker label="Period cutoff date" name="cutoff" defaultValue="2027-04-30" />
          <Lookup label="Invoice template" name="template" columns={TEMPLATE_COLUMNS} rows={INVOICE_TEMPLATES} placeholder="Enter a value" clearable />
          <Checkbox label="Manual closing" name="manualClosing" defaultChecked />
          <Checkbox label="Approve invoices before delivery" name="approve" />
          <Checkbox label="Deliver invoices by email" name="deliverEmail" defaultChecked />
          <Checkbox label="Deliver invoices by mail" name="deliverMail" />
          <Checkbox label="Allow invoice based billing" name="invoiceBased" />
        </>
      ),
    },
    {
      title: "Billing contact information",
      help: "Who the invoices go to. Left empty, the account's own contact is used.",
      collapsible: true,
      defaultExpanded: false,
      content: (
        <>
          <Input label="Contact name" name="contactName" placeholder="Enter a value" />
          <Input label="Billing email" name="contactEmail" type="email" placeholder="billing@example.com" />
          <Input label="Phone" name="contactPhone" placeholder="Enter a value" />
          <Select label="Country" name="contactCountry" options={COUNTRIES} defaultValue="us" />
        </>
      ),
    },
    {
      title: "Statement information",
      help: "Whether this account gets statements, and how often.",
      collapsible: true,
      defaultExpanded: false,
      content: (
        <>
          <Select label="Statement run" name="statementRun" options={STATEMENT_RUNS} defaultValue="monthly" />
          <Checkbox label="Include zero balances" name="zeroBalance" />
        </>
      ),
    },
    {
      title: "Locale information",
      help: "The language, dates and numbers this account's documents are written in.",
      collapsible: true,
      defaultExpanded: false,
      content: (
        <>
          <Select label="Language" name="language" options={[{ value: "en", label: "English" }, { value: "de", label: "German" }, { value: "sr", label: "Serbian" }]} defaultValue="en" />
          <Select label="Date format" name="dateFormat" options={DATE_FORMATS} defaultValue="mdy" />
        </>
      ),
    },
  ];

  const page = (
    <FormPage
      {...p} label={withPreview ? "Create rate ramp method" : "Create account"} onStickyChange={setCompact}
      columns={columns ?? (withPreview ? undefined : 2)}
      preview={withPreview ? ramp.preview : undefined}
      // Named for what it is to the people filling it in. Its own first Section takes another title, since two
      // regions on one page must not share a name.
      previewLabel={withPreview ? "Summary" : undefined}
      previewOpen={shown} onPreviewOpenChange={withPreview ? turn : undefined}
      header={
        <PageHeader
          breadcrumbs={[{ label: "Home", href: "#" }, withPreview ? { label: "Products", href: "#" } : { label: "Accounts", href: "#" }]}
          title={withPreview ? "Create rate ramp method" : "Create account"} sticky={compact} loading={p.loading}
          actions={
            <>
              <Button size="sm" onClick={() => setSaved("")}>Cancel</Button>
              {/* The save sits outside the form and submits it by id, so one press saves every group. */}
              <Button size="sm" emphasis="strong" intent="brand" type="submit" form={formId}>Create</Button>
            </>
          }
        />
      }
      notice={
        notice && said ? (
          <Callout intent="info" closeButton onDismiss={() => setSaid(false)} actionLabel="Main action" onAction={() => {}}>
            {withPreview
              ? "The summary beside the fields shows what this method does to a price as you fill it in."
              : "Use this form to manage general account information as well as the default billing information for the account."}
          </Callout>
        ) : undefined
      }
    >
      <Form
        id={formId} labelPosition={labels} sections={withPreview ? ramp.sections : sections}
        onSubmit={(data) => setSaved(String(data.get("name") || "").trim() ? `Created ${String(data.get("name"))}.` : withPreview ? "Created the method." : "Created the account.")}
      />
      {saved && <Callout intent="success">{saved}</Callout>}
      {/* A related list after the form keeps the full width while the fields above sit in columns. */}
      {!withPreview && (
        <Section title="Contacts" actions={<Button size="sm" iconStart="add">Add contact</Button>}>
          <Table columns={FORM_CONTACT_COLUMNS} rows={FORM_CONTACTS} />
        </Section>
      )}
    </FormPage>
  );

  if (!shell) return page;
  // In the frame, the way a screen would ship it.
  return (
    <StageFrame stage={stage} dark={dark}>
      <AppShell
        header={
          <AppHeader
            navOpen={navOpen} onNavToggle={() => setNavOpen((o) => !o)}
            environment="UAT-2" searchShortcut="Ctrl+K" searchGroups={SHELL_SEARCH} searchScopes={SHELL_SEARCH_SCOPES}
            actions={SHELL_HEADER_ACTIONS} onAction={() => {}}
            user={{ name: "Ana Petrovic" }} company={{ name: "Northwind Holdings" }}
            darkMode={dark} onDarkModeChange={setDark}
            density={density} onDensityChange={setDensity}
            onUserSettings={() => {}} onLogout={() => {}}
          />
        }
        nav={<AppNav items={APP_NAV} endItems={APP_NAV_END} current={section} onNavigate={setSection} expanded={navOpen} loadingFill={bootNavFill} />}
        navOpen={navOpen} onNavClose={() => setNavOpen(false)}
        loading={p.loading} loadingLabel="Loading form"
      >
        {page}
      </AppShell>
    </StageFrame>
  );
}

// Playground harness: the real GuidedProcess panel walked with Start, Back and Next. Earlier steps show as done. Not a kit piece.
export function GuidedProcessDemo({ current = 1, started = false, steps, ...p }: GuidedProcessPanelProps) {
  const [at, setAt] = useState(current);
  const [on, setOn] = useState(started);
  const start = `${current}-${started}`;
  const [from, setFrom] = useState(start);
  // New start values from the controls reset the walk.
  if (from !== start) { setFrom(start); setAt(current); setOn(started); }
  const shown = steps.map((s, i): GuidedProcessStep => (i + 1 < at ? { ...s, status: s.status ?? "success" } : s));
  return (
    <div style={{ display: "grid", justifyItems: "center", gap: "var(--space-medium)", width: "100%" }}>
      {/* A grid with a minimum height, so a tall panel grows the box instead of spilling out of it. */}
      <div style={{ display: "grid", width: 458, maxWidth: "100%", minHeight: p.placement === "band" ? undefined : 560 }}>
        <GuidedProcess {...p} steps={shown} current={at} started={on} onStart={() => setOn(true)} onCancel={() => setAt(1)} />
      </div>
      {on && (
        <div style={{ display: "flex", gap: "var(--space-xsmall)" }}>
          <Button size="sm" onClick={() => (at <= 1 ? setOn(false) : setAt(at - 1))}>Back</Button>
          <Button size="sm" disabled={at >= steps.length} onClick={() => setAt(at + 1)}>Next</Button>
        </div>
      )}
    </div>
  );
}

const IMPORT_STEPS = [
  { title: "Choose the file", tasks: ["Pick where it comes from", "Upload the file", "Pick the month"] },
  { title: "Map the columns", tasks: ["Account column", "Quantity column", "Date column"] },
  { title: "Check the rows", tasks: ["Look over the preview", "Decide on rows with errors"] },
  { title: "Import", tasks: ["Name the batch", "Submit"] },
];
const USAGE_SOURCES = [{ value: "file", label: "A file from my computer" }, { value: "sftp", label: "The nightly SFTP drop" }];
const USAGE_MONTHS = [{ value: "2026-08", label: "August 2026" }, { value: "2026-09", label: "September 2026" }];
const USAGE_COLUMNS = [{ value: "a", label: "Column A" }, { value: "b", label: "Column B" }, { value: "c", label: "Column C" }, { value: "d", label: "Column D" }];

// Playground harness: the GuidedProcessPage pattern driven the way a screen would drive it: whether it has
// started, which step is on, what was skipped, when it was saved and whether the steps drawer is open live here.
// Not a kit piece.
export function GuidedProcessPageDemo({ shell = true, stage = "desktop", side = "end" }: { shell?: boolean; stage?: string; side?: "start" | "end" }) {
  const bootNavFill = useBootNavFill();
  const [dark, setDark] = useState(false);
  const [density, setDensity] = useState<AppHeaderDensity>("default");
  // The rail starts open, at 170px, the way the Cobalt screens draw it; on a phone-width stage the nav is a
  // drawer over the page, so there it starts away.
  const [navOpen, setNavOpen] = useState(stage !== "phone");
  const [section, setSection] = useState("accounts");
  const [started, setStarted] = useState(false);
  const [at, setAt] = useState(1);
  const [skipped, setSkipped] = useState<number[]>([]);
  const [done, setDone] = useState(false);
  const [stepsOpen, setStepsOpen] = useState(false);
  const [updated, setUpdated] = useState("Last updated on September 13, 12:43 PM");
  // The Submit on the last step sits in the footer and sends the step's form by id.
  const formId = useId();
  const last = IMPORT_STEPS.length;
  const reset = () => { setStarted(false); setAt(1); setSkipped([]); setDone(false); setStepsOpen(false); };

  const steps = IMPORT_STEPS.map((s, i): GuidedProcessStep => {
    const n = i + 1;
    const past = done || n < at;
    const status: GuidedProcessStatus | undefined = past ? (skipped.includes(n) ? "warning" : "success") : undefined;
    return {
      title: s.title, status, statusText: status === "warning" ? "Skipped" : undefined,
      tasks: s.tasks.map((label, j) => ({ label, done: past || (n === at && started && j === 0) })),
    };
  });

  const fields: Record<number, ReactNode> = {
    1: (
      <>
        <Select label="Where it comes from" name="source" options={USAGE_SOURCES} defaultValue="file" />
        <Select label="Month" name="month" options={USAGE_MONTHS} defaultValue="2026-09" />
        <Input label="Usage file" name="file" type="file" />
      </>
    ),
    2: (
      <>
        <Select label="Account column" name="account" options={USAGE_COLUMNS} defaultValue="a" />
        <Select label="Quantity column" name="quantity" options={USAGE_COLUMNS} defaultValue="c" />
        <Select label="Date column" name="date" options={USAGE_COLUMNS} defaultValue="d" />
      </>
    ),
    3: (
      <>
        <Input label="Rows to preview" name="preview" type="number" defaultValue="25" />
        <Checkbox label="Skip rows with errors" name="skipErrors" defaultChecked />
      </>
    ),
    4: (
      <>
        <Input label="Batch name" name="batch" placeholder="Enter a value" required />
        <Checkbox label="Email me when it finishes" name="email" defaultChecked />
      </>
    ),
  };

  const actions: GuidedProcessAction[] = done ? [] : [
    { id: "cancel", label: "Cancel", icon: "close" },
    { id: "save", label: "Save", icon: "save" },
    ...(at < last
      ? [{ id: "skip", label: "Skip", icon: "skip_next" }, { id: "continue", label: "Continue" }]
      : [{ id: "submit", label: "Submit", emphasis: "strong" as const, intent: "brand" as const, type: "submit" as const, form: formId }]),
  ];
  const onAction = (id: string) => {
    if (id === "cancel") reset();
    if (id === "save") setUpdated(`Last updated on ${new Date().toLocaleString("en-US", { month: "long", day: "numeric", hour: "numeric", minute: "2-digit" })}`);
    if (id === "skip") { setSkipped((s) => [...s, at]); setAt(at + 1); }
    if (id === "continue") setAt(at + 1);
  };

  // Before Start: a column per step, darker along the way; the first carries the name, Start and Cancel.
  const intro = steps.map((s, i) => (
    <GuidedProcess
      key={s.title} steps={steps} current={i + 1} started={false} shade={((i % 5) + 1) as GuidedProcessShade}
      title={i === 0 ? "Import usage" : undefined} subtitle={i === 0 ? "Bring a month of metered usage in from a file." : undefined}
      onStart={i === 0 ? () => setStarted(true) : undefined} onCancel={i === 0 ? reset : undefined}
    />
  ));

  const page = (
    <GuidedProcessPage
      view={started ? "step" : "intro"} intro={intro} side={side} label={IMPORT_STEPS[at - 1].title}
      stepsOpen={stepsOpen} onStepsClose={() => setStepsOpen(false)}
      header={<GuidedProcess part="header" title="Import usage" stepTitle={IMPORT_STEPS[at - 1].title} current={at} total={last} onStepsOpen={() => setStepsOpen(true)} />}
      steps={<GuidedProcess part="steps" steps={steps} current={at} side={side} onClose={() => setStepsOpen(false)} />}
      footer={<GuidedProcess part="footer" updated={updated} actions={actions} onAction={onAction} />}
    >
      {done ? (
        <Callout intent="success" actionLabel="Import another" onAction={reset}>Imported the September 2026 usage.</Callout>
      ) : (
        <Form key={at} id={formId} columns={2} onSubmit={() => setDone(true)}>{fields[at]}</Form>
      )}
    </GuidedProcessPage>
  );

  // Out of the frame, a padded page box of its own, since the pattern fills the page it is given.
  if (!shell) {
    return (
      <div className="layout-content" style={{ height: 720, border: "var(--border-width-thin) solid var(--border-neutral-subtle)", borderRadius: "var(--radius-medium)" }}>
        {page}
      </div>
    );
  }
  return (
    <div
      data-theme={dark ? "dark" : undefined}
      style={{
        height: 900, width: STAGE_WIDTHS[stage] ?? "100%", maxWidth: "100%", marginInline: "auto",
        border: "var(--border-width-thin) solid var(--border-neutral-subtle)", borderRadius: "var(--radius-medium)", overflow: "hidden",
      }}
    >
      <AppShell
        header={
          <AppHeader
            navOpen={navOpen} onNavToggle={() => setNavOpen((o) => !o)}
            environment="UAT-2" searchShortcut="Ctrl+K" searchGroups={SHELL_SEARCH} searchScopes={SHELL_SEARCH_SCOPES}
            actions={SHELL_HEADER_ACTIONS} onAction={() => {}}
            user={{ name: "Ana Petrovic" }} company={{ name: "Northwind Holdings" }}
            darkMode={dark} onDarkModeChange={setDark}
            density={density} onDensityChange={setDensity}
            onUserSettings={() => {}} onLogout={() => {}}
          />
        }
        nav={<AppNav items={APP_NAV} endItems={APP_NAV_END} current={section} onNavigate={setSection} expanded={navOpen} loadingFill={bootNavFill} />}
        navOpen={navOpen} onNavClose={() => setNavOpen(false)}
      >
        {page}
      </AppShell>
    </div>
  );
}

// Playground harness: the AccountFlow pattern walked like a screen would walk it: the accounts list, one account,
// a new account and a new product on the account. Not a kit piece. Figma Account Provisioning (76:5802, 91:3046,
// 110:3696, 117:4403) and the accounts list in the product.
type FlowAccount = { id: string; name: string; approval?: string };
const FLOW_ACCOUNTS: FlowAccount[] = [
  { id: "72097", name: "Chris Test Account" },
  { id: "72093", name: "Andre60", approval: "Dismissed" },
  { id: "72088", name: "Monthly Prepaid Test Account" },
  { id: "72087", name: "Void Test Account 6969cc50" },
  { id: "72086", name: "Void Test Account ae0f35e1" },
  { id: "72085", name: "FX Test USD Acct - AllowDiffCurr OFF (Anton)" },
  { id: "72084", name: "FX Test USD Acct - AllowDiffCurr ON (Anton)" },
  { id: "72083", name: "Anton Testing Sam FIS" },
  { id: "72082", name: "Anton Test BI Aug05" },
  { id: "72081", name: "Anton Test Rob Sub 8" },
  { id: "72080", name: "Anton-Rob-Demo" },
  { id: "72079", name: "AntonTestRobPrep" },
  { id: "72078", name: "Anton Test Usage Dec 7" },
  { id: "72077", name: "Anton Test AH" },
  { id: "72076", name: "Test Account Anton AH" },
  { id: "72075", name: "Claude Test Account 2026-07-28 #2" },
  { id: "72074", name: "Claude Test Account 2026-07-28" },
  { id: "72073", name: "Anton Test Subscription 6" },
  { id: "72072", name: "Northwind Retail EU", approval: "Pending" },
  { id: "72071", name: "Contoso Cloud Services" },
  { id: "72070", name: "Fabrikam Manufacturing" },
  { id: "72069", name: "Tailspin Toys Wholesale" },
  { id: "72068", name: "Wide World Importers", approval: "Approved" },
  { id: "72067", name: "Adventure Works Cycles" },
  { id: "72066", name: "Litware Analytics" },
  { id: "72065", name: "Proseware Health" },
  { id: "72064", name: "Woodgrove Bank Treasury" },
  { id: "72063", name: "Lucerne Publishing" },
  { id: "72062", name: "Margie's Travel", approval: "Dismissed" },
  { id: "72061", name: "Coho Winery" },
  { id: "72060", name: "Alpine Ski House" },
  { id: "72059", name: "Blue Yonder Airlines" },
  { id: "72058", name: "Trey Research Usage Test" },
  { id: "72057", name: "Graphic Design Institute" },
  { id: "72056", name: "School of Fine Art" },
  { id: "72055", name: "VanArsdel Annual Prepaid" },
];
const FLOW_ACCOUNT_COLUMNS: TableColumn[] = [
  { key: "accountId", header: "Account ID", width: "128px" }, { key: "name", header: "Account name" }, { key: "type", header: "Type" },
  { key: "cycle", header: "Default billing cycle" }, { key: "status", header: "Status" }, { key: "approval", header: "Approval status" },
  { key: "actions", header: "Actions", alignment: "end", width: "112px" },
];

type FlowProduct = { id: string; product: string; rc: string; contract: string; start: string; end: string; qty: string; rate: string; ssp: string; quote: string; discount: string };
const FLOW_PRODUCTS: FlowProduct[] = [
  { id: "105538", product: "BillingIdentifier Sam", rc: "—", contract: "—", start: "08/01/2026", end: "—", qty: "1", rate: "—", ssp: "—", quote: "—", discount: "—" },
  { id: "105539", product: "Platform Access — Gold", rc: "RC-2041", contract: "ACME-2026", start: "08/01/2026", end: "07/31/2027", qty: "5", rate: "$120.00", ssp: "$150.00", quote: "Q-8841", discount: "10%" },
  { id: "105540", product: "Usage — API Calls", rc: "—", contract: "ACME-2026", start: "08/01/2026", end: "—", qty: "1", rate: "$0.002", ssp: "—", quote: "—", discount: "—" },
  { id: "105541", product: "Support — Premium", rc: "RC-2042", contract: "—", start: "09/01/2026", end: "08/31/2027", qty: "1", rate: "$500.00", ssp: "$500.00", quote: "Q-8850", discount: "—" },
  { id: "105542", product: "Onboarding Services", rc: "—", contract: "—", start: "08/15/2026", end: "—", qty: "2", rate: "$2,000.00", ssp: "—", quote: "Q-8852", discount: "5%" },
  { id: "105543", product: "Cloud Storage Pro", rc: "RC-2043", contract: "ACME-2026", start: "08/01/2026", end: "07/31/2027", qty: "10", rate: "$1,200.00", ssp: "$1,200.00", quote: "Q-8861", discount: "—" },
  { id: "105544", product: "Data Egress", rc: "—", contract: "ACME-2026", start: "08/01/2026", end: "—", qty: "1", rate: "$0.09", ssp: "—", quote: "—", discount: "—" },
  { id: "105545", product: "SSO Add-on", rc: "RC-2044", contract: "—", start: "08/01/2026", end: "07/31/2027", qty: "1", rate: "$300.00", ssp: "$300.00", quote: "Q-8863", discount: "—" },
  { id: "105546", product: "Audit Log Retention", rc: "—", contract: "ACME-2026", start: "09/01/2026", end: "08/31/2027", qty: "1", rate: "$600.00", ssp: "$600.00", quote: "—", discount: "—" },
  { id: "105547", product: "Sandbox Environment", rc: "—", contract: "—", start: "08/10/2026", end: "—", qty: "3", rate: "$150.00", ssp: "—", quote: "Q-8867", discount: "15%" },
  { id: "105548", product: "Priority Routing", rc: "RC-2045", contract: "ACME-2026", start: "08/01/2026", end: "07/31/2027", qty: "1", rate: "$250.00", ssp: "$250.00", quote: "Q-8870", discount: "—" },
  { id: "105549", product: "Extra Seats", rc: "—", contract: "ACME-2026", start: "08/01/2026", end: "—", qty: "25", rate: "$12.00", ssp: "$15.00", quote: "Q-8871", discount: "20%" },
  { id: "105550", product: "Analytics Pack", rc: "RC-2046", contract: "—", start: "09/01/2026", end: "08/31/2027", qty: "1", rate: "$400.00", ssp: "$400.00", quote: "—", discount: "—" },
  { id: "105551", product: "Backup Vault", rc: "—", contract: "—", start: "08/01/2026", end: "—", qty: "2", rate: "$80.00", ssp: "—", quote: "—", discount: "—" },
  { id: "105552", product: "Custom Domain", rc: "—", contract: "ACME-2026", start: "08/20/2026", end: "—", qty: "1", rate: "$50.00", ssp: "—", quote: "Q-8874", discount: "—" },
  { id: "105553", product: "Webhook Events", rc: "—", contract: "—", start: "08/01/2026", end: "—", qty: "1", rate: "$0.001", ssp: "—", quote: "—", discount: "—" },
  { id: "105554", product: "Advanced Reporting", rc: "RC-2047", contract: "ACME-2026", start: "09/01/2026", end: "08/31/2027", qty: "1", rate: "$350.00", ssp: "$350.00", quote: "Q-8880", discount: "—" },
  { id: "105555", product: "Premium SLA", rc: "RC-2048", contract: "—", start: "08/01/2026", end: "07/31/2027", qty: "1", rate: "$900.00", ssp: "$900.00", quote: "Q-8882", discount: "10%" },
  { id: "105556", product: "Training Credits", rc: "—", contract: "—", start: "08/05/2026", end: "—", qty: "4", rate: "$250.00", ssp: "—", quote: "—", discount: "—" },
  { id: "105557", product: "Dedicated IP", rc: "—", contract: "ACME-2026", start: "08/01/2026", end: "—", qty: "1", rate: "$75.00", ssp: "—", quote: "—", discount: "—" },
];
const FLOW_PRODUCT_COLUMNS: TableColumn[] = [
  { key: "pid", header: "ID" }, { key: "product", header: "Product" }, { key: "rc", header: "Revenue contract" }, { key: "contract", header: "Contract" },
  { key: "start", header: "Start date" }, { key: "end", header: "End date" }, { key: "qty", header: "Quantity", numeric: true },
  { key: "rate", header: "Rate", numeric: true }, { key: "ssp", header: "SSP", numeric: true }, { key: "quote", header: "Quote" },
  { key: "discount", header: "Discount", numeric: true }, { key: "actions", header: "Actions", alignment: "end", width: "112px" },
];
const flowProductRow = (p: FlowProduct): TableRow => ({
  id: p.id, pid: p.id,
  product: <Cell type="link" label={p.product} onClick={() => {}} />,
  rc: p.rc, contract: p.contract, start: p.start, end: p.end, qty: p.qty, rate: p.rate, ssp: p.ssp,
  quote: p.quote === "—" ? "—" : <Cell type="link" label={p.quote} onClick={() => {}} />,
  discount: p.discount,
  actions: <Cell type="actionIcons" alignment="end" actions={[{ label: "Edit", icon: "edit" }, { label: "Delete", icon: "delete" }]} />,
});

const FLOW_TIME_ZONES = [{ value: "asia-bangkok", label: "Asia/Bangkok" }, { value: "america-denver", label: "America/Denver" }, { value: "europe-london", label: "Europe/London" }];
const FLOW_CURRENCIES = [{ value: "usd", label: "USD · US Dollar" }, { value: "eur", label: "EUR · Euro" }, { value: "gbp", label: "GBP · Pound sterling" }];
const FLOW_CYCLES = [{ value: "monthly", label: "MONTHLY" }, { value: "quarterly", label: "QUARTERLY" }, { value: "annually", label: "ANNUALLY" }];
const FLOW_NONE = [{ value: "none", label: "None" }];
const FLOW_LEGAL_ENTITIES: LookupRow[] = [
  { id: "le-1", name: "Parent Co", country: "United States" },
  { id: "le-2", name: "EU Subsidiary", country: "Ireland" },
  { id: "le-3", name: "APAC Holdings", country: "Singapore" },
];
const FLOW_LEGAL_COLUMNS: TableColumn[] = [{ key: "name", header: "Legal entity" }, { key: "country", header: "Country" }];
const FLOW_PRODUCT_LOOKUP: LookupRow[] = [
  { id: "pr-1", name: "On-Demand Virtual", category: "Usage" },
  { id: "pr-2", name: "Platform Access — Gold", category: "Subscription" },
  { id: "pr-3", name: "Support — Premium", category: "Service" },
  { id: "pr-4", name: "Cloud Storage Pro", category: "Subscription" },
  { id: "pr-5", name: "SSO Add-on", category: "Add-on" },
];
const FLOW_PRODUCT_LOOKUP_COLUMNS: TableColumn[] = [{ key: "name", header: "Product" }, { key: "category", header: "Category" }];
const FLOW_CONTRACTS: LookupRow[] = [{ id: "ct-1", name: "ACME-2026", term: "12 months" }, { id: "ct-2", name: "ACME-2027", term: "24 months" }];
const FLOW_CONTRACT_COLUMNS: TableColumn[] = [{ key: "name", header: "Contract" }, { key: "term", header: "Term" }];
const FLOW_TABS = ["Details", "Contract", "Contacts", "Account Products", "Account Packages", "Revenue Contract", "Account Docs"];
const FLOW_QUICK_LINKS = ["Tax Related List", "Subscription Configuration", "Customer Portal", "Orders", "Document Information"];
// What the accounts list can be narrowed by, and each account's value for it.
type FlowFilterKey = "id" | "name" | "type" | "status" | "cycle";
const FLOW_NO_FILTERS: Record<FlowFilterKey, string[]> = { id: [], name: [], type: [], status: [], cycle: [] };
const flowValue = (a: FlowAccount, key: FlowFilterKey) =>
  key === "id" ? a.id : key === "name" ? a.name : key === "type" ? "ACCOUNT" : key === "status" ? "Active" : "MONTHLY";
// What each page says while it boots, for screen readers.
const FLOW_LOADING_LABELS: Record<AccountFlowView, string> = {
  list: "Loading accounts", account: "Loading account", newAccount: "Loading new account",
  newProduct: "Loading new account product", provisionProduct: "Loading product", bulkProducts: "Loading products",
};
const flowUsDate = (iso: string) => (iso ? `${iso.slice(5, 7)}/${iso.slice(8, 10)}/${iso.slice(0, 4)}` : "—");
export function AccountFlowDemo({ stage = "desktop", start = "list", loading = false }: { stage?: string; start?: AccountFlowView; loading?: boolean }) {
  const bootNavFill = useBootNavFill();
  const [view, setView] = useState<AccountFlowView>(start);
  const [from, setFrom] = useState(start);
  const [dark, setDark] = useState(false);
  const [density, setDensity] = useState<AppHeaderDensity>("default");
  // The rail starts open, at 170px, the way the Cobalt screens draw it; on a phone-width stage the nav is a
  // drawer over the page, so there it starts away.
  const [navOpen, setNavOpen] = useState(stage !== "phone");
  const [accounts, setAccounts] = useState(FLOW_ACCOUNTS);
  const [productsBy, setProductsBy] = useState<Record<string, FlowProduct[]>>({ "72082": FLOW_PRODUCTS });
  const [accountId, setAccountId] = useState("72082");
  const [tab, setTab] = useState("details");
  const [notice, setNotice] = useState("");
  const [query, setQuery] = useState("");
  const [picks, setPicks] = useState(FLOW_NO_FILTERS);
  const [listPage, setListPage] = useState(1);
  // 25 a page, so the rows fill the page rather than leaving the table's box half empty.
  const [listSize, setListSize] = useState(25);
  // How the accounts list shows: Table View by default, List View when picked in the Toolbar.
  const [listView, setListView] = useState("table");
  const [prodPage, setProdPage] = useState(1);
  const [prodSize, setProdSize] = useState(10);
  // The screen holds whether the top has scrolled away; each pattern only reports the crossing.
  const [compact, setCompact] = useState(false);
  const newAccountForm = useId();
  const newProductForm = useId();

  const go = (next: AccountFlowView) => { setCompact(false); setView(next); };
  // The Start control in the playground jumps to a page.
  if (from !== start) { setFrom(start); go(start); }
  const account = accounts.find((a) => a.id === accountId) ?? accounts[0];
  const products = productsBy[account.id] ?? [];
  const toList = () => { setNotice(""); go("list"); };
  const openAccount = (id: string, toTab = "details") => { setAccountId(id); setTab(toTab); setProdPage(1); setNotice(""); go("account"); };

  // Accounts list.
  const filterSets: { key: FlowFilterKey; label: string; options: string[] }[] = [
    { key: "id", label: "Account ID", options: accounts.map((a) => a.id) },
    { key: "name", label: "Account name", options: accounts.map((a) => a.name) },
    { key: "type", label: "Type", options: ["ACCOUNT"] },
    { key: "status", label: "Status", options: ["Active", "Inactive"] },
    { key: "cycle", label: "Billing cycle", options: ["MONTHLY", "QUARTERLY", "ANNUALLY"] },
  ];
  // Each filter lets several values be ticked; an account shows when it matches every filter that has any.
  const found = accounts
    .filter((a) => `${a.id} ${a.name}`.toLowerCase().includes(query.toLowerCase()))
    .filter((a) => filterSets.every((f) => picks[f.key].length === 0 || picks[f.key].includes(flowValue(a, f.key))));
  const chips = filterSets.map((f) => {
    const on = picks[f.key];
    return (
      <Dropdown
        key={f.key} trigger="filter" size="sm" label={f.label} multiple closeOnSelect={false}
        text={on.length === 0 ? undefined : on.length === 1 ? on[0] : `${on.length} selected`}
        items={f.options.map((o) => ({ id: o, label: o, selected: on.includes(o) }))}
        onSelect={(id) => {
          setPicks((old) => ({ ...old, [f.key]: old[f.key].includes(id) ? old[f.key].filter((x) => x !== id) : [...old[f.key], id] }));
          setListPage(1);
        }}
      />
    );
  });
  const listStart = (listPage - 1) * listSize;
  const listRows: TableRow[] = found.slice(listStart, listStart + listSize).map((a) => ({
    id: a.id,
    // The ID is a link Cell: blue, so it reads as the way into the account.
    accountId: <Cell type="link" label={a.id} onClick={() => openAccount(a.id)} />,
    name: a.name, type: "ACCOUNT", cycle: "MONTHLY",
    status: <Cell type="badge" label="Active" intent="success" />,
    approval: a.approval ? <Cell type="badge" label={a.approval} intent="neutral" /> : "—",
    actions: <Cell type="actionIcons" alignment="end" actions={[{ label: "Edit", icon: "edit", onClick: () => openAccount(a.id) }, { label: "Delete", icon: "delete", onClick: () => setAccounts((old) => old.filter((x) => x.id !== a.id)) }]} />,
  }));
  const listHeader = (
    // The page's own actions live here, not in the Toolbar, which keeps finding and viewing.
    <PageHeader
      // The list is the Accounts section's own page: the title is the section, so the trail is Home › Accounts.
      title="Accounts" sticky={compact}
      breadcrumbs={[{ label: "Home", href: "#" }]}
      actions={<><Button size="sm" iconStart="download">Export</Button><Button size="sm" emphasis="strong" intent="brand" iconStart="add" onClick={() => go("newAccount")}>New</Button></>}
    />
  );
  const list = (
    <ListPage
      label="Accounts"
      toolbar={
        <Toolbar
          label="Accounts"
          filters={<>{chips}</>} filterCount={filterSets.filter((f) => picks[f.key].length > 0).length}
          onReset={() => { setPicks(FLOW_NO_FILTERS); setListPage(1); }}
          searchValue={query} onSearchChange={(v) => { setQuery(v); setListPage(1); }} searchPlaceholder="Search in list"
          views={[{ id: "table", label: "Table View" }, { id: "list", label: "List View" }]} view={listView} onViewChange={setListView} onRefresh={() => {}}
        />
      }
      pagination={<Pagination total={found.length} page={listPage} onPageChange={setListPage} pageSize={listSize} onPageSizeChange={(n) => { setListSize(n); setListPage(1); }} label="Accounts" />}
    >
      {listView === "list" ? (
        // List View: the same accounts as kit ListView rows; a row opens the account, with the table's Edit and Delete.
        <ListView
          label="Accounts" interaction="drill" onOpen={(id) => openAccount(id)}
          onAction={(id, action) => (action === "delete" ? setAccounts((old) => old.filter((x) => x.id !== id)) : openAccount(id))}
          items={found.slice(listStart, listStart + listSize).map((a) => ({
            id: a.id, primary: a.name, secondary: `${a.id} \u00b7 ACCOUNT \u00b7 MONTHLY${a.approval ? ` \u00b7 ${a.approval}` : ""}`,
            badge: "Active", badgeIntent: "success",
            actions: [{ id: "edit", label: "Edit", icon: "edit" }, { id: "delete", label: "Delete", icon: "delete" }],
          }))}
        />
      ) : (
        <Table columns={FLOW_ACCOUNT_COLUMNS} rows={listRows} emptyLabel="No accounts match the search and filters." />
      )}
    </ListPage>
  );

  // One account.
  const tabs: TabItem[] = FLOW_TABS.map((label) => {
    const id = label === "Details" ? "details" : label === "Account Products" ? "products" : label.toLowerCase().replace(/\s+/g, "-");
    return id === "products" ? { id, label, count: products.length, countLabel: "products" } : { id, label };
  });
  const tabLabel = tabs.find((t) => t.id === tab)?.label ?? "Details";
  const details = (
    // One full-width column: the account's Sections stack, all but Account information closed at start.
    <div className="layout-stack">
      <Section title="Account information" collapsible>
        {/* Labels at the start here only; the RecordPage keeps the other Sections' labels on top. */}
        <Form columns={2} labelPosition="start">
          <FormDisplay label="Account name" value={account.name} />
          <FormDisplay label="Account type" value="ACCOUNT" />
          <FormDisplay label="View recent invoices" value={<Link onClick={() => {}}>Invoices</Link>} />
          <FormDisplay label="Total due in collections" value="$0.00" />
          <FormDisplay label="Account ledger number" value={<Link onClick={() => {}}>65550</Link>} />
          <FormDisplay label="Status" value={<Badge intent="success">Active</Badge>} />
          <FormDisplay label="Legal entity" value={<Link onClick={() => {}}>Parent Co</Link>} />
          <FormDisplay label="Invoicing time zone" value="Asia/Bangkok" />
          <FormDisplay label="Invoice currency" value="Dollars" />
          <FormDisplay label="Reporting currency" value="USD" />
        </Form>
      </Section>
      <Section title="Billing profile" collapsible defaultExpanded={false}>
        <Form columns={2} labelPosition="start">
          <FormDisplay label="Default billing cycle" value="MONTHLY" />
          <FormDisplay label="Billing cycle closing day" value="31" />
          <FormDisplay label="Payment terms (net)" value="30" />
          <FormDisplay label="Payment method" value="Manual payment" />
          <FormDisplay label="Invoice template" value="Standard invoice" />
          <FormDisplay label="Dunning process" value="None" />
        </Form>
      </Section>
      <Section title="Invoices" collapsible defaultExpanded={false}>
        <Table
          columns={[{ key: "invoice", header: "Invoice" }, { key: "date", header: "Date" }, { key: "amount", header: "Amount", numeric: true }, { key: "status", header: "Status" }]}
          rows={[
            { id: "i1", invoice: <Cell type="link" label="INV-30211" onClick={() => {}} />, date: "08/31/2026", amount: "$10.15", status: <Cell type="badge" label="Open" intent="info" /> },
            { id: "i2", invoice: <Cell type="link" label="INV-29874" onClick={() => {}} />, date: "07/31/2026", amount: "$1,240.00", status: <Cell type="badge" label="Paid" intent="success" /> },
          ]}
        />
      </Section>
      <Section title="Account products" collapsible defaultExpanded={false}>
        <Table columns={FLOW_PRODUCT_COLUMNS.slice(0, 5)} rows={products.slice(0, 5).map(flowProductRow)} emptyLabel="No products on this account yet." />
      </Section>
      <Section title="System information" collapsible defaultExpanded={false}>
        <Form labelPosition="start">
          <FormDisplay label="Account ID" value={account.id} />
          <FormDisplay label="Created by" value="Admin · 08/29/2022" />
          <FormDisplay label="Modified by" value="Admin · 09/15/2024" />
        </Form>
      </Section>
      <Section title="Payments & aging" collapsible defaultExpanded={false}>
        <Form labelPosition="start">
          <FormDisplay label="Current" value="$10.15" />
          <FormDisplay label="1–30" value="$0.00" />
          <FormDisplay label="31–60" value="$0.00" />
          <FormDisplay label="61–90" value="$0.00" />
          <FormDisplay label="90+" value="$0.00" />
          <FormDisplay label="Total balance" value="$10.15" />
        </Form>
      </Section>
      <Section title="Shipping address" collapsible defaultExpanded={false}>
        <FormDisplay label="Address" value={<>{account.name}<br />123 Market Street, Suite 400<br />San Francisco, CA 94105<br />United States</>} />
      </Section>
      <Section title="Quick links" collapsible defaultExpanded={false}>
        <LinkList label="Quick links" items={FLOW_QUICK_LINKS.map((l) => ({ id: l, label: l, onClick: () => {} }))} />
      </Section>
    </div>
  );
  const prodStart = (prodPage - 1) * prodSize;
  const productList = (
    <Section title="Account products">
      <Table columns={FLOW_PRODUCT_COLUMNS} rows={products.slice(prodStart, prodStart + prodSize).map(flowProductRow)} emptyLabel="No products on this account yet." />
      <Pagination total={products.length} page={prodPage} onPageChange={setProdPage} pageSize={prodSize} onPageSizeChange={(n) => { setProdSize(n); setProdPage(1); }} label="Account products" />
    </Section>
  );
  const record = (
    <RecordPage
      label="Account" onStickyChange={setCompact} labelPosition="top"
      header={
        <PageHeader
          breadcrumbs={[{ label: "Home", href: "#" }, { label: "Accounts", onClick: toList }]}
          title={account.name} badge="Active" badgeIntent="success" sticky={compact}
          moreActions={[{ id: "edit", label: "Edit", icon: "edit" }, { divider: true }, { id: "delete", label: "Delete", icon: "delete", danger: true }]} onMoreSelect={() => {}}
          actions={
            <>
              <Button size="sm" iconStart="content_copy">Copy</Button>
              {tab === "products"
                ? <Button size="sm" emphasis="strong" intent="brand" iconStart="add" onClick={() => go("newProduct")}>New account product</Button>
                : <Button size="sm" emphasis="strong" intent="brand" iconStart="add" onClick={() => go("newAccount")}>New</Button>}
            </>
          }
        />
      }
      tabs={<Tabs label="What belongs to this account" items={tabs} value={tab} onChange={setTab} />}
      notice={notice ? <Callout intent="success" closeButton onDismiss={() => setNotice("")}>{notice}</Callout> : undefined}
      summary={
        tab === "details" ? (
          <Scoreboard
            label="Account numbers"
            items={[
              { id: "name", title: "Name", metric: account.name, metadata: "Monthly" },
              { id: "revenue", title: "Total revenue", metric: "$500,634.36", metadata: "Lifetime" },
              { id: "balance", title: "Outstanding balance", metric: "$0.00", metadata: "Current" },
              { id: "activated", title: "Activated", metric: "08/29/2022", metadata: "Since" },
              { id: "next", title: "Next payment", metric: "08/29/2022" },
            ]}
          />
        ) : undefined
      }
    >
      {tab === "details" ? details : tab === "products" ? productList : (
        <Section title={tabLabel}>
          <EmptyState icon="folder_open" title={`No ${tabLabel.toLowerCase()} yet`} description={`${tabLabel} for this account show here.`} />
        </Section>
      )}
    </RecordPage>
  );

  // New account.
  const newAccountSections = [
    {
      title: "Account information", collapsible: true,
      content: (
        <>
          <Input label="Account name" name="name" placeholder="e.g. Acme Corp" required />
          <Select label="Account type" name="type" options={[{ value: "account", label: "ACCOUNT" }]} defaultValue="account" />
          <Lookup label="Parent account" name="parent" columns={ACCOUNT_LOOKUP_COLUMNS} rows={PARENT_ACCOUNTS} clearable />
          <Lookup label="Legal entity" name="legalEntity" columns={FLOW_LEGAL_COLUMNS} rows={FLOW_LEGAL_ENTITIES} clearable />
          <Select label="Invoicing time zone" name="timeZone" options={FLOW_TIME_ZONES} defaultValue="asia-bangkok" />
          <Select label="Invoice currency" name="currency" options={FLOW_CURRENCIES} defaultValue="usd" />
          <Input label="External account ID" name="externalId" placeholder="Enter a value" />
          <Input label="Tax ID" name="taxId" placeholder="Enter a value" />
          <Input label="Customer characteristic" name="characteristic" placeholder="Enter a value" />
          <Input label="Vendor customer number" name="vendorNumber" placeholder="Enter a value" />
          <Checkbox label="Restrict rate hierarchy" name="restrictRates" />
          <Checkbox label="Allow different currency" name="differentCurrency" />
        </>
      ),
    },
    {
      title: "Billing profile", collapsible: true,
      content: (
        <>
          <Select label="Default billing cycle" name="cycle" options={FLOW_CYCLES} defaultValue="monthly" />
          <Select label="Billing cycle closing day" name="closingDay" options={CLOSING_DAYS} defaultValue="31" />
          <Input label="Payment terms (net)" name="terms" placeholder="e.g. 30" />
          <Lookup label="Invoice template" name="template" columns={TEMPLATE_COLUMNS} rows={INVOICE_TEMPLATES} clearable />
          <RadioGroup legend="Payment method" name="paymentMethod" orientation="horizontal" defaultValue="manual" options={[{ value: "electronic", label: "Electronic payment" }, { value: "manual", label: "Manual payment" }]} />
          <RadioGroup legend="Payment and credit allocation method" name="allocation" orientation="horizontal" defaultValue="invoice" options={[{ value: "invoice", label: "Allocate to invoice" }, { value: "detail", label: "Allocate to invoice detail" }]} />
          <Select label="E-invoice profile" name="eInvoice" options={FLOW_NONE} defaultValue="none" />
          <Select label="Dunning process" name="dunning" options={FLOW_NONE} defaultValue="none" />
          <Select label="Tax engine" name="taxEngine" options={[{ value: "na", label: "N/A (not applicable)" }]} defaultValue="na" />
          <Input label="PO number" name="po" placeholder="Enter a value" />
          <Input label="Invoice file format" name="fileFormat" placeholder="Enter a value" />
          <Checkbox label="Deliver invoices by email" name="deliverEmail" />
          <Checkbox label="Deliver invoices by mail" name="deliverMail" />
          <Checkbox label="Manual closing" name="manualClosing" defaultChecked />
          <Checkbox label="Approve invoices before delivery" name="approve" defaultChecked />
          <Checkbox label="Allow event based billing" name="eventBilling" />
          <Checkbox label="Disable PDF generation on invoice close" name="noPdf" />
        </>
      ),
    },
    {
      title: "Billing contact", collapsible: true,
      content: (
        <>
          <Input label="Bill to" name="billTo" placeholder="Enter a value" />
          <Input label="Attn" name="attn" placeholder="Enter a value" />
          <Input label="Email" name="email" type="email" placeholder="Enter a value" />
          <Input label="Phone" name="phone" placeholder="Enter a value" />
          <Input label="Address 1" name="address1" placeholder="Enter a value" />
          <Input label="Address 2" name="address2" placeholder="Enter a value" />
          <Input label="City" name="city" placeholder="Enter a value" />
          <Input label="State / Province" name="state" placeholder="Enter a value" />
          <Input label="ZIP / Postal code" name="zip" placeholder="Enter a value" />
          <Select label="Country" name="country" options={COUNTRIES} placeholder="Select a country" />
          <Input label="Fax" name="fax" placeholder="Enter a value" />
        </>
      ),
    },
    {
      title: "Shipping address", collapsible: true, defaultExpanded: false,
      content: (
        <>
          <Input label="Address 1" name="shipAddress1" placeholder="Enter a value" />
          <Input label="Address 2" name="shipAddress2" placeholder="Enter a value" />
          <Input label="City" name="shipCity" placeholder="Enter a value" />
          <Input label="ZIP / Postal code" name="shipZip" placeholder="Enter a value" />
        </>
      ),
    },
    {
      title: "Statement configuration", collapsible: true, defaultExpanded: false,
      content: (
        <>
          <Select label="Statement run" name="statementRun" options={STATEMENT_RUNS} defaultValue="monthly" />
          <Checkbox label="Include zero balances" name="zeroBalance" />
        </>
      ),
    },
    {
      title: "Locale information", collapsible: true, defaultExpanded: false,
      content: <Select label="Date format" name="dateFormat" options={DATE_FORMATS} defaultValue="mdy" />,
    },
  ];
  const newAccount = (
    <FormPage
      label="New account" onStickyChange={setCompact}
      header={
        <PageHeader
          breadcrumbs={[{ label: "Home", href: "#" }, { label: "Accounts", onClick: toList }]} title="New account" sticky={compact}
          actions={<><Button size="sm" onClick={toList}>Cancel</Button><Button size="sm" emphasis="strong" intent="brand" type="submit" form={newAccountForm}>Submit</Button></>}
        />
      }
      notice={<Callout intent="info">Use this form to manage general account information as well as the default billing information for the account.</Callout>}
    >
      <Form
        id={newAccountForm} columns={2} labelPosition="start" sections={newAccountSections}
        onSubmit={(data) => {
          const name = String(data.get("name") || "").trim() || "New account";
          const id = String(Math.max(...accounts.map((a) => Number(a.id))) + 1);
          setAccounts((old) => [{ id, name }, ...old]);
          setProductsBy((old) => ({ ...old, [id]: [] }));
          openAccount(id);
          setNotice(`Created account ${name}.`);
        }}
      />
    </FormPage>
  );

  // New product on the account.
  const newProduct = (
    <FormPage
      label="New account product" onStickyChange={setCompact}
      header={
        <PageHeader
          breadcrumbs={[{ label: "Home", href: "#" }, { label: "Accounts", onClick: toList }, { label: account.name, onClick: () => openAccount(account.id, "products") }]}
          title="New account product" badge="Active" badgeIntent="success" sticky={compact}
          actions={<><Button size="sm" onClick={() => openAccount(account.id, "products")}>Cancel</Button><Button size="sm" emphasis="strong" intent="brand" type="submit" form={newProductForm}>Next</Button></>}
        />
      }
    >
      <Form
        id={newProductForm} columns={2}
        sections={[{
          title: "Product details", collapsible: true,
          content: (
            <>
              <Lookup label="Product" name="product" columns={FLOW_PRODUCT_LOOKUP_COLUMNS} rows={FLOW_PRODUCT_LOOKUP} placeholder="On-Demand Virtual" required clearable />
              <Lookup label="Look up contract" name="contract" columns={FLOW_CONTRACT_COLUMNS} rows={FLOW_CONTRACTS} clearable />
              <DatePicker label="Start date" name="start" required />
              <DatePicker label="End date" name="end" />
              <Select label="Rating method" name="rating" options={[{ value: "default", label: "Use default rating method" }, { value: "tiered", label: "Tiered" }, { value: "flat", label: "Flat rate" }]} defaultValue="default" />
            </>
          ),
        }]}
        onSubmit={(data) => {
          const picked = FLOW_PRODUCT_LOOKUP.find((r) => r.id === data.get("product"));
          const contract = FLOW_CONTRACTS.find((r) => r.id === data.get("contract"));
          const name = String(picked?.name ?? "On-Demand Virtual");
          const all = Object.values(productsBy).flat();
          const id = String(Math.max(105557, ...all.map((p) => Number(p.id))) + 1);
          const row: FlowProduct = {
            id, product: name, rc: "—", contract: String(contract?.name ?? "—"),
            start: flowUsDate(String(data.get("start") ?? "")), end: flowUsDate(String(data.get("end") ?? "")),
            qty: "1", rate: "—", ssp: "—", quote: "—", discount: "—",
          };
          setProductsBy((old) => ({ ...old, [account.id]: [row, ...(old[account.id] ?? [])] }));
          openAccount(account.id, "products");
          setNotice(`Added ${name} to ${account.name}.`);
        }}
      />
    </FormPage>
  );

  return (
    <div
      data-theme={dark ? "dark" : undefined}
      style={{
        height: 900, width: STAGE_WIDTHS[stage] ?? "100%", maxWidth: "100%", marginInline: "auto",
        border: "var(--border-width-thin) solid var(--border-neutral-subtle)", borderRadius: "var(--radius-medium)", overflow: "hidden",
      }}
    >
      <AppShell
        header={
          <AppHeader
            navOpen={navOpen} onNavToggle={() => setNavOpen((o) => !o)}
            environment="UAT-2" searchShortcut="Ctrl+K" searchGroups={SHELL_SEARCH} searchScopes={SHELL_SEARCH_SCOPES}
            actions={SHELL_HEADER_ACTIONS} onAction={() => {}}
            user={{ name: "Ana Petrovic" }} company={{ name: "Northwind Holdings" }}
            darkMode={dark} onDarkModeChange={setDark}
            density={density} onDensityChange={setDensity}
            onUserSettings={() => {}} onLogout={() => {}}
          />
        }
        nav={<AppNav items={APP_NAV} endItems={APP_NAV_END} current="accounts-account" onNavigate={(id) => { if (id === "accounts-account") toList(); }} expanded={navOpen} loadingFill={bootNavFill} />}
        navOpen={navOpen} onNavClose={() => setNavOpen(false)}
        // Only the list's header sits in the frame; the record and the forms carry their own.
        pageHeader={view === "list" ? listHeader : undefined}
        onPageHeaderStick={view === "list" ? setCompact : undefined}
        // One boot for the frame and the flow: the frame draws the line and keeps the clock, and the flow hands
        // loading to the page that is showing, so that page draws its own skeleton.
        loading={loading} loadingLabel={FLOW_LOADING_LABELS[view]}
      >
        <AccountFlow
          view={view} list={list} account={record} newAccount={newAccount} newProduct={newProduct}
          loading={loading} loadingLabel={FLOW_LOADING_LABELS[view]}
        />
      </AppShell>
    </div>
  );
}

// Playground harness: the ListDetail pattern in the AppShell frame, on Billing › Invoices. Not a kit piece. The
// screen keeps which invoice is open; ListView picks it and the pane shows it, or covers the list on a phone.
const LIST_DETAIL_INVOICES: (ListViewItem & { account: string; amount: string; due: string; period: string; status: string })[] = [
  { id: "INV-1042", primary: "INV-1042", secondary: "Apex Digital Services · $4,820.00", badge: "Overdue", badgeIntent: "danger", account: "Apex Digital Services", amount: "$4,820.00", due: "Sep 1, 2026", period: "August 2026", status: "Overdue" },
  { id: "INV-1043", primary: "INV-1043", secondary: "Northwind Traders · $1,260.00", badge: "Paid", badgeIntent: "success", account: "Northwind Traders", amount: "$1,260.00", due: "Sep 15, 2026", period: "August 2026", status: "Paid" },
  { id: "INV-1044", primary: "INV-1044", secondary: "Globex Corporation · $980.00", badge: "Draft", account: "Globex Corporation", amount: "$980.00", due: "Oct 1, 2026", period: "September 2026", status: "Draft" },
  { id: "INV-1045", primary: "INV-1045", secondary: "Initech · $2,150.00", badge: "Sent", badgeIntent: "info", account: "Initech", amount: "$2,150.00", due: "Oct 5, 2026", period: "September 2026", status: "Sent" },
  { id: "INV-1046", primary: "INV-1046", secondary: "Umbrella Corp · $3,400.00", badge: "Sent", badgeIntent: "info", account: "Umbrella Corp", amount: "$3,400.00", due: "Oct 12, 2026", period: "September 2026", status: "Sent" },
];

// Nested: the same invoices under their accounts, one level at a time, with an older paid invoice each.
type LDInvoice = (typeof LIST_DETAIL_INVOICES)[number];
const LIST_DETAIL_HISTORY: LDInvoice[] = LIST_DETAIL_INVOICES.map((inv, i) => ({
  ...inv, id: `INV-09${88 + i}`, primary: `INV-09${88 + i}`, secondary: `${inv.account} · ${inv.amount}`,
  badge: "Paid", badgeIntent: "success", period: "July 2026", due: "Aug 1, 2026", status: "Paid",
}));
const LIST_DETAIL_ALL = [...LIST_DETAIL_INVOICES, ...LIST_DETAIL_HISTORY];
const LIST_DETAIL_ACCOUNTS: ListViewItem[] = LIST_DETAIL_INVOICES.map((inv) => {
  const own = LIST_DETAIL_ALL.filter((i) => i.account === inv.account);
  return {
    id: `acct-${inv.id}`, primary: inv.account, secondary: `${own.length} invoices`, avatar: inv.account,
    children: own.map((i) => ({ id: i.id, primary: i.primary, secondary: `${i.period} · ${i.amount}`, badge: i.badge, badgeIntent: i.badgeIntent })),
  };
});

// The ListView variants the list can take: plain rows, grouped by status, the inbox template, a More menu per row,
// nested (stepping into an account), or tree (an account's invoices opening right under it).
export type ListDetailVariant = "plain" | "groups" | "template" | "actions" | "nested" | "tree";

// Groups: the queue split by where each invoice stands. Headers fold, and stay on top while their rows scroll.
const LIST_DETAIL_GROUPS = [{ id: "attention", title: "Needs Attention" }, { id: "open", title: "Open" }, { id: "paid", title: "Paid" }];
const LIST_DETAIL_GROUP_OF: Record<string, string> = { Overdue: "attention", Draft: "open", Sent: "open", Paid: "paid" };
const LIST_DETAIL_GROUPED: ListViewItem[] = LIST_DETAIL_INVOICES.map((inv) => ({ ...inv, group: LIST_DETAIL_GROUP_OF[inv.status] }));

// Template: the inbox look. The account's avatar, an unread dot on what changed, and a short status line under each.
const LIST_DETAIL_NOTES: Record<string, Pick<ListViewItem, "unread" | "message" | "messageIntent">> = {
  "INV-1042": { unread: true, message: "Card declined, retry on Friday", messageIntent: "danger" },
  "INV-1043": { message: "Payment posted to the ledger", messageIntent: "success" },
  "INV-1044": { message: "Waiting for approval", messageIntent: "warning" },
  "INV-1045": { unread: true, message: "Viewed by the customer" },
  "INV-1046": { message: "Sent on Sep 12" },
};
const LIST_DETAIL_TEMPLATE: ListViewItem[] = LIST_DETAIL_INVOICES.map((inv) => ({ ...inv, avatar: inv.account, ...LIST_DETAIL_NOTES[inv.id] }));

// Row actions: every invoice action behind one More button, the same menu as the list on ListPage.
const LIST_DETAIL_WITH_MENU: ListViewItem[] = LIST_DETAIL_INVOICES.map((inv) => ({ ...inv, menu: INVOICE_ALL_MENU }));

export function ListDetailDemo({ shell = true, stage = "desktop", picked = true, variant = "plain", layout = "side", loading = false, loadingShape }: { shell?: boolean; stage?: string; picked?: boolean; variant?: ListDetailVariant; layout?: ListDetailLayout; loading?: boolean; loadingShape?: ListDetailLoadingShape }) {
  const bootNavFill = useBootNavFill();
  const nested = variant === "nested" || variant === "tree";
  // Tree starts with the first account open, so its invoices show under it.
  const [expanded, setExpanded] = useState<string[]>([LIST_DETAIL_ACCOUNTS[0].id]);
  // Under its row, a click on the open invoice closes it again.
  const openInvoice = (id: string) => setOpenId((was) => (layout === "inline" && was === id ? null : id));
  // The rail starts open, at 170px, the way the Cobalt screens draw it; on a phone-width stage the nav is a
  // drawer over the page, so there it starts away.
  const [navOpen, setNavOpen] = useState(stage !== "phone");
  const [section, setSection] = useState("billing-invoices");
  const [dark, setDark] = useState(false);
  const [density, setDensity] = useState<AppHeaderDensity>("default");
  const [openId, setOpenId] = useState<string | null>(picked ? "INV-1042" : null);
  // Nested opens on the first account, so its invoices and the open one show together.
  const [path, setPath] = useState<string[]>(variant === "nested" ? [LIST_DETAIL_ACCOUNTS[0].id] : []);
  const invoice = LIST_DETAIL_ALL.find((i) => i.id === openId);

  const view = (
    <ListDetail
      label="Invoices"
      loading={loading}
      loadingShape={loadingShape}
      open={Boolean(invoice)}
      onBack={() => setOpenId(null)}
      backLabel="Back to invoices"
      layout={layout}
      title={invoice?.primary}
      actions={invoice && <Button size="sm" iconStart="download">Download</Button>}
      list={nested ? (
        // Accounts first; a click steps into that account's invoices, and a click on an invoice opens it beside the list.
        <ListView
          label="Accounts" selection="single" interaction="drill"
          selected={openId ? [openId] : []} onOpen={openInvoice}
          items={LIST_DETAIL_ACCOUNTS} path={path} onPathChange={setPath}
          nesting={variant === "tree" ? "expand" : "step"} expanded={expanded} onExpandedChange={setExpanded}
        />
      ) : (
        <ListView
          label="Invoices" selection="single" interaction="drill"
          selected={openId ? [openId] : []} onOpen={openInvoice}
          items={
            variant === "groups" ? LIST_DETAIL_GROUPED
              : variant === "template" ? LIST_DETAIL_TEMPLATE
              : variant === "actions" ? LIST_DETAIL_WITH_MENU
              : LIST_DETAIL_INVOICES
          }
          groups={variant === "groups" ? LIST_DETAIL_GROUPS : undefined}
          collapsible={variant === "groups"} stickyGroups={variant === "groups"}
          // View invoice in the More menu opens it beside the list, like a click on the row.
          onAction={(id, action) => { if (action === "view") setOpenId(id); }}
        />
      )}
      empty={<EmptyState icon="receipt_long" title="Pick an invoice" description="Its details show here." />}
      detail={invoice && (
        <Section title="Invoice Details">
          {/* The rows stack flush: one plain box, so the label column reads as one fill and a Section's gap stays out. */}
          <div>
            <FormDisplay label="Account" value={invoice.account} labelPosition="start" />
            <FormDisplay label="Amount" value={invoice.amount} labelPosition="start" />
            <FormDisplay label="Billing period" value={invoice.period} labelPosition="start" />
            <FormDisplay label="Due date" value={invoice.due} labelPosition="start" />
            <FormDisplay label="Status" value={<Badge intent={invoice.badgeIntent ?? "neutral"}>{invoice.status}</Badge>} labelPosition="start" />
          </div>
        </Section>
      )}
    />
  );

  if (!shell) return <div style={{ height: 560 }}>{view}</div>;
  return (
    <div
      data-theme={dark ? "dark" : undefined}
      style={{
        height: 900, width: STAGE_WIDTHS[stage] ?? "100%", maxWidth: "100%", marginInline: "auto",
        border: "var(--border-width-thin) solid var(--border-neutral-subtle)", borderRadius: "var(--radius-medium)", overflow: "hidden",
      }}
    >
      <AppShell
        header={
          <AppHeader
            navOpen={navOpen} onNavToggle={() => setNavOpen((o) => !o)}
            environment="UAT-2" searchShortcut="Ctrl+K" searchGroups={SHELL_SEARCH} searchScopes={SHELL_SEARCH_SCOPES}
            actions={SHELL_HEADER_ACTIONS} onAction={() => {}}
            user={{ name: "Ana Petrovic" }} company={{ name: "Northwind Holdings" }}
            darkMode={dark} onDarkModeChange={setDark}
            density={density} onDensityChange={setDensity}
            onUserSettings={() => {}} onLogout={() => {}}
          />
        }
        nav={<AppNav items={APP_NAV} endItems={APP_NAV_END} current={section} onNavigate={setSection} expanded={navOpen} loadingFill={bootNavFill} />}
        navOpen={navOpen} onNavClose={() => setNavOpen(false)}
        loading={loading} loadingLabel="Loading invoices"
        pageHeader={<PageHeader title="Invoices" icon="receipt_long" breadcrumbs={[{ label: "Home", href: "#" }, { label: "Billing", href: "#" }]} />}
      >
        {view}
      </AppShell>
    </div>
  );
}
