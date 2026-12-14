import type { ReactNode } from "react";
import { Accordion, type AccordionItem } from "@/ui/Accordion/Accordion";
import { Callout } from "@/ui/Callout/Callout";
import { AnchorNav, type AnchorNavProps } from "@/ui/AnchorNav/AnchorNav";
import { APP_NAV, APP_NAV_END } from "@/patterns/AppShell/appNav";
import type { ListDetailLayout } from "@/patterns/ListDetail/ListDetail";
import { AppShellDemo, DashboardDemo, FormPageDemo, AccountFlowDemo, GuidedProcessDemo, GuidedProcessPageDemo, SettingsPageDemo, ListDetailDemo, type ListDetailVariant, ListPageDemo, RecordPageDemo, AlertDialogDemo, AnchorNavDemo, ChatComposerDemo, ChatHeaderDemo, ChatListDemo, ChatMessageDemo, ChatWindowDemo, FormulaEditorDemo, CHAT_GROUPS, PLAYBOOK_ITEMS, LegendDemo, AppHeaderDemo, ButtonFilterDemo, CellTreeDemo, CellTypesDemo, SkeletonDemo, StepperDemo, type SkeletonDemoLayout, ToolbarDemo, DensityDemo, DrawerDemo, DropdownMenuDemo, FormDemo, ModalDemo, ToastDemo, calculate, type DrawerDemoContent, type FormDemoContent, type FormPagePreviewStart, type ModalDemoContent } from "./demos";
import { Density, type DensityValue } from "@/ui/Density/Density";
import { AppHeader, type AppHeaderProps } from "@/ui/AppHeader/AppHeader";
import { Avatar } from "@/ui/Avatar/Avatar";
import { AvatarGroup, type AvatarGroupItem } from "@/ui/AvatarGroup/AvatarGroup";
import { Badge } from "@/ui/Badge/Badge";
import { BadgeAlt } from "@/ui/BadgeAlt/BadgeAlt";
import { BarChart, type BarChartProps } from "@/ui/BarChart/BarChart";
import { BarChartPick } from "./BarChartPick";
import { Breadcrumb, type BreadcrumbItem } from "@/ui/Breadcrumb/Breadcrumb";
import { Button } from "@/ui/Button/Button";
import { Cascader, type CascaderOption, type CascaderProps } from "@/ui/Cascader/Cascader";
import { Calendar, type CalendarEvent, type CalendarProps, type CalendarSource } from "@/ui/Calendar/Calendar";
import { Card, type CardProps } from "@/ui/Card/Card";
import { Carousel, type CarouselProps } from "@/ui/Carousel/Carousel";
import { Cell, type CellSize, type CellTreeToggle, type CellType } from "@/ui/Cell/Cell";
import { ChatComposer, type ChatComposerProps } from "@/ui/ChatComposer/ChatComposer";
import { ChatHeader, type ChatHeaderProps } from "@/ui/ChatHeader/ChatHeader";
import { ChatList, type ChatListProps } from "@/ui/ChatList/ChatList";
import { ChatMessage, type ChatMessageProps } from "@/ui/ChatMessage/ChatMessage";
import { Checkbox } from "@/ui/Checkbox/Checkbox";
import { GlobalSearch, type GlobalSearchGroup, type GlobalSearchProps } from "@/ui/GlobalSearch/GlobalSearch";
import { Conveyor, type ConveyorProps } from "@/ui/Conveyor/Conveyor";
import { Count } from "@/ui/Count/Count";
import { FilterButton } from "@/ui/FilterButton/FilterButton";
import { ButtonGroup } from "@/ui/ButtonGroup/ButtonGroup";
import { DataGrid, type DataGridColumn, type DataGridProps, type DataGridRow } from "@/ui/DataGrid/DataGrid";
import { FormLayoutContext } from "@/ui/Form/FormContext";
import { DatePicker, type DatePickerProps } from "@/ui/DatePicker/DatePicker";
import { Dropdown, type DropdownEntry, type DropdownProps } from "@/ui/Dropdown/Dropdown";
import { Form, type FormProps, type FormLabelWidth } from "@/ui/Form/Form";
import { GuidedProcess, type GuidedProcessAction, type GuidedProcessPanelProps, type GuidedProcessStep } from "@/ui/GuidedProcess/GuidedProcess";
import { FormDisplay, type FormDisplayProps } from "@/ui/FormDisplay/FormDisplay";
import { EmptyState, type EmptyStateProps } from "@/ui/EmptyState/EmptyState";
import { FormulaEditor, type FormulaEditorProps } from "@/ui/FormulaEditor/FormulaEditor";
import { HeaderCell } from "@/ui/HeaderCell/HeaderCell";
import { HelpPopover, type HelpPopoverProps } from "@/ui/HelpPopover/HelpPopover";
import { Icon } from "@/ui/Icon/Icon";
import { Illustration, type IllustrationName, type IllustrationProps } from "@/ui/Illustration/Illustration";
import { Input, type InputProps } from "@/ui/Input/Input";
import { LineChart, type LineChartProps } from "@/ui/LineChart/LineChart";
import { Sparkline, type SparklineProps } from "@/ui/Sparkline/Sparkline";
import { RadarChart, type RadarChartProps } from "@/ui/RadarChart/RadarChart";
import { WaterfallChart, type WaterfallChartProps } from "@/ui/WaterfallChart/WaterfallChart";
import { Heatmap, type HeatmapProps } from "@/ui/Heatmap/Heatmap";
import { FunnelChart, type FunnelChartProps } from "@/ui/FunnelChart/FunnelChart";
import { ScatterChart, type ScatterChartProps } from "@/ui/ScatterChart/ScatterChart";
import { LoadingLine, type LoadingLineProps } from "@/ui/LoadingLine/LoadingLine";
import { Logo } from "@/ui/Logo/Logo";
import { Legend, type LegendProps } from "@/ui/Legend/Legend";
import { Link } from "@/ui/Link/Link";
import { LinkList, type LinkListItem } from "@/ui/LinkList/LinkList";
import { ListView, type ListViewItem } from "@/ui/ListView/ListView";
import { Lookup, type LookupProps, type LookupRow } from "@/ui/Lookup/Lookup";
import { LogoAI } from "@/ui/LogoAI/LogoAI";
import { PageHeader, type PageHeaderProps } from "@/ui/PageHeader/PageHeader";
import { PieChart, type PieChartProps } from "@/ui/PieChart/PieChart";
import { Pagination, type PaginationProps } from "@/ui/Pagination/Pagination";
import { Meter, type MeterProps } from "@/ui/Meter/Meter";
import { ProgressBar, type ProgressBarProps } from "@/ui/ProgressBar/ProgressBar";
import { RadioGroup, type RadioGroupOption } from "@/ui/RadioGroup/RadioGroup";
import { Scoreboard, type ScoreboardItem, type ScoreboardProps } from "@/ui/Scoreboard/Scoreboard";
import { Section, type SectionProps } from "@/ui/Section/Section";
import { Segmented, type SegmentedProps } from "@/ui/Segmented/Segmented";
import { TextLoader, type TextLoaderProps } from "@/ui/TextLoader/TextLoader";
import { Skeleton } from "@/ui/Skeleton/Skeleton";
import { BootPlayer, type BootSpeed } from "./BootPlayer";
import { Spinner, type SpinnerProps } from "@/ui/Spinner/Spinner";
import { Steps, type StepsProps } from "@/ui/Steps/Steps";
import { Select, type SelectProps } from "@/ui/Select/Select";
import { AppNav, type AppNavProps } from "@/ui/AppNav/AppNav";
import { Switch, type SwitchProps } from "@/ui/Switch/Switch";
import { Tabs, type TabItem, type TabsProps } from "@/ui/Tabs/Tabs";
import { Table, type TableColumn, type TableProps, type TableRow } from "@/ui/Table/Table";
import { Textarea, type TextareaProps } from "@/ui/Textarea/Textarea";
import { NavTile } from "@/ui/NavTile/NavTile";
import { Timeline, type TimelineItem, type TimelineProps } from "@/ui/Timeline/Timeline";
import { Toolbar } from "@/ui/Toolbar/Toolbar";
import { Tooltip, type TooltipProps } from "@/ui/Tooltip/Tooltip";
import { TreeView, type TreeItem, type TreeViewProps } from "@/ui/TreeView/TreeView";
import { UsageBar, type UsageBarFigure, type UsageBarSegment } from "@/ui/UsageBar/UsageBar";
import { UsageList, type UsageListItem } from "@/ui/UsageList/UsageList";

export type Props = Record<string, unknown>;
// A start label needs a box wide enough for its column beside the field. A field on the sm or lg column needs that
// box narrower or wider than the kit's 234 by exactly the difference, so md keeps the width it always had.
const COLUMN_STEP = { sm: -94, md: 0, lg: 86 } as const;
const fieldBox = (p: Props, top: number, start: number) =>
  p.labelPosition === "start" ? start + COLUMN_STEP[(p.labelWidth as "sm" | "md" | "lg" | undefined) ?? "md"] : top;
// Contract examples name the sample as {sections} and {endSections}; swap in the real arrays.
const sideNavProps = (p: Props) => ({
  ...p,
  items: typeof p.items === "string" || !p.items ? APP_NAV : p.items,
  endItems: typeof p.endItems === "string" ? APP_NAV_END : p.endItems,
}) as unknown as AppNavProps;

export interface Entry {
  render: (p: Props) => ReactNode;
  /** Starting props for the Preview tab, on top of contract defaults. */
  preview: Props;
  /** Master hint. Defaults to "Toggle ... to preview every X combination." */
  hint?: string;
  /** Contract props kept out of the control panel, e.g. a controlled open flag. A function reads the current
   *  state, for a control that only means something in one of the entry's modes. */
  hide?: string[] | ((p: Props) => string[]);
  /** Code-only props for snippets, e.g. { onCancel: "{close}" }. Values in braces print as expressions. */
  snippet?: Props;
  /** Full-width piece. Stage and examples stack it at a readable width. */
  block?: boolean;
  /** Variants stack their items top to bottom instead of side by side, like form fields. */
  column?: boolean;
  /** Variants stack their items top to bottom with no gap, like rows of one list. */
  flush?: boolean;
  /** With block: use the whole stage width instead of 720px, for full-width bars like AppHeader. */
  wide?: boolean;
  /** Playground-only radio controls that are not contract props. normalize turns them into real props. */
  extras?: Record<string, { values: string[]; default: string }>;
  // What a control is called, when the prop's own name does not read as the question the control asks.
  labels?: Record<string, string>;
  /** Playground-only on/off switches, shown as a Content group, like Figma boolean properties. A key that is a real
   *  boolean prop sets it (labelled here instead of under States); other keys are read by normalize to drop parts. */
  toggles?: Record<string, { label: string; default: boolean }>;
  /** Control panel width in px on this page only, when its chips don't fit the default 248. */
  panelWidth?: number;
  /** Fills in props a combination needs, e.g. an icon for icon-only. */
  normalize?: (p: Props) => Props;
  card: ReactNode;
  /** Gallery card shows the start of a wide bar at full size, cropped and fading at the end, instead of shrinking it. */
  cardCrop?: boolean;
  /** Patterns only: the whole screen, rendered at page size and scaled down to the card. The patterns gallery
   *  shows this instead of card, so a blueprint reads as the screen it builds. */
  page?: ReactNode;
}

const STEPS = ["Setup", "Map Columns", "Billing IDs", "Usage IDs", "Activate"];

// A plan's usage: one limit well under, one past 80%, one fully used.
const USAGE_ITEMS: UsageListItem[] = [
  { id: "storage", label: "Storage", used: 32, limit: 50, unit: "GB" },
  { id: "api", label: "API calls", used: 8420, limit: 10000, note: "Resets on Oct 1" },
  { id: "seats", label: "Seats", used: 12, limit: 12, note: "All seats in use" },
];
// UsageBar sample: credits from three sources, part spent and part still to spend.
const USAGE_BAR_SEGMENTS: UsageBarSegment[] = [
  { id: "free", value: 150, intent: "mint", label: "Free credits", note: "150 used · ran out Oct 12", legend: "Free credits" },
  { id: "plan", value: 330, intent: "purple", label: "AI plan", note: "330 used", legend: "AI plan" },
  { id: "plan-left", value: 670, kind: "left", label: "670 left in the AI plan", note: "renews Nov 9" },
  { id: "topup-left", value: 500, kind: "left", label: "500 left in the top-up", note: "no end date" },
];
const USAGE_BAR_FIGURES: UsageBarFigure[] = [
  { value: "480", label: "used so far · 24 today so far", at: "start" },
  { value: "1,170", label: "left · 71% · lasts to the end of the period at this pace", at: "left" },
  { value: "1,650", label: "available", at: "end" },
];
// ListView sample rows: invoices with a status badge, split into two groups when the Groups switch is on.
const LIST_VIEW_ITEMS: ListViewItem[] = [
  { id: "inv-1042", primary: "INV-1042", secondary: "Apex Digital Services · $4,820.00", icon: "receipt_long", badge: "Overdue", badgeIntent: "danger", group: "due" },
  { id: "inv-1044", primary: "INV-1044", secondary: "Globex Corporation · $980.00", icon: "receipt_long", badge: "Draft", group: "due" },
  { id: "inv-1045", primary: "INV-1045", secondary: "Initech · $2,150.00", icon: "receipt_long", badge: "Sent", badgeIntent: "info", group: "due" },
  { id: "inv-1043", primary: "INV-1043", secondary: "Northwind Traders · $1,260.00", icon: "receipt_long", badge: "Paid", badgeIntent: "success", group: "done" },
  { id: "inv-1041", primary: "INV-1041", secondary: "Umbrella Corp · $3,400.00", icon: "receipt_long", badge: "Paid", badgeIntent: "success", group: "done" },
];
const LIST_VIEW_GROUPS = [{ id: "due", title: "Due" }, { id: "done", title: "Settled" }];

const QUICK_LINK_ITEMS: LinkListItem[] = [
  { id: "tax", label: "Tax Related List" }, { id: "subscription", label: "Subscription Configuration" },
  { id: "portal", label: "Customer Portal" }, { id: "orders", label: "Orders" }, { id: "documents", label: "Document Information" },
];

const GUIDED_STEPS: GuidedProcessStep[] = [
  { title: "Choose the file", tasks: [{ label: "Pick where it comes from", done: true }, { label: "Upload the file" }, { label: "Pick the month" }] },
  { title: "Map the columns", tasks: [{ label: "Account column", done: true }, { label: "Quantity column" }, { label: "Date column" }] },
  { title: "Check the rows", tasks: [{ label: "Look over the preview" }, { label: "Decide on rows with errors" }] },
  { title: "Import", tasks: [{ label: "Name the batch" }, { label: "Submit" }] },
];
const GUIDED_ACTIONS: GuidedProcessAction[] = [
  { id: "cancel", label: "Cancel", icon: "close" }, { id: "save", label: "Save", icon: "save" }, { id: "skip", label: "Skip", icon: "skip_next" }, { id: "continue", label: "Continue" },
];

const PAGE_SECTION_ITEMS = [
  { id: "demo-details", label: "Details" },
  { id: "demo-billing", label: "Billing" },
  { id: "demo-usage", label: "Usage" },
  { id: "demo-history", label: "History" },
];
const ANCHOR_SAMPLES: Record<string, unknown> = { "{sections}": PAGE_SECTION_ITEMS };

const CELL_SAMPLES: Record<CellType, Props> = {
  text: { label: "INV-1042" },
  link: { label: "Acme Inc.", href: "#" },
  avatar: { name: "Maya Chen", label: "maya@acme.com", src: "/faces/maya-chen.jpg" },
  avatarGroup: { label: "Owners", people: [{ name: "Maya Chen", src: "/faces/maya-chen.jpg" }, { name: "Noah Williams", src: "/faces/noah-williams.jpg" }, { name: "Iris Okafor", src: "/faces/iris-okafor.jpg" }, { name: "Jordan Lee", src: "/faces/jordan-lee.jpg" }] },
  file: { label: "invoice-1042.pdf" },
  payment: { label: "Visa ending 4242" },
  badge: { label: "Paid", intent: "success" },
  badges: { badges: [{ label: "Usage", intent: "info" }, { label: "Annual", intent: "neutral" }] },
  trendPositive: { value: "12%" },
  trendNegative: { value: "4%" },
  progress: { value: 64, label: "Onboarding" },
  actions: { actions: [{ label: "View" }, { label: "Send" }] },
  actionIcons: { actions: [{ label: "Edit", icon: "edit" }, { label: "Download", icon: "download" }, { label: "Delete", icon: "delete" }] },
  actionMenu: { label: "Row actions", actions: [{ label: "View" }, { label: "Download" }, { label: "Delete", icon: "delete", emphasis: "strong", intent: "danger" }] },
  checkbox: { label: "INV-1042" },
  tree: { label: "Acme Holdings" },
  number: { value: 4321 },
  date: { value: "2024-03-12" },
  status: { label: "Warning", intent: "warning" },
  switch: { label: "Auto-renew", defaultChecked: true },
  popupTrigger: { label: "3 contacts" },
  redirect: { label: "Open billing run", href: "#" },
  textBlock: { label: "Billed yearly in advance. Usage above the plan is billed monthly in arrears at the list price." },
};

// Table samples. Contract examples name them as {invoiceColumns}, {invoices}, {total}, {accountColumns}, {accounts}.
const INVOICE_COLUMNS: TableColumn[] = [
  { key: "invoice", header: "Invoice", emphasis: true },
  { key: "status", header: "Status" },
  { key: "method", header: "Method" },
  { key: "amount", header: "Amount", numeric: true },
];
const INVOICES: TableRow[] = [
  ["INV001", "Paid", "Credit Card", "$250.00"], ["INV002", "Pending", "PayPal", "$150.00"], ["INV003", "Unpaid", "Bank Transfer", "$350.00"],
  ["INV004", "Paid", "Credit Card", "$450.00"], ["INV005", "Paid", "PayPal", "$550.00"], ["INV006", "Pending", "Bank Transfer", "$200.00"],
  ["INV007", "Unpaid", "Credit Card", "$300.00"],
].map(([invoice, status, method, amount]) => ({ id: invoice, invoice, status, method, amount }));
const ACCOUNT_COLUMNS: TableColumn[] = [
  { key: "account", header: "Account", width: "34%" },
  { key: "owner", header: "Owner" },
  { key: "status", header: "Status" },
  { key: "mrr", header: "MRR", numeric: true },
  { key: "actions", header: "", alignment: "end", width: "1%" },
];
const ACCOUNT_ACTIONS = [{ label: "View" }, { label: "Edit" }, { label: "Delete", emphasis: "strong" as const, intent: "danger" as const }];
const ACCOUNTS: TableRow[] = [
  { id: "acme", account: <Cell type="link" label="Acme Inc." href="#" />, owner: <Cell type="avatar" name="Maya Chen" src="/faces/maya-chen.jpg" />, status: <Cell type="badge" label="Active" intent="success" />, mrr: "$12,400", actions: <Cell type="actionMenu" alignment="end" actions={ACCOUNT_ACTIONS} /> },
  { id: "globex", account: <Cell type="link" label="Globex" href="#" />, owner: <Cell type="avatar" name="Noah Williams" src="/faces/noah-williams.jpg" />, status: <Cell type="badge" label="Trial" intent="info" />, mrr: "$3,150", actions: <Cell type="actionMenu" alignment="end" actions={ACCOUNT_ACTIONS} /> },
  { id: "initech", account: <Cell type="link" label="Initech" href="#" />, owner: <Cell type="avatar" name="Iris Okafor" src="/faces/iris-okafor.jpg" />, status: <Cell type="badge" label="Past due" intent="danger" />, mrr: "$980", actions: <Cell type="actionMenu" alignment="end" actions={ACCOUNT_ACTIONS} /> },
];
// Icon-only row actions: a kit Cell actionIcons, each button named by its label.
const ICON_ACTIONS = [{ label: "Edit", icon: "edit" }, { label: "Download", icon: "download" }, { label: "Delete", icon: "delete" }];
const ICON_ACTION_COLUMNS: TableColumn[] = [...INVOICE_COLUMNS, { key: "actions", header: "", alignment: "end", width: "1%" }];
const ICON_ACTION_ROWS: TableRow[] = INVOICES.slice(0, 4).map((r) => ({
  ...r, actions: <Cell type="actionIcons" alignment="end" label={`Actions for ${r.invoice}`} actions={ICON_ACTIONS} />,
}));
// Long names: Product stops at 240px and ends with an ellipsis; the rest of the columns stay in view.
const LONG_NAME_COLUMNS: TableColumn[] = [
  { key: "id", header: "ID", emphasis: true },
  { key: "product", header: "Product", maxWidth: "240px" },
  { key: "start", header: "Start date" },
  { key: "qty", header: "Quantity", numeric: true },
  { key: "rate", header: "Rate", numeric: true },
];
const LONG_NAMES: TableRow[] = [
  ["105538", "Platform Access", "08/01/2026", "5", "$120.00"],
  ["105539", "Software Maintenance - Dedicated Support Enterprise", "08/01/2026", "1", "$12,000.00"],
  ["105540", "Analytics - Real-Time Streams with Extended Retention", "09/01/2026", "1", "$0.0450"],
].map(([id, product, start, qty, rate]) => ({ id, product: <Cell type="link" label={product} href="#" />, start, qty, rate }));
// More values in a cell: tiered rates. The cell shows the first band; the Count after it opens the row to every band.
// Shared by the Table, DataGrid and Lookup examples. A product with one price has no bands, so its detail is null.
const RATE_BANDS: Record<string, [string, string, string][]> = {
  "Sandbox Environment": [["USD", "10,000", "1,800.00"], ["USD", "50,000", "1,620.00"], ["USD", "No limit", "1,440.00"]],
};
const RATE_BAND_COLUMNS: TableColumn[] = [
  { key: "currency", header: "Currency" }, { key: "upper", header: "Upper band", numeric: true }, { key: "rate", header: "Rate", numeric: true },
];
const bandsOf = (product: unknown) => (typeof product === "string" ? RATE_BANDS[product] : undefined);
const rateBandTable = (product: unknown) => {
  const bands = bandsOf(product);
  if (!bands) return null;
  const currencies = [...new Set(bands.map(([c]) => c))].join(", ");
  return (
    <Table
      size="sm" line="thin" columns={RATE_BAND_COLUMNS} caption={`${product}: ${bands.length} rates in ${currencies}.`}
      rows={bands.map(([currency, upper, rate], i) => ({ id: String(i), currency, upper, rate }))}
    />
  );
};
const rateBandCount = (product: unknown) => { const bands = bandsOf(product); return bands ? bands.length - 1 : undefined; };
const MORE_RATE_COLUMNS: TableColumn[] = [
  { key: "product", header: "Product" }, { key: "qty", header: "Qty", numeric: true }, { key: "rate", header: "Rate", opensDetail: true },
];
const MORE_RATE_ROWS: TableRow[] = [
  { id: "sandbox", product: "Sandbox Environment", qty: "1", rate: "USD 0–10,000: 1,800.00" },
  { id: "seat", product: "Seat license", qty: "25", rate: "USD 40.00" },
];
const moreRateDetail = (row: TableRow) => rateBandTable(row.product);
const moreRateCount = (row: TableRow) => rateBandCount(row.product);
const TABLE_SAMPLES: Record<string, unknown> = {
  "{invoiceColumns}": INVOICE_COLUMNS, "{invoices}": INVOICES, "{total}": { label: "Total", value: "$2,250.00" },
  "{accountColumns}": ACCOUNT_COLUMNS, "{accounts}": ACCOUNTS,
  "{iconActionColumns}": ICON_ACTION_COLUMNS, "{invoicesWithActions}": ICON_ACTION_ROWS,
  "{longNameColumns}": LONG_NAME_COLUMNS, "{longNames}": LONG_NAMES,
  "{moreRateColumns}": MORE_RATE_COLUMNS, "{moreRateRows}": MORE_RATE_ROWS, "{moreRateDetail}": moreRateDetail, "{moreRateCount}": moreRateCount,
};
const tableProps = (p: Props) =>
  Object.fromEntries(Object.entries(p).map(([k, v]) => [k, typeof v === "string" && v in TABLE_SAMPLES ? TABLE_SAMPLES[v] : v])) as unknown as TableProps;

// The Form example's rate bands: the same Sandbox Environment bands, editable in a DataGrid that spans the form's row.
const FORM_BAND_COLUMNS: DataGridColumn[] = [
  { key: "currency", header: "Currency", type: "select", width: "140px", options: [{ value: "USD", label: "USD" }, { value: "EUR", label: "EUR" }, { value: "GBP", label: "GBP" }] },
  { key: "upper", header: "Upper band" },
  { key: "rate", header: "Rate" },
];
const formRateBands = (
  <DataGrid
    label="Rate bands" columns={FORM_BAND_COLUMNS} rowNumbers={false} canAddRows canRemoveRows
    defaultRows={RATE_BANDS["Sandbox Environment"].map(([currency, upper, rate], i) => ({ id: `r${i + 1}`, currency, upper, rate }))}
  />
);

// DataGrid samples. Contract examples name them as {conditionColumns}, {conditions}, {lineItemColumns}, {lineItems}.
const CONDITION_COLUMNS: DataGridColumn[] = [
  { key: "field", header: "Field", type: "formula", placeholder: "Pick a field or write a formula", fields: [{ id: "Account.Status", label: "Account status" }, { id: "Invoice.Amount", label: "Invoice amount" }, { id: "Invoice.DueDate", label: "Due date" }], onCalculate: (f) => (f.trim() ? "Valid formula" : "Nothing to calculate") },
  { key: "condition", header: "Condition", type: "select", placeholder: "Choose", width: "200px", options: [{ value: "equals", label: "Equals" }, { value: "notEquals", label: "Does not equal" }, { value: "greater", label: "Greater than" }, { value: "less", label: "Less than" }, { value: "contains", label: "Contains" }] },
  { key: "value", header: "Value", placeholder: "Enter a value" },
];
const CONDITIONS: DataGridRow[] = [
  { id: "c1", field: "{!Account.Status}", condition: "equals", value: "Active" },
  { id: "c2", field: "{!Invoice.Amount}", condition: "greater", value: "1000" },
];
// Usage rule conditions (Joined conditions): Value offers the sample file's values for the field the row picked, and
// takes several for In.
const SAMPLE_VALUES: Record<string, string[]> = {
  call_type: ["Local", "National", "International", "SMS", "Roaming", "PRS"],
  destination_zone: ["1", "2", "3", "9"],
  time_band: ["Weekday", "Weekend"],
  charge_band: ["Peak", "Off-peak"],
};
const RULE_COLUMNS: DataGridColumn[] = [
  { key: "field", header: "Collector field", type: "select", placeholder: "Choose", options: [{ value: "call_type", label: "call_type" }, { value: "destination_zone", label: "destination_zone" }, { value: "time_band", label: "time_band" }, { value: "charge_band", label: "charge_band" }, { value: "duration", label: "duration" }] },
  { key: "condition", header: "Condition", type: "select", placeholder: "Choose", width: "200px", options: [{ value: "equals", label: "Equals" }, { value: "notEquals", label: "Does not equal" }, { value: "in", label: "In" }, { value: "greater", label: "Greater than" }, { value: "less", label: "Less than" }] },
  { key: "value", header: "Value", placeholder: "Enter or pick a value", suggestions: (row) => SAMPLE_VALUES[row.field] ?? [], multiple: (row) => row.condition === "in" },
];
// join is how each row joins the row above it: (1 AND 2) OR (3 AND 4) OR 5 OR (6 AND 7).
const RULE_ROWS: DataGridRow[] = [
  { id: "r1", field: "call_type", condition: "in", value: "Local, National", join: "" },
  { id: "r2", field: "time_band", condition: "equals", value: "Weekend", join: "and" },
  { id: "r3", field: "destination_zone", condition: "equals", value: "2", join: "or" },
  { id: "r4", field: "duration", condition: "greater", value: "60", join: "and" },
  { id: "r5", field: "charge_band", condition: "equals", value: "Peak", join: "or" },
  { id: "r6", field: "call_type", condition: "equals", value: "Roaming", join: "or" },
  { id: "r7", field: "duration", condition: "less", value: "30", join: "and" },
];
const LINE_ITEM_COLUMNS: DataGridColumn[] = [
  { key: "product", header: "Product" },
  { key: "sku", header: "SKU", readOnly: true, hug: true },
  // A date nobody can move: it reads as the kit writes a date, not as the ISO day it is stored as.
  { key: "from", header: "Billed from", type: "date", readOnly: true, hug: true },
  { key: "qty", header: "Qty", type: "number", hug: true, setForAll: true },
  { key: "price", header: "Unit price", type: "number" },
];
const LINE_ITEMS: DataGridRow[] = [
  { id: "l1", product: "Premium support", sku: "SUP-100", from: "2027-01-01", qty: "1", price: "1200.00" },
  { id: "l2", product: "Seat license", sku: "LIC-020", from: "2027-01-01", qty: "25", price: "40.00" },
];
// Dates and details: subscriptions with date cells, each opening to its rate bands in a nested grid.
const TERM_COLUMNS: DataGridColumn[] = [
  { key: "product", header: "Product" },
  { key: "start", header: "Start date", type: "date" },
  { key: "end", header: "End date", type: "date" },
  { key: "qty", header: "Qty", type: "number", hug: true },
];
const TERMS: DataGridRow[] = [
  { id: "t1", product: "API calls (per 10K)", start: "2026-08-01", end: "", qty: "1" },
  { id: "t2", product: "Seat license", start: "2026-08-01", end: "2027-07-31", qty: "25" },
];
const BAND_COLUMNS: DataGridColumn[] = [
  { key: "currency", header: "Currency", type: "select", width: "140px", options: [{ value: "EUR", label: "EUR" }, { value: "USD", label: "USD" }, { value: "GBP", label: "GBP" }, { value: "JPY", label: "JPY" }] },
  { key: "upper", header: "Upper band", type: "number", placeholder: "No limit" },
  { key: "rate", header: "Rate", type: "number" },
];
const BANDS: DataGridRow[] = [
  { id: "b1", currency: "EUR", upper: "10000", rate: "0.00" },
  { id: "b2", currency: "EUR", upper: "100000", rate: "1.20" },
  { id: "b3", currency: "EUR", upper: "", rate: "0.85" },
];
// Seat license has one price and no bands, so its detail is null and its row has no toggle.
const bandDetail = (row: DataGridRow) => (row.id === "t2" ? null : (
  <DataGrid label={`Rate bands, ${row.product}`} size="sm" columns={BAND_COLUMNS} defaultRows={BANDS} rowNumbers={false} stickyFirstColumn={false} canAddRows canRemoveRows />
));
// More values in a cell: Rate is read-only and shows the first band; the Count after it opens the row to every band.
const MORE_COLUMNS: DataGridColumn[] = [
  { key: "product", header: "Product" },
  { key: "qty", header: "Qty", type: "number", hug: true },
  { key: "rate", header: "Rate", readOnly: true, opensDetail: true },
];
const MORE_ROWS: DataGridRow[] = [
  { id: "m1", product: "Sandbox Environment", qty: "1", rate: "USD 0–10,000: 1,800.00" },
  { id: "m2", product: "Seat license", qty: "25", rate: "USD 40.00" },
];
const moreDetail = (row: DataGridRow) => rateBandTable(row.product);
const moreCount = (row: DataGridRow) => rateBandCount(row.product);
// Pick rows: a bulk edit of saved rates and one added since. Saved rows carry the trash, the new one the X.
const RATE_COLUMNS: DataGridColumn[] = [
  { key: "product", header: "Product", readOnly: true },
  { key: "start", header: "Start date", type: "date", hug: true },
  { key: "end", header: "End date", type: "date", placeholder: "Select date", hug: true },
  { key: "rate", header: "Rate", type: "number", readOnly: true },
];
const RATES: DataGridRow[] = [
  { id: "p1", product: "Gold plan", start: "2026-01-01", end: "", rate: "$1,000.00", saved: "yes" },
  { id: "p2", product: "Silver plan", start: "2026-01-01", end: "", rate: "$95.00", saved: "yes" },
  { id: "p3", product: "Gold plan", start: "2026-06-01", end: "", rate: "$1,100.00", saved: "" },
];
const rateActions = (row: DataGridRow) => (row.saved ? ["delete" as const] : ["remove" as const]);
// The Revenue schedule example: a product row per obligation with its adjustments grouped under it, three months.
const SCHEDULE_MONTHS = ["Mar", "Apr", "May"];
const SCHEDULE_COLUMNS: DataGridColumn[] = [
  { key: "product", header: "Product/Adjustment", readOnly: true, hug: true },
  ...SCHEDULE_MONTHS.map((m) => ({ key: m, header: `${m} 2026`, type: "number" as const, hug: true })),
];
const SCHEDULE_ROWS: DataGridRow[] = [
  { id: "s1", parent: "", product: "Starter Plan", Mar: "8,860.24", Apr: "8,860.24", May: "8,860.24" },
  { id: "s1-adj", parent: "s1", product: "Manual adjustments", Mar: "500.00", Apr: "--", May: "--" },
  { id: "s2", parent: "", product: "Growth Plan", Mar: "8,422.23", Apr: "8,422.23", May: "8,422.23" },
  { id: "s2-adj", parent: "s2", product: "Manual adjustments", Mar: "--", Apr: "300.00", May: "--" },
];
const scheduleStatus = (row: DataGridRow, key: string) =>
  !SCHEDULE_MONTHS.includes(key) || row[key] === "--" ? undefined
    : key === "Mar" ? { intent: "success" as const, label: "Posted" } : { intent: "warning" as const, label: "Unposted", tint: true };
const GRID_SAMPLES: Record<string, unknown> = {
  "{rateColumns}": RATE_COLUMNS, "{rates}": RATES, "{rateActions}": rateActions,
  "{scheduleColumns}": SCHEDULE_COLUMNS, "{scheduleRows}": SCHEDULE_ROWS, "{scheduleStatus}": scheduleStatus,
  "{scheduleParent}": (row: DataGridRow) => row.parent || undefined, "{scheduleReadOnly}": (row: DataGridRow) => !row.parent,
  "{scheduleLink}": (row: DataGridRow, key: string) => (key === "product" ? !row.parent : Boolean(row.parent)),
  "{scheduleTotal}": { id: "total", product: "Period total", Mar: "17,782.47", Apr: "17,582.47", May: "17,282.47" },
  "{scheduleLegend}": [{ intent: "success", label: "Posted" }, { intent: "warning", label: "Unposted" }],
  "{conditionColumns}": CONDITION_COLUMNS, "{conditions}": CONDITIONS, "{lineItemColumns}": LINE_ITEM_COLUMNS, "{lineItems}": LINE_ITEMS,
  "{ruleColumns}": RULE_COLUMNS, "{ruleRows}": RULE_ROWS, "{ruleJoin}": { key: "join" }, "{ruleJoinColumn}": { key: "join", display: "column" },
  "{termColumns}": TERM_COLUMNS, "{terms}": TERMS, "{bandDetail}": bandDetail,
  "{moreColumns}": MORE_COLUMNS, "{moreRows}": MORE_ROWS, "{moreDetail}": moreDetail, "{moreCount}": moreCount,
};
const gridProps = (p: Props) =>
  Object.fromEntries(Object.entries(p).map(([k, v]) => [k, typeof v === "string" && v in GRID_SAMPLES ? GRID_SAMPLES[v] : v])) as unknown as DataGridProps;

// Scoreboard samples. Contract examples name them as {trendKpis}, {chartKpis}, {sixKpis}.
const TREND_KPIS: ScoreboardItem[] = [
  { id: "open", title: "Open invoices", metric: "128", badge: "Month", trend: { value: "12%", unit: "MoM", status: "success", direction: "up" }, metadata: "Updated today" },
  { id: "overdue", title: "Overdue", metric: "$36,420", badge: "Month", trend: { value: "4.1%", unit: "MoM", status: "danger", direction: "up" }, metadata: "14 accounts" },
  { id: "dso", title: "Days to pay", metric: "32 days", trend: { value: "0%", unit: "MoM", status: "neutral", direction: "none" }, metadata: "Average across accounts" },
];
const CHART_KPIS: ScoreboardItem[] = [
  { id: "revenue", title: "Revenue", metric: "$482,900", badge: "YTD", chart: { points: [52, 58, 54, 66, 62, 74, 70, 82], status: "success" }, metadata: "Last 8 weeks" },
  { id: "churn", title: "Churn", metric: "2.4%", chart: { points: [30, 36, 32, 42, 40, 48, 44, 54], status: "danger" }, metadata: "Last 8 weeks" },
  { id: "seats", title: "Active seats", metric: "1,204", chart: { points: [1180, 1210, 1195, 1190, 1215, 1200, 1198, 1204] }, metadata: "Last 8 weeks" },
];
const SIX_KPIS: ScoreboardItem[] = [
  ...TREND_KPIS,
  { id: "paid", title: "Paid", metric: "$210,300", trend: { value: "8.2%", unit: "YoY", status: "success", direction: "up" }, metadata: "This month" },
  { id: "disputed", title: "Disputed", metric: "6", trend: { value: "2", status: "success", direction: "down" }, metadata: "Needs review" },
  { id: "credits", title: "Credits", metric: "$4,800", metadata: "This month" },
];
const CHIPS = ["All", "Open", "Overdue", "Paid", "Disputed", "Credits", "Drafts", "Voided", "In review", "Scheduled", "Recurring", "One-off", "Metered", "Prepaid", "Trials", "Churned"];

// Nine cards: more than a strip holds, which is what a Conveyor is for.
const NINE_KPIS: ScoreboardItem[] = [
  ...SIX_KPIS,
  { id: "refunds", title: "Refunds", metric: "$1,240", trend: { value: "0.3%", unit: "MoM", status: "success", direction: "down" }, metadata: "This month" },
  { id: "trials", title: "Trials", metric: "48", badge: "Week", metadata: "12 converting" },
  { id: "usage", title: "Metered usage", metric: "4.2M", trend: { value: "6%", unit: "MoM", status: "success", direction: "up" }, metadata: "Events billed" },
];
const ACTIVITY_MENU = [
  { id: "open", label: "Open record" },
  { id: "pin", label: "Pin to top" },
  { divider: true as const },
  { id: "delete", label: "Delete", icon: "delete", danger: true },
];
const ACTIVITY: TimelineItem[] = [
  {
    id: "call", title: "Call with Maya Chen", timestamp: "2 hours ago", subtitle: "Logged by Ana Petrovic", icon: "call",
    notes: "Walked through the March overage. Maya will send the usage export so we can rebill the metered lines before the run.",
    links: [{ label: "INV-1042", href: "#" }, { label: "Acme Inc.", href: "#" }],
    action: { label: "Add follow-up" }, menu: ACTIVITY_MENU,
  },
  {
    id: "invoice", title: "Invoice sent", timestamp: "Yesterday, 16:20", subtitle: "Billing run 2027-03", icon: "receipt_long", intent: "success",
    notes: "INV-1042 for $36,420 went out to billing@acme.com.", links: [{ label: "View invoice", href: "#" }], menu: ACTIVITY_MENU,
  },
  {
    id: "note", title: "Note added", timestamp: "8 Jan 2027, 09:05", subtitle: "Ana Petrovic", icon: "edit_note",
    notes: "Account moved to net 45 terms for the rest of the year.",
  },
];
const INTENTS: TimelineItem[] = [
  { id: "t1", title: "Payment received", timestamp: "Today", icon: "payments", intent: "success", notes: "$210,300 cleared." },
  { id: "t2", title: "Credit limit reached", timestamp: "Yesterday", icon: "warning", intent: "warning", notes: "The account is at 98% of its limit." },
  { id: "t3", title: "Payment failed", timestamp: "6 Jan 2027", icon: "error", intent: "danger", notes: "The card on file was declined." },
  { id: "t4", title: "Account created", timestamp: "2 Jan 2027", icon: "add_business", intent: "brand" },
];
const SHORT: TimelineItem[] = [
  { id: "s1", title: "Invoice sent", timestamp: "2 hours ago", icon: "receipt_long", intent: "success" },
  { id: "s2", title: "Draft saved", timestamp: "Yesterday", icon: "edit_note" },
];
const TIMELINE_SAMPLES: Record<string, unknown> = { "{activity}": ACTIVITY, "{intents}": INTENTS, "{short}": SHORT };
const timelineProps = (p: Props) =>
  Object.fromEntries(Object.entries(p).map(([k, v]) => [k, typeof v === "string" && v in TIMELINE_SAMPLES ? TIMELINE_SAMPLES[v] : v])) as unknown as TimelineProps;

const SCORE_SAMPLES: Record<string, unknown> = { "{trendKpis}": TREND_KPIS, "{chartKpis}": CHART_KPIS, "{sixKpis}": SIX_KPIS };
const scoreProps = (p: Props) =>
  Object.fromEntries(Object.entries(p).map(([k, v]) => [k, typeof v === "string" && v in SCORE_SAMPLES ? SCORE_SAMPLES[v] : v])) as unknown as ScoreboardProps;

// Carousel sample: five numbered panels. Contract examples name them as {slides}. Vertical panels fill the short track.
const slides = (vertical: boolean) => Array.from({ length: 5 }, (_, i) => (
  <div
    key={i}
    style={{
      display: "grid", placeItems: "center", minHeight: vertical ? 0 : 160, boxSizing: "border-box",
      background: "var(--surface-flat)", border: "var(--border-width-thin) solid var(--border-neutral-faint)", borderRadius: "var(--radius-large)",
      fontSize: "var(--font-size-xlarge)", fontWeight: "var(--font-weight-semibold)", color: "var(--text-neutral-strong)",
    }}
  >
    {i + 1}
  </div>
));

// Section samples. Contract examples name them as {editAction}, {addAction}, {accountRows}, {invoiceTable}.
const SECTION_SAMPLES: Record<string, ReactNode> = {
  "{editAction}": <Button size="sm" iconStart="edit">Edit</Button>,
  "{addAction}": <Button size="sm" iconStart="add">Add contact</Button>,
  // Two subsections with thin lines, for the Thin lines example.
  "{thinSubsections}": (
    <>
      <Section title="Payment method" line="thin">
        <FormDisplay label="Card" value="Visa ending 4242" />
      </Section>
      <Section title="Invoice delivery" line="thin">
        <FormDisplay label="Send to" value="billing@northwind.com" />
      </Section>
    </>
  ),
  "{accountRows}": (
    <div>
      <FormDisplay label="Account name" value="Northwind Traders" />
      <FormDisplay label="Account number" value="ACC-10482" />
      <FormDisplay label="Billing contact" value="Maria Anders" />
    </div>
  ),
  "{invoiceTable}": <Table size="sm" columns={INVOICE_COLUMNS} rows={INVOICES.slice(0, 3)} />,
  // Loose rows for a Section with columns: they flow left to right.
  "{columnRows}": (
    <>
      <FormDisplay label="Account name" value="Northwind Traders" labelPosition="start" />
      <FormDisplay label="Account number" value="ACC-10482" labelPosition="start" />
      <FormDisplay label="Billing contact" value="Maria Anders" labelPosition="start" />
      <FormDisplay label="Account type" value="Customer" labelPosition="start" />
      <FormDisplay label="Payment terms" value="Net 30" labelPosition="start" />
      <FormDisplay label="Currency" value="USD" labelPosition="start" />
    </>
  ),
};
const sectionProps = (p: Props) =>
  Object.fromEntries(Object.entries(p).map(([k, v]) => [k, typeof v === "string" && v in SECTION_SAMPLES ? SECTION_SAMPLES[v] : v])) as unknown as SectionProps;

// EmptyState samples. Contract examples name them as {createActions}, {uploadAction}, {avatar}, {messageAction}.
const EMPTY_SAMPLES: Record<string, ReactNode> = {
  "{createActions}": <><Button emphasis="strong" intent="brand">Create invoice</Button><Button>Import</Button></>,
  "{uploadAction}": <Button iconStart="upload">Upload files</Button>,
  "{avatar}": <Avatar name="Maya Chen" src="/faces/maya-chen.jpg" size="lg" />,
  "{messageAction}": <Button>Leave a message</Button>,
};
const emptyProps = (p: Props) =>
  Object.fromEntries(Object.entries(p).map(([k, v]) => [k, typeof v === "string" && v in EMPTY_SAMPLES ? EMPTY_SAMPLES[v] : v])) as unknown as EmptyStateProps;

// Chart samples, after the Persona Homepages charts. Contract examples name them as {months}, {revenue} and so on.
const M = 1_000_000;
const CHART_SAMPLES: Record<string, unknown> = {
  "{months}": ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
  // One series, so it picks its own colour: green for money coming in. The series order is for telling
  // several series apart, and there is nothing here to tell apart.
  "{revenue}": [{ name: "Revenue", values: [3.4 * M, 3.6 * M, 4.2 * M, 4.4 * M, 4.6 * M, 4.9 * M], intent: "green" }],
  "{revenueByType}": [
    { name: "Recurring", values: [2.1 * M, 2.3 * M, 2.6 * M, 2.8 * M, 3.0 * M, 3.2 * M] },
    { name: "Non recurring", values: [1.3 * M, 1.3 * M, 1.6 * M, 1.6 * M, 1.6 * M, 1.7 * M] },
  ],
  "{days}": ["Apr 1", "Apr 5", "Apr 10", "Apr 15", "Apr 20", "Apr 25", "Apr 30"],
  "{approvals}": [
    { name: "20% to 49% approved", values: [0, 5800, 4800, 2600, 1100, 450, 150], intent: "orange" },
    { name: "50% to 79% approved", values: [0, 6000, 5100, 2100, 950, 450, 0], intent: "cyan" },
  ],
  "{severityDays}": ["Apr 1", "Apr 5", "Apr 10", "Apr 20", "Apr 25", "Apr 30"],
  "{severity}": [
    { name: "Regular", values: [1.0 * M, 1.1 * M, 1.3 * M, 1.4 * M, 1.5 * M, 1.7 * M] },
    { name: "Credit", values: [0.7 * M, 0.7 * M, 0.8 * M, 0.9 * M, 0.9 * M, 1.0 * M] },
    { name: "Debit", values: [0.5 * M, 0.6 * M, 0.6 * M, 0.6 * M, 0.7 * M, 0.7 * M] },
    { name: "Manual", values: [0.4 * M, 0.4 * M, 0.5 * M, 0.5 * M, 0.5 * M, 0.6 * M] },
    { name: "Void", values: [0.3 * M, 0.3 * M, 0.3 * M, 0.3 * M, 0.4 * M, 0.4 * M] },
    { name: "Draft", values: [0.1 * M, 0.1 * M, 0.1 * M, 0.1 * M, 0.1 * M, 0.15 * M] },
  ],
  // A month of daily use split by balance: free credits run out on day 3, the plan on day 18, then the top-up takes over.
  "{monthDays}": Array.from({ length: 21 }, (_, i) => `Sep ${i + 1}`),
  "{creditsByBalance}": [
    { name: "Free credits", values: [62, 58, 30, ...Array(18).fill(0)], intent: "green" },
    { name: "AI Plan", values: [0, 0, 38, 70, 74, 66, 60, 72, 68, 70, 75, 68, 62, 70, 66, 64, 72, 5, 0, 0, 0], intent: "cyan" },
    { name: "Top-up", values: [...Array(17).fill(0), 55, 38, 41, 42], intent: "orange" },
  ],
  // Clickable categories: the same month of credits by day and rolled up by week, so a pick can be a day or a week.
  "{pickDays}": ["Oct 9", "Oct 10", "Oct 11", "Oct 12", "Oct 13", "Oct 14", "Oct 15", "Oct 16", "Oct 17", "Oct 18", "Oct 19"],
  "{pickCredits}": [
    { name: "Free credits", values: [40, 36, 12, 0, 0, 0, 0, 0, 0, 0, 0], intent: "green" },
    { name: "AI plan", values: [0, 0, 24, 38, 72, 18, 9, 44, 51, 47, 39], intent: "cyan" },
  ],
  "{pickWeeks}": ["Sep 22", "Sep 29", "Oct 6", "Oct 13", "Oct 20"],
  "{pickWeekCredits}": [
    { name: "Free credits", values: [210, 154, 88, 0, 0], intent: "green" },
    { name: "AI plan", values: [0, 62, 147, 243, 186], intent: "cyan" },
  ],
  "{weeks}": ["Week 1", "Week 2", "Week 3", "Week 4", "Week 5", "Week 6", "Week 7"],
  "{statuses}": [
    { name: "Current", values: [600000, 550000, 240000, 230000, 60000, 20000, 20000], intent: "pink" },
    { name: "Closing", values: [15000, 25000, 335000, 165000, 50000, 30000, 90000], intent: "orange" },
    { name: "Closed", values: [20000, 30000, 55000, 235000, 285000, 15000, 15000], intent: "gray" },
    { name: "Approved", values: [15000, 35000, 15000, 15000, 155000, 350000, 230000], intent: "cyan" },
    { name: "Sent", values: [10000, 15000, 10000, 10000, 60000, 185000, 145000], intent: "mint" },
    { name: "Paid", values: [15000, 20000, 20000, 20000, 65000, 75000, 175000], intent: "green" },
  ],
  "{customers}": ["Northwind Traders", "Acme Corporation", "Globex Industries", "Initech", "Umbrella Health Services", "Stark Logistics"],
  // Ranked bars: the highlight intent carries the meaning, so the bars under it stay the quiet gray.
  "{balances}": [{ name: "Open balance", values: [482000, 391500, 268200, 174900, 121300, 64800], intent: "gray" }],
  "{payments}": [
    { label: "Card", value: 182400 }, { label: "ACH", value: 96300 }, { label: "Wire", value: 41800 }, { label: "Check", value: 12600 },
  ],
  // A usage trend that turns into a forecast after today, against the plan limit.
  "{usageDays}": ["Sep 1", "Sep 4", "Sep 7", "Sep 10", "Sep 13", "Sep 16", "Sep 19", "Sep 22", "Sep 25", "Sep 28"],
  "{usageForecast}": [{ name: "API calls", values: [4200, 5100, 5600, 6300, 7000, 7600, 8300, 9000, 9700, 10400], intent: "cyan", projectedFrom: 5 }],
  "{usageLimit}": [{ value: 10000, label: "Limit", intent: "red" }],
  "{today}": { category: 4, label: "Today" },
  // Credits used so far this month against the grant: a 1,150 grant that auto top-ups raise on Sep 18, 20 and 22. Bars
  // after today (Sep 23) are the forecast.
  "{grantDays}": Array.from({ length: 30 }, (_, i) => `Sep ${i + 1}`),
  "{grantUsed}": [{
    name: "Credits used", intent: "purple", projectedFrom: 23,
    values: [62, 120, 188, 258, 332, 398, 458, 530, 598, 668, 743, 811, 873, 943, 1009, 1073, 1150, 1222, 1300, 1380, 1462, 1552, 1595, 1683, 1771, 1859, 1947, 2035, 2123, 2211],
  }],
  "{grantSteps}": [{ value: 1150, label: "Grant", intent: "red", values: [...Array(17).fill(1150), 1350, 1350, 1550, 1550, ...Array(9).fill(1750)], note: { at: 17, label: "Top-up Sep 18 · granted 1,350" } }],
  "{grantToday}": { category: 22, label: "Today" },
  // Credits beside API requests, a unit a thousand times bigger: requests and their daily limit read on the end scale.
  "{twoScaleMonths}": ["Apr", "May", "Jun", "Jul", "Aug", "Sep"],
  "{twoScaleSeries}": [
    { name: "Credits used", intent: "purple", values: [1200, 1450, 1380, 1720, 1900, 2150] },
    { name: "API requests", intent: "cyan", axis: "end", values: [48000, 61000, 57000, 72000, 84000, 93000] },
  ],
  "{twoScaleLimit}": [{ value: 100000, label: "Request limit", intent: "red", axis: "end" }],
  "{paymentShare}": [
    { label: "Card", value: 55 }, { label: "ACH", value: 29 }, { label: "Wire", value: 13 }, { label: "Check", value: 3 },
  ],
  "{statusShare}": [
    { label: "Paid", value: 58, intent: "green" }, { label: "Sent", value: 21, intent: "mint" }, { label: "Overdue", value: 13, intent: "red" }, { label: "Draft", value: 8, intent: "gray" },
  ],
  // Radar: an account against the average on six measures, scored out of 100.
  "{radarMeasures}": ["Billing", "Usage", "Support", "Adoption", "Payments", "Contract"],
  "{radarHealth}": [
    { name: "Northwind Traders", values: [82, 64, 91, 70, 88, 76], intent: "cyan" },
    { name: "Account average", values: [70, 72, 68, 65, 74, 69], intent: "orange" },
  ],
  "{radarAreas}": ["Billing", "Rating", "Invoicing", "Payments", "Reporting"],
  "{radarPlans}": [
    { name: "Standard", values: [60, 55, 70, 65, 50], intent: "cyan" },
    { name: "Enterprise", values: [92, 88, 84, 90, 95], intent: "orange" },
  ],
  "{radarThree}": [
    { name: "Standard", values: [60, 55, 70, 65, 50], intent: "cyan" },
    { name: "Growth", values: [78, 70, 76, 74, 68], intent: "green" },
    { name: "Enterprise", values: [92, 88, 84, 90, 95], intent: "orange" },
  ],
  // Sparklines: a few periods each, enough to read a shape and no more.
  "{sparkCredits}": [40, 36, 52, 48, 61, 58, 72],
  "{sparkRevenue}": [3.4 * M, 3.6 * M, 3.5 * M, 4.2 * M, 4.4 * M, 4.9 * M],
  "{sparkInvoices}": [18, 24, 21, 30, 27, 34, 31, 42],
  // Stepped lines: measures that hold flat and change on a day, so a slope between the points would be a lie.
  "{stepMonths}": ["Apr", "May", "Jun", "Jul", "Aug", "Sep"],
  "{stepSeats}": [{ name: "Seats", values: [40, 40, 60, 60, 60, 85], intent: "cyan", curve: "step" }],
  "{stepGrant}": [{ name: "Credits granted", values: [1150, 1150, 1350, 1350, 1750, 1750], intent: "purple", curve: "step" }],
  // Waterfall: a balance from its opening to its closing total, charges up and payments down.
  "{waterfallBalance}": [
    { label: "Opening", value: 482000, kind: "total" },
    { label: "New charges", value: 196000 },
    { label: "Usage overage", value: 48000 },
    { label: "Credits", value: -42000 },
    { label: "Payments", value: -366000 },
    { label: "Closing", value: 318000, kind: "total" },
  ],
  "{waterfallRevenue}": [
    { label: "Q2", value: 4.2 * M, kind: "total" },
    { label: "New", value: 0.9 * M },
    { label: "Expansion", value: 0.4 * M },
    { label: "Contraction", value: -0.3 * M },
    { label: "Churn", value: -0.5 * M },
    { label: "Q3", value: 4.7 * M, kind: "total" },
  ],
  // The payments run past what was owed, so the running total goes under zero into credit.
  "{waterfallNegative}": [
    { label: "Opening", value: 86000, kind: "total" },
    { label: "New charges", value: 24000 },
    { label: "Payments", value: -142000 },
    { label: "Closing", value: -32000, kind: "total" },
  ],
  // Heatmap: a week of API calls, six hours a column, so the working day shows as a band.
  "{heatDays}": ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
  "{heatHours}": ["00:00", "04:00", "08:00", "12:00", "16:00", "20:00"],
  "{heatCalls}": [
    [820, 640, 4200, 5100, 3900, 1400],
    [760, 600, 4400, 5300, 4100, 1500],
    [880, 710, 4600, 5600, 4300, 1600],
    [900, 680, 4500, 5400, 4200, 1550],
    [840, 650, 4100, 4800, 3400, 1200],
    [320, 260, 900, 1100, 860, 540],
    [280, 230, 740, 960, 790, 480],
  ],
  "{heatWeeks}": ["Week 1", "Week 2", "Week 3", "Week 4"],
  "{heatWeekdays}": ["Mon", "Tue", "Wed", "Thu", "Fri"],
  "{heatRuns}": [
    [12, 8, 14, 9, 22],
    [10, 11, 13, 10, 26],
    [14, 9, 12, 12, 28],
    [11, 10, 15, 11, 31],
  ],
  "{heatEndpoints}": ["/invoices", "/accounts", "/usage", "/payments"],
  "{heatErrors}": [
    [4, 2, null, 6, 9],
    [1, 0, 2, 1, 3],
    [12, 8, 14, null, 18],
    [2, 3, 1, 2, 5],
  ],
  // Funnel: one flow people drop out of, widest first. The Figma's own stages, in the kit's series order.
  "{funnelStages}": [
    { label: "Awareness", value: 12400 },
    { label: "Interest", value: 8600 },
    { label: "Consideration", value: 5400 },
    { label: "Intent", value: 3200 },
    { label: "Purchase", value: 1180 },
  ],
  // A pyramid builds up to its base: the narrow end is the first step at the top.
  "{funnelTiers}": [
    { label: "Enterprise", value: 180 },
    { label: "Business", value: 540 },
    { label: "Growth", value: 1300 },
    { label: "Standard", value: 2800 },
    { label: "Free", value: 6400 },
  ],
  "{funnelQuotes}": [
    { label: "Quotes sent", value: 1840 },
    { label: "Orders placed", value: 1120 },
    { label: "Invoices issued", value: 980 },
    { label: "Invoices paid", value: 742 },
  ],
  "{funnelSignup}": [
    { label: "Visited pricing", value: 12400 },
    { label: "Started sign-up", value: 4800 },
    { label: "Verified email", value: 3900 },
    { label: "Added a payment method", value: 1650 },
    { label: "First invoice run", value: 1180 },
  ],
  // One step picked out: the review step is where the chain loses the most.
  "{funnelApprovals}": [
    { label: "Submitted", value: 960 },
    { label: "In review", value: 740, intent: "orange" },
    { label: "Approved", value: 520 },
    { label: "Posted", value: 495 },
  ],
  // Scatter: spend against usage, one series a plan tier; and days late against balance with the dot as the open count.
  "{scatterAccounts}": [
    {
      name: "Enterprise", intent: "cyan",
      points: [
        { x: 1240, y: 4800, label: "Northwind Traders" }, { x: 1680, y: 6200, label: "Acme Corporation" },
        { x: 2100, y: 7400, label: "Globex Industries" }, { x: 980, y: 4100, label: "Stark Logistics" },
        { x: 2460, y: 9100, label: "Umbrella Health" }, { x: 1520, y: 5600, label: "Initech" },
        { x: 2890, y: 9800, label: "Soylent Corp" }, { x: 1120, y: 5200, label: "Hooli" },
      ],
    },
    {
      name: "Growth", intent: "green",
      points: [
        { x: 320, y: 1400, label: "Wayne Freight" }, { x: 480, y: 1800, label: "Cyberdyne" },
        { x: 240, y: 900, label: "Tyrell Labs" }, { x: 610, y: 2300, label: "Oceanic Air" },
        { x: 410, y: 1250, label: "Massive Dynamic" }, { x: 760, y: 2900, label: "Vehement Capital" },
        { x: 180, y: 820, label: "Bluth Company" },
      ],
    },
  ],
  "{scatterLate}": [
    {
      name: "Open balance", intent: "orange",
      points: [
        { x: 4, y: 12000, size: 2, label: "Initech" }, { x: 12, y: 48000, size: 5, label: "Acme Corporation" },
        { x: 21, y: 96000, size: 9, label: "Globex Industries" }, { x: 34, y: 142000, size: 14, label: "Umbrella Health" },
        { x: 8, y: 26000, size: 3, label: "Stark Logistics" }, { x: 46, y: 188000, size: 21, label: "Soylent Corp" },
        { x: 17, y: 61000, size: 7, label: "Hooli" }, { x: 2, y: 7400, size: 1, label: "Bluth Company" },
      ],
    },
  ],
};
const CHAT_FILES = [{ id: "raw", label: "Raw-Data.xls" }, { id: "photo", label: "Photo1.jpg" }];
const CHAT_TURN_MENU = [
  { id: "edit", label: "Edit message", icon: "edit" },
  { id: "copy", label: "Copy message", icon: "content_copy" },
];
const LEGEND_SERIES = [{ label: "Recurring" }, { label: "Non recurring" }, { label: "Credits" }];
const LEGEND_WITH_VALUES = [
  { label: "Recurring", value: "$3.2M" }, { label: "Non recurring", value: "$1.7M" }, { label: "Credits", value: "$0.4M" },
];
const LEGEND_SAMPLES: Record<string, unknown> = { "{series}": LEGEND_SERIES, "{seriesWithValues}": LEGEND_WITH_VALUES };
const legendProps = (p: Props) =>
  Object.fromEntries(Object.entries(p).map(([k, v]) => [k, typeof v === "string" && v in LEGEND_SAMPLES ? LEGEND_SAMPLES[v] : v])) as unknown as LegendProps;

// Charts sit on a white page panel: their faint grid lines are the stage gray.
const chartPanel = { width: "100%", padding: "var(--space-medium)", background: "var(--surface-flat)", borderRadius: "var(--radius-medium)", boxSizing: "border-box" } as const;
const chartProps = <T,>(p: Props) =>
  Object.fromEntries(Object.entries(p).map(([k, v]) => [k, typeof v === "string" && v in CHART_SAMPLES ? CHART_SAMPLES[v] : v])) as unknown as T;

// Calendar samples, laid around this week so today and the time line show. Contract examples name them {calendars} and {events}.
const CAL_SOURCES: CalendarSource[] = [
  { id: "pto", name: "PTO", intent: "orange" },
  { id: "personal", name: "Personal calendar", intent: "cyan" },
  { id: "shifts", name: "Open shifts", intent: "green" },
  { id: "holidays", name: "US holidays", intent: "purple" },
  { id: "billing", name: "Billing runs", intent: "pink" },
];
// A date n days after this week's Sunday, with an optional time.
const calDay = (n: number, time?: string) => {
  const d = new Date();
  d.setDate(d.getDate() - d.getDay() + n);
  const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  return time ? `${iso}T${time}` : iso;
};
const CAL_EVENTS: CalendarEvent[] = [
  { id: "e1", title: "Maria out of office", start: calDay(0), end: calDay(1), allDay: true, calendar: "pto" },
  { id: "e2", title: "Quarter close", start: calDay(2), allDay: true, calendar: "billing" },
  { id: "e3", title: "Support desk shift", start: calDay(0, "08:00"), end: calDay(0, "13:00"), calendar: "shifts" },
  { id: "e4", title: "Dentist", start: calDay(0, "09:30"), end: calDay(0, "12:00"), calendar: "personal" },
  { id: "e5", title: "Invoice review", start: calDay(2, "09:30"), end: calDay(2, "13:00"), calendar: "billing" },
  { id: "e6", title: "1:1 with Sam", start: calDay(2, "09:30"), end: calDay(2, "12:00"), calendar: "personal" },
  { id: "e7", title: "Release day", start: calDay(3), allDay: true, calendar: "personal" },
  { id: "e8", title: "Standup", start: calDay(3, "09:00"), end: calDay(3, "09:15"), calendar: "personal" },
  { id: "e9", title: "Pricing sync", start: calDay(3, "11:00"), end: calDay(3, "12:00"), calendar: "billing" },
  { id: "e10", title: "Design review", start: calDay(3, "13:00"), end: calDay(3, "14:30"), calendar: "personal" },
  { id: "e11", title: "Payroll check", start: calDay(3, "15:30"), end: calDay(3, "16:00"), calendar: "billing" },
  { id: "e12", title: "Onboarding shift", start: calDay(4, "12:00"), end: calDay(4, "17:30"), calendar: "shifts" },
  { id: "e13", title: "Month-end billing run", start: calDay(5, "06:00"), end: calDay(5, "08:00"), calendar: "billing" },
  { id: "e14", title: "Company holiday", start: calDay(8), allDay: true, calendar: "holidays" },
  { id: "e15", title: "Planning", start: calDay(9, "10:00"), end: calDay(9, "11:30"), calendar: "personal" },
  { id: "e16", title: "Sam on vacation", start: calDay(10), end: calDay(12), allDay: true, calendar: "pto" },
  { id: "e17", title: "Evening shift", start: calDay(-4, "16:00"), end: calDay(-4, "22:00"), calendar: "shifts" },
  { id: "e18", title: "Dunning run", start: calDay(-2, "07:00"), end: calDay(-2, "08:00"), calendar: "billing" },
];
const CAL_SAMPLES: Record<string, unknown> = { "{calendars}": CAL_SOURCES, "{events}": CAL_EVENTS };
const calendarProps = (p: Props) =>
  Object.fromEntries(Object.entries(p).map(([k, v]) => [k, typeof v === "string" && v in CAL_SAMPLES ? CAL_SAMPLES[v] : v])) as unknown as CalendarProps;

// Tree samples after the Dunav DS tree: an organization, projects and settings. Contract examples name them {workspace}, {open} and {checked}.
const leaf = (id: string, label: string): TreeItem => ({ id, label });
const TREE_ITEMS: TreeItem[] = [
  { id: "org", label: "Organization", children: [
    { id: "eng", label: "Engineering", children: [leaf("eng-1", "Noah Pierre"), leaf("eng-2", "Lana Steiner"), leaf("eng-3", "Kari Rasmussen")] },
    { id: "design", label: "Design", children: [leaf("sienna", "Sienna Hewitt"), leaf("ammar", "Ammar Foley"), leaf("caitlyn", "Caitlyn King")] },
    { id: "product", label: "Product", children: [leaf("prod-1", "Olivia Rhye"), leaf("prod-2", "Phoenix Baker")] },
    { id: "marketing", label: "Marketing", children: [leaf("mkt-1", "Lori Bryson")] },
    { id: "sales", label: "Sales", children: [leaf("sales-1", "Zahir Mays"), leaf("sales-2", "Andi Lane")] },
    { id: "finance", label: "Finance", children: [leaf("fin-1", "Demi Wilkinson")] },
  ] },
  { id: "projects", label: "Projects", children: [
    { id: "powersurge", label: "Powersurge", children: [
      { id: "brief", label: "Client brief", children: [leaf("brief-1", "Brief_v1"), leaf("brief-2", "Brief_v2")] },
      leaf("deliverables", "Deliverables"),
    ] },
    { id: "ikigai", label: "Ikigai Labs", children: [leaf("ikigai-1", "Kickoff notes"), leaf("ikigai-2", "Roadmap")] },
  ] },
  { id: "settings", label: "Settings", children: [leaf("members", "Members"), leaf("billing", "Billing")] },
];
const TREE_SAMPLES: Record<string, unknown> = {
  "{workspace}": TREE_ITEMS,
  "{open}": ["org", "design", "projects", "powersurge", "brief"],
  "{checked}": ["design"],
};
const treeProps = (p: Props) =>
  Object.fromEntries(Object.entries(p).map(([k, v]) => [k, typeof v === "string" && v in TREE_SAMPLES ? TREE_SAMPLES[v] : v])) as unknown as TreeViewProps;

// Cascader samples after the Figma field picker: invoice fields, with related records that open more fields.
// Contract examples name them {fields}, {path} and {locations}.
const f = (value: string, type: string): CascaderOption => ({ value, label: value, type });
const USER_FIELDS: CascaderOption[] = [
  f("Created", "Date"), f("DefaultFlag", "Num"), f("DisplayFlag", "Num"), f("Email", "Text"), f("Id", "Num"), f("Tzname", "Text"),
  f("Updated", "Date"), f("UtcOffset", "Num"),
];
const CASCADER_FIELDS: CascaderOption[] = [
  { value: "AccountingPeriod", label: "AccountingPeriod", path: "Id", relation: "parent", children: [f("Id", "Num"), f("Name", "Text"), f("StartDate", "Date"), f("EndDate", "Date")] },
  f("AchBankAcctNum", "Text"), f("AchToken", "Num"), f("Address1", "Text"), f("AllocatedToExtAc", "Date"), f("Amount", "Num"),
  { value: "ApproveInvoice", label: "ApproveInvoice", path: "Id", relation: "parent", children: [f("ApprovedBy", "Text"), f("ApprovedDate", "Date"), f("Status", "Text")] },
  f("Autoallocate", "Num"), f("BankTransactionId", "Num"),
  { value: "BillingProfile", label: "BillingProfile", path: "Id", relation: "parent", children: [
    { value: "Account", label: "Account", path: "Id", relation: "parent", children: [
      f("AccountNumber", "Text"), f("Name", "Text"), f("Status", "Text"),
      { value: "Owner", label: "Owner", path: "User.Id", relation: "parent", children: USER_FIELDS },
    ] },
    f("BillingCycle", "Text"), f("Currency", "Text"), f("PaymentTerms", "Text"),
  ] },
  { value: "BpPayout", label: "BpPayout", path: "Id", relation: "parent", children: [f("Amount", "Num"), f("PayoutDate", "Date")] },
  { value: "Bppay_Payout_Report_Detail", label: "Bppay_Payout_Report_Detail", path: "Payment.ItemId", relation: "children", children: [f("Amount", "Num"), f("Fee", "Num"), f("ReportDate", "Date")] },
  { value: "Bppay_Payout", label: "Bppay_Payout", path: "Payment.Id", relation: "children", children: [f("Amount", "Num"), f("Status", "Text")] },
  { value: "C_Remittancesets", label: "C_Remittancesets", path: "Payment.Id", relation: "children", children: [f("Name", "Text"), f("Total", "Num")] },
  { value: "CreatedUserIdObj", label: "CreatedUserIdObj", path: "User.Id", relation: "parent", children: USER_FIELDS },
  f("DueDate", "Date"), f("InvoiceNumber", "Text"),
];
const CASCADER_LOCATIONS: CascaderOption[] = [
  { value: "na", label: "North America", children: [
    { value: "us", label: "United States", children: [{ value: "nyc", label: "New York" }, { value: "sf", label: "San Francisco" }, { value: "austin", label: "Austin" }] },
    { value: "ca", label: "Canada", children: [{ value: "toronto", label: "Toronto" }, { value: "vancouver", label: "Vancouver" }] },
  ] },
  { value: "eu", label: "Europe", children: [
    { value: "de", label: "Germany", children: [{ value: "berlin", label: "Berlin" }, { value: "munich", label: "Munich" }] },
    { value: "rs", label: "Serbia", children: [{ value: "belgrade", label: "Belgrade" }, { value: "novisad", label: "Novi Sad" }] },
  ] },
];
const CASCADER_SAMPLES: Record<string, unknown> = {
  "{fields}": CASCADER_FIELDS,
  "{path}": ["BillingProfile", "Account", "Owner", "Email"],
  "{locations}": CASCADER_LOCATIONS,
};
const cascaderProps = (p: Props) =>
  Object.fromEntries(Object.entries(p).map(([k, v]) => [k, typeof v === "string" && v in CASCADER_SAMPLES ? CASCADER_SAMPLES[v] : v])) as unknown as CascaderProps;

// Lookup samples after the Figma product lookup. Contract examples name them {productColumns} and {products}.
const PRODUCT_COLUMNS: TableColumn[] = [
  { key: "name", header: "Product name", width: "22%" },
  { key: "id", header: "ID" },
  { key: "method", header: "Rating method" },
  { key: "type", header: "Product type" },
  { key: "level", header: "Product level" },
  { key: "status", header: "Status" },
  { key: "rate", header: "Rate", numeric: true },
  { key: "created", header: "Created" },
];
const product = (id: string, name: string, method: string, type: string, level: string, active: boolean, rate: string, created: string): LookupRow => ({
  id, name, method, type, level, rate, created,
  status: <Cell size="sm" type="badge" label={active ? "Active" : "Deactivated"} intent={active ? "success" : "neutral"} />,
});
const PRODUCTS: LookupRow[] = [
  product("13980", "On-Demand Virtual Training - Gold", "One Time Charge", "Training", "Gold", false, "$3,000.00", "06/04/2022"),
  product("13981", "On-Demand Virtual Training - Silver", "One Time Charge", "Training", "Silver", false, "$2,000.00", "06/04/2022"),
  product("13982", "On-Demand Virtual Training - Bronze", "One Time Charge", "Training", "Bronze", false, "$1,000.00", "06/04/2022"),
  product("13984", "Software Maintenance - Dedicated", "Subscription", "Maintenance", "Gold", true, "$14,000.00", "06/04/2022"),
  product("13985", "Software Maintenance - Basic", "Subscription", "Maintenance", "Silver", false, "$6,000.00", "06/04/2022"),
  product("13987", "Software Maintenance - Dedicated Support", "Subscription", "Support", "Enterprise", true, "$12,000.00", "06/04/2022"),
  product("13988", "Software Maintenance - Dedicated Bronze", "Subscription", "Maintenance", "Bronze", true, "$10,000.00", "06/04/2022"),
  product("13989", "Software Subscription - Gold", "Subscription", "API", "Enterprise", true, "$12,000.00", "06/04/2022"),
  product("13990", "Software Subscription - Silver", "Subscription", "Software", "Silver", false, "$225,000.00", "06/04/2022"),
  product("13991", "Software Subscription - Bronze", "Subscription", "Software", "Bronze", false, "$200,000.00", "06/04/2022"),
  product("13992", "Implementation - Gold", "One Time Charge", "Implementation", "Gold", false, "$80,000.00", "06/04/2022"),
  product("13993", "Implementation - Silver", "One Time Charge", "Implementation", "Silver", false, "$70,000.00", "06/04/2022"),
  product("13994", "Implementation - Bronze", "One Time Charge", "Implementation", "Bronze", false, "$60,000.00", "06/04/2022"),
  product("13995", "BB Product - Subscription", "Subscription", "Software", "Gold", false, "$1,000.00", "06/13/2022"),
  product("13996", "BB Product - Hardware", "One Time Charge", "Other", "Gold", false, "$1,000.00", "06/13/2022"),
  product("13997", "Backup & Disaster Recovery", "Subscription", "Disaster Recovery Services", "Enterprise", false, "$375,000.00", "07/08/2022"),
  product("13998", "24x7 Toll Free Support", "Subscription", "Support", "Enterprise", false, "$0.00", "07/08/2022"),
  product("13999", "Ajanta's Revenue Subscription", "Subscription", "Support", "Enterprise", false, "$0.00", "09/23/2022"),
];
// More values in a cell: Rate shows a tiered product's first band; its Count opens every band before the pick.
const TIERED_PRODUCT_COLUMNS: TableColumn[] = PRODUCT_COLUMNS.map((c) => (c.key === "rate" ? { ...c, numeric: false, opensDetail: true } : c));
const TIERED_PRODUCTS: LookupRow[] = [
  product("72090", "Sandbox Environment", "Tiered", "Software", "Enterprise", true, "USD 0–10,000: 1,800.00", "09/29/2026"),
  ...PRODUCTS.slice(0, 5),
];
const TIERED_NAMES: Record<string, string> = { "72090": "Sandbox Environment" };
const LOOKUP_SAMPLES: Record<string, unknown> = {
  "{productColumns}": PRODUCT_COLUMNS, "{products}": PRODUCTS,
  "{tieredProductColumns}": TIERED_PRODUCT_COLUMNS, "{tieredProducts}": TIERED_PRODUCTS,
  // Keyed by id: the dialog turns each name into a button, so row.name is not plain text there.
  "{productBands}": (row: TableRow) => rateBandTable(TIERED_NAMES[row.id ?? ""]), "{productBandCount}": (row: TableRow) => rateBandCount(TIERED_NAMES[row.id ?? ""]),
};
const lookupProps = (p: Props) =>
  Object.fromEntries(Object.entries(p).map(([k, v]) => [k, typeof v === "string" && v in LOOKUP_SAMPLES ? LOOKUP_SAMPLES[v] : v])) as unknown as LookupProps;

const MENU_ITEMS: DropdownEntry[] = [
  { id: "edit", label: "Edit" },
  { id: "duplicate", label: "Duplicate" },
  { id: "archive", label: "Archive", disabled: true },
  { divider: true },
  { id: "delete", label: "Delete", icon: "delete", danger: true },
];
const COMMAND_GROUPS: GlobalSearchGroup[] = [
  {
    heading: "Records",
    items: [
      { id: "invoices", label: "Invoices", description: "Billing › Invoices", icon: "receipt_long" },
      { id: "customers", label: "Customers", description: "Accounts › Customers", icon: "group" },
      { id: "subscriptions", label: "Subscriptions", description: "Billing › Subscriptions", icon: "autorenew" },
    ],
  },
  {
    heading: "Reports",
    items: [
      { id: "revenue", label: "Revenue by month", icon: "bar_chart" },
      { id: "aging", label: "Accounts receivable aging", icon: "bar_chart" },
    ],
  },
  {
    heading: "Actions",
    items: [
      { id: "new-invoice", label: "Create invoice", icon: "add", shortcut: "N" },
      { id: "export", label: "Export all data", icon: "download", disabled: true },
    ],
  },
];
const FILTER_ITEMS: DropdownEntry[] = [
  { id: "paid", label: "Paid", checkbox: true, selected: true },
  { id: "due", label: "Due", checkbox: true, selected: true },
  { id: "overdue", label: "Overdue", checkbox: true, selected: false },
];

export const registry: Record<string, Entry> = {
  Accordion: {
    // Keyed by props so defaultExpanded applies again when the example changes.
    render: (p) => <Accordion key={JSON.stringify(p)} {...(p as object)} items={(p.items as AccordionItem[] | undefined) ?? []} />,
    preview: {
      defaultExpanded: "hours",
      items: [
        { id: "hours", title: "Hours", content: "Weekdays 9 to 5. Closed on public holidays." },
        { id: "address", title: "Address", content: "Knez Mihailova 1, Belgrade." },
        { id: "parking", title: "Parking", content: "Free parking behind the building for the first two hours." },
      ],
    },
    hint: "Open one item at a time. Clicking the open item closes it.",
    block: true,
    card: <div style={{ width: "85%" }}><Accordion items={[{ id: "a", title: "Hours", content: "" }, { id: "b", title: "Address", content: "" }]} /></div>,
  },
  Callout: {
    // Keyed by props so a dismissed Callout comes back when a control changes.
    render: ({ children, ...p }) => <Callout key={JSON.stringify(p) + String(children)} {...(p as object)}>{(children as string) || "Callout message goes here"}</Callout>,
    preview: { children: "Callout message goes here", actionLabel: "Main action", closeButton: true },
    block: true,
    card: <div style={{ width: "85%" }}><Callout intent="success">Your changes are saved.</Callout></div>,
  },
  AlertDialog: {
    render: (p) => <AlertDialogDemo {...(p as { title: string; description: string; actionLabel: string })} />,
    preview: { title: "Leave this page?", description: "You have unsaved changes. Continue without saving?", actionLabel: "Continue" },
    hide: ["open"],
    snippet: { open: "{open}", onCancel: "{close}", onAction: "{confirm}" },
    hint: "Open the dialog, then switch size and action intent. Escape cancels. Clicking the backdrop does not.",
    card: <Button>Show dialog</Button>,
  },
  Avatar: {
    render: (p) => <Avatar {...(p as { name: string })} />,
    preview: { name: "Maya Chen", src: "/faces/maya-chen.jpg" },
    extras: { appearance: { values: ["photo", "initials"], default: "photo" } },
    normalize: ({ appearance, ...p }) => (appearance === "initials" ? { ...p, src: undefined } : p),
    hint: "Switch size and appearance to preview a photo or initials from the name.",
    card: <div style={{ display: "flex", gap: 8 }}><Avatar name="Maya Chen" src="/faces/maya-chen.jpg" /><Avatar name="Boris Jovanovic" /></div>,
  },
  AvatarGroup: {
    render: (p) => <AvatarGroup {...(p as object)} items={(p.items as AvatarGroupItem[] | undefined) ?? []} />,
    preview: {
      label: "Assignees",
      items: [
        { name: "Maya Chen", src: "/faces/maya-chen.jpg" },
        { name: "Ada Jones" },
        { name: "Noah Williams", src: "/faces/noah-williams.jpg" },
        { name: "Leo" },
        { name: "Iris Okafor", src: "/faces/iris-okafor.jpg" },
        { name: "Rio Vale" },
      ],
    },
    hint: "Switch size and shape across a stack of six people: three faces plus a +3 count.",
    card: <AvatarGroup label="Assignees" items={[{ name: "Maya Chen", src: "/faces/maya-chen.jpg" }, { name: "Ada Jones" }, { name: "Noah Williams", src: "/faces/noah-williams.jpg" }, { name: "Leo" }, { name: "Mira" }]} />,
  },
  Badge: {
    render: ({ children, ...p }) => <Badge {...(p as object)}>{(children as string) || "Badge"}</Badge>,
    preview: { intent: "info", children: "In progress" },
    normalize: (p) => (p.iconOnly && !p.icon ? { ...p, icon: "info" } : p),
    card: <div style={{ display: "flex", gap: 8 }}><Badge intent="success">Paid</Badge><Badge intent="warning">Pending</Badge><Badge intent="danger" emphasis="strong">Overdue</Badge></div>,
  },
  BadgeAlt: {
    render: ({ children, ...p }) => <BadgeAlt {...(p as object)}>{(children as string) || "In progress"}</BadgeAlt>,
    preview: { intent: "info", children: "In progress" },
    card: <div style={{ display: "flex", gap: 8 }}><BadgeAlt intent="success">Active</BadgeAlt><BadgeAlt intent="warning">Pending</BadgeAlt><BadgeAlt intent="brand">Beta</BadgeAlt></div>,
  },
  BarChart: {
    // Sample data swaps in for its {names}; a white panel like a page. Keyed so switching a control plays the motion again.
    render: (p) => <div style={chartPanel}><BarChartPick key={JSON.stringify(p)} {...chartProps<BarChartProps>(p)} /></div>,
    preview: {
      label: "Invoices by status by time", title: "Invoices by status", subtitle: "Last 7 weeks, all accounts",
      categories: "{weeks}", series: "{statuses}", format: "currency", stacked: true,
    },
    extras: { bars: { values: ["stacked", "ranked"], default: "stacked" } },
    // highlightIntent paints the bars named in highlight, and only the ranked bars name any.
    hide: (p) => (p.bars === "ranked" ? [] : ["highlightIntent"]),
    // Ranked: one series sorted longest first, with the top and bottom bars picked out, as in the Figma.
    normalize: ({ bars, ...p }) =>
      bars === "ranked"
        ? { ...p, title: "Open balance by customer", subtitle: "Highest and lowest picked out, this period", categories: "{customers}", series: "{balances}", orientation: "horizontal", stacked: false, highlight: [0, 5] }
        : p,
    hint: "Click a bar to pick that category, or focus the chart and press Enter; click it again or press Clear to let go. Switch the bars and the orientation. Ranked names the first and last bar in highlight, so the highlight intent paints those two and the other four keep the series gray. Turn the title, stacked, values, grid, legend and animate on and off.",
    block: true,
    card: <div style={{ width: "100%" }}><BarChart label="Invoices by status" categories={["W1", "W2", "W3", "W4"]} series={[{ name: "Paid", values: [3, 5, 4, 6] }, { name: "Sent", values: [2, 2, 3, 2] }]} stacked showLegend={false} height={96} animate={false} /></div>,
  },
  Breadcrumb: {
    render: (p) => <Breadcrumb {...(p as object)} items={(p.items as BreadcrumbItem[] | undefined) ?? []} />,
    preview: { items: [{ label: "Home", href: "#" }, { label: "Invoices", href: "#" }, { label: "INV-1042" }] },
    extras: { trail: { values: ["short", "collapsed"], default: "short" } },
    normalize: ({ trail, ...p }) =>
      trail === "collapsed"
        ? { ...p, maxItems: 4, items: [{ label: "Home", href: "#" }, { label: "Customers", href: "#" }, { label: "Acme Corp", href: "#" }, { label: "Accounts", href: "#" }, { label: "ACC-2231", href: "#" }, { label: "Settings" }] }
        : p,
    hint: "Switch separator and trail. The current page is never a link. The ellipsis is visual only.",
    card: <Breadcrumb items={[{ label: "Home", href: "#" }, { label: "Invoices", href: "#" }, { label: "INV-1042" }]} />,
  },
  Button: {
    render: ({ children, ...p }) => <Button {...(p as object)}>{(children as string) || "Continue"}</Button>,
    preview: { emphasis: "strong", intent: "brand", children: "Continue" },
    // type is the HTML button type (button / submit / reset), not a visual option.
    hide: ["type"],
    // Only the allowed pairs: an intent that does not go with the emphasis snaps to the first one that does,
    // and toggle is dropped where it is not allowed (strong, or minimal brand/danger).
    normalize: (p) => {
      const pairs: Record<string, string[]> = { strong: ["brand", "danger"], subtle: ["neutral"], minimal: ["neutral", "brand", "danger"] };
      const emphasis = (p.emphasis as string | undefined) ?? "subtle";
      const allowed = pairs[emphasis] ?? pairs.subtle;
      const intent = allowed.includes(p.intent as string) ? p.intent : allowed[0];
      const q: typeof p = { ...p, intent, toggle: intent === "neutral" ? p.toggle : undefined };
      return q.iconOnly && !q.iconStart ? { ...q, iconStart: "search", children: "Search" } : q;
    },
    hint: "Pick an emphasis, then an intent. Only the allowed pairs show: strong brand or danger, subtle neutral, minimal neutral, brand or danger.",
    card: <div style={{ display: "flex", gap: 8 }}><Button emphasis="strong" intent="brand">Strong</Button><Button>Subtle</Button></div>,
  },
  FilterButton: {
    // ButtonFilterDemo keeps on/off in local state. Keyed so switching controls starts fresh.
    render: (p) => <ButtonFilterDemo key={JSON.stringify(p)} {...(p as object)} />,
    preview: { children: "Status", onToggle: "{toggleStatus}" },
    extras: { filters: { values: ["none", "1", "3"], default: "none" }, value: { values: ["none", "Pending"], default: "none" } },
    normalize: ({ filters, value, ...p }) => ({ ...p, count: filters === "none" || !filters ? 0 : Number(filters), value: value === "none" ? undefined : value }),
    hint: "Pick a value or applied filters to set it: it turns blue and splits. Click the name to switch it on and off; off is dashed. Turn off has dropdown for a plain chip.",
    card: <div style={{ display: "flex", gap: 8 }}><FilterButton>Status</FilterButton><FilterButton value="Pending" onToggle={() => {}}>Status</FilterButton></div>,
  },
  ButtonGroup: {
    render: ({ children, ...p }) => (
      <ButtonGroup {...(p as object)}>
        {((children as Props[] | undefined) ?? []).map(({ children: text, ...b }, i) => <Button key={i} {...(b as object)}>{text as string}</Button>)}
      </ButtonGroup>
    ),
    preview: {
      label: "Plan period",
      children: [{ emphasis: "subtle", children: "Day" }, { emphasis: "subtle", children: "Week" }, { emphasis: "subtle", children: "Month" }],
    },
    card: <ButtonGroup label="Plan period"><Button>Day</Button><Button>Week</Button><Button>Month</Button></ButtonGroup>,
  },
  ListDetail: {
    // The pattern in the frame on Billing › Invoices, driven the way a screen would drive it: the open invoice lives in the screen.
    render: ({ shell, stage, open, variant, layout, boot, loading, loadingShape }) => (
      <BootPlayer speed={(boot as BootSpeed) ?? "off"}>
        {(booting) => (
          <ListDetailDemo
            key={`${open}-${variant}-${layout}`} shell={shell !== false} stage={String(stage ?? "desktop")} picked={open !== false}
            variant={(variant as ListDetailVariant | undefined) ?? "plain"} layout={(layout as ListDetailLayout | undefined) ?? "side"}
            loading={booting || loading === true}
            loadingShape={loadingShape === "rows" ? "rows" : "content"}
          />
        )}
      </BootPlayer>
    ),
    // Open over the contract default, so the preview starts with an invoice showing.
    preview: { open: true },
    hide: ["list", "detail", "open", "title", "actions", "empty", "onBack", "backLabel", "label", "loadingRows"],
    toggles: { shell: { label: "In the app frame", default: true } },
    extras: {
      variant: { values: ["plain", "groups", "template", "actions", "nested", "tree"], default: "plain" },
      stage: { values: ["desktop", "laptop", "tablet", "phone"], default: "desktop" },
      boot: { values: ["off", "fast", "typical", "slow"], default: "off" }, bootNav: { values: ["brand", "neutral"], default: "brand" },
    },
    labels: { loadingShape: "Skeleton shape" },
    hint: "Boot plays the page load over time and reads out the skeleton's timing rule as it runs. Pick invoices and the pane beside the list follows. Switch the list: groups splits it by status under headers that fold, template adds avatars, unread dots and status lines, actions puts every invoice action in a More menu, nested starts at the accounts, where a click steps into one's invoices with Back to return, and tree opens an account's invoices right under it. Set layout to stacked for the record under the list, or inline for the record under its row. Set the stage to phone: the list shows alone, a row opens the invoice over it, and Back returns. Turn the frame off to see the pattern on its own.",
    block: true,
    wide: true,
    page: <ListDetailDemo shell />,
    card: (
      <div style={{ width: 340, display: "grid", gridTemplateColumns: "2fr 3fr", border: "var(--border-width-thin) solid var(--border-neutral-subtle)", borderRadius: "var(--radius-medium)", background: "var(--surface-flat)", overflow: "hidden" }}>
        <div style={{ borderInlineEnd: "var(--border-width-thin) solid var(--border-neutral-subtle)", padding: "var(--space-xsmall)", display: "flex", flexDirection: "column", gap: "var(--space-xsmall)" }}>
          <Skeleton shape="text" /><Skeleton shape="text" /><Skeleton shape="text" />
        </div>
        <div style={{ padding: "var(--space-xsmall)", display: "flex", flexDirection: "column", gap: "var(--space-xsmall)" }}>
          <Skeleton shape="text" width="60%" /><Skeleton shape="text" /><Skeleton shape="text" />
        </div>
      </div>
    ),
  },
  SettingsPage: {
    // The pattern in the frame, driven the way a screen would drive it: which place is chosen lives in the screen.
    render: ({ shell, notice, stage, boot, loading, ...p }) => (
      <BootPlayer speed={(boot as BootSpeed) ?? "off"}>
        {(booting) => (
          <SettingsPageDemo
            {...(p as Record<string, unknown>)}
            loading={booting || loading === true}
            shell={shell !== false} notice={Boolean(notice)} stage={String(stage ?? "desktop")}
          />
        )}
      </BootPlayer>
    ),
    preview: {},
    hide: ["children", "intro", "label", "loadingTiles"],
    toggles: {
      notice: { label: "Something to say first", default: false },
      shell: { label: "In the app frame", default: true },
    },
    extras: { stage: { values: ["desktop", "laptop", "tablet", "phone"], default: "desktop" }, boot: { values: ["off", "fast", "typical", "slow"], default: "off" }, bootNav: { values: ["brand", "neutral"], default: "brand" } },
    labels: { loadingShape: "Skeleton shape" },
    hint: "Boot plays the page load over time and reads out the skeleton's timing rule as it runs: content boots one tile-shaped skeleton per place, rows the old fixed grid. Stage narrows the box the frame lives in, so watch the tiles and the rail on a phone. Every place under Settings, each tile its own color. Pick one and the side nav follows. Turn the notice on for a line that has to be read before the tiles, and the frame off to see the settings home on its own.",
    block: true,
    wide: true,
    page: <SettingsPageDemo shell />,
    card: (
      <div style={{ width: 340, display: "flex", flexDirection: "column", gap: "var(--space-small)" }}>
        <NavTile title="Security & Users" description="Roles, sharing groups and approvals." icon="shield_person" intent="red" href="#" />
        <NavTile title="Billing" description="Invoices, statements, templates and periods." icon="receipt_long" intent="brand" href="#" />
      </div>
    ),
  },
  Legend: {
    // On the stage the keys switch, so the toggling shows; Variants show the plain key.
    render: ({ toggles, ...p }) => {
      const props = legendProps(p);
      return <div style={{ ...chartPanel, width: p.orientation === "vertical" ? "auto" : "100%" }}>
        {toggles ? <LegendDemo {...props} /> : <Legend {...props} />}
      </div>;
    },
    preview: { items: "{seriesWithValues}", orientation: "horizontal", shape: "square" },
    hide: ["items", "hidden", "defaultHidden", "onHiddenChange", "decorative"],
    toggles: { toggles: { label: "Keys switch series", default: true } },
    hint: "Switch the direction, shape, size and place. With the switch on, each key is a button: press one to drop that series, press it again to bring it back.",
    card: <Legend size="sm" items={LEGEND_SERIES} />,
  },
  WaterfallChart: {
    render: (p) => <div style={chartPanel}><WaterfallChart key={JSON.stringify(p)} {...chartProps<WaterfallChartProps>(p)} /></div>,
    preview: {
      label: "Balance movement this month", title: "Balance movement this month", subtitle: "Northwind Traders, September",
      items: "{waterfallBalance}", format: "currency",
    },
    hint: "Each bar starts where the one before it ended; the dotted line is what makes them one running total. Opening and closing are totals from zero. Hover or use the arrow keys for the change and the running total. Switch the up, down and total colours, and turn the values, connectors, grid, legend and animate on and off. Variants has a revenue bridge and a run that goes under zero into credit.",
    block: true,
    card: <div style={{ width: "100%" }}><WaterfallChart label="Balance movement" items={[{ label: "Open", value: 482, kind: "total" }, { label: "Charges", value: 196 }, { label: "Paid", value: -366 }, { label: "Close", value: 312, kind: "total" }]} height={96} showValues={false} animate={false} /></div>,
  },
  Heatmap: {
    render: (p) => <div style={chartPanel}><Heatmap key={JSON.stringify(p)} {...chartProps<HeatmapProps>(p)} /></div>,
    preview: {
      label: "API calls by day and hour", title: "API calls by day and hour", subtitle: "Last 7 days, UTC",
      rows: "{heatDays}", columns: "{heatHours}", values: "{heatCalls}", intent: "cyan",
    },
    hint: "One colour, five weights up to the busiest cell. Hover or use the arrow keys in both directions for the row, the column and the value. Switch the intent and the size; showValues writes the numbers in the cells, and only lg has the room. Variants has a grid with the numbers in it and one with gaps, where a cell with no value draws empty.",
    block: true,
    card: <div style={{ width: "100%" }}><Heatmap label="API calls" rows={["Mon", "Tue", "Wed"]} columns={["00", "06", "12", "18"]} values={[[12, 48, 220, 96], [18, 52, 260, 104], [9, 40, 180, 88]]} intent="cyan" size="sm" showLegend={false} showHeader={false} /></div>,
  },
  FunnelChart: {
    render: (p) => <div style={chartPanel}><FunnelChart key={JSON.stringify(p)} {...chartProps<FunnelChartProps>(p)} /></div>,
    preview: {
      label: "Quote to payment this quarter", title: "Quote to payment this quarter", subtitle: "Q3, all accounts",
      steps: "{funnelStages}",
    },
    hint: "One solid stack: every step is a band of the same height in its own colour. The stack tapers evenly from the first step to the last, so the counts are read from the keys, the tooltip and the words beside the bands. Hover or use the arrow keys for the count and the share. Switch the direction between funnel and pyramid, and where the keys sit. Variants names the steps beside their bands, builds a pyramid up to its base, and switches the share to the step before.",
    block: true,
    card: <div style={{ width: "100%" }}><FunnelChart label="Quote to payment" steps={[{ label: "Quotes", value: 1840 }, { label: "Orders", value: 1120 }, { label: "Paid", value: 742 }]} height={150} showLegend={false} animate={false} /></div>,
  },
  ScatterChart: {
    render: (p) => <div style={chartPanel}><ScatterChart key={JSON.stringify(p)} {...chartProps<ScatterChartProps>(p)} /></div>,
    preview: {
      label: "Spend against usage by account", title: "Spend against usage by account", subtitle: "15 accounts, last 30 days",
      series: "{scatterAccounts}", xName: "Credits used", yName: "Monthly spend", yFormat: "currency",
    },
    hint: "One dot a record, two measures. Hover near a dot and the nearest one answers; the arrow keys walk them in order. Switch the formats of the two axes apart, and turn the grid, legend and animate on and off. Variants plots days late against balance with the dot as big as the number of open invoices.",
    block: true,
    card: <div style={{ width: "100%" }}><ScatterChart label="Spend against usage" series={[{ name: "Accounts", intent: "cyan", points: [{ x: 320, y: 1400 }, { x: 980, y: 4100 }, { x: 1680, y: 6200 }, { x: 2460, y: 9100 }, { x: 610, y: 2300 }] }]} xName="Credits" yName="Spend" height={110} showLegend={false} animate={false} /></div>,
  },
  RadarChart: {
    render: (p) => <div style={chartPanel}><RadarChart key={JSON.stringify(p)} {...chartProps<RadarChartProps>(p)} /></div>,
    preview: {
      label: "Account health by measure", title: "Account health by measure", subtitle: "Northwind Traders against the average",
      axes: "{radarMeasures}", series: "{radarHealth}", max: 100,
    },
    hint: "Every point is a measure on the same scale; a series is one outline across all of them. Hover anywhere in the web or use the arrow keys and the nearest point answers with both values; the keys wrap round the web. Switch the rings, the fill, the scale labels and where the keys sit. Variants has the ring values written up the first axis, three series with the fill off, and the keys beside the web.",
    block: true,
    card: <div style={{ width: "100%" }}><RadarChart label="Account health" axes={["Billing", "Usage", "Support", "Adoption", "Payments", "Contract"]} series={[{ name: "Account", values: [82, 64, 91, 70, 88, 76], intent: "cyan" }, { name: "Average", values: [70, 72, 68, 65, 74, 69], intent: "orange" }]} max={100} height={150} showLegend={false} animate={false} /></div>,
  },
  Sparkline: {
    // A sparkline lives in a row, so the example sits on a white panel at the width of a table column.
    render: (p) => <div style={{ ...chartPanel, width: 220 }}><Sparkline key={JSON.stringify(p)} {...chartProps<SparklineProps>(p)} /></div>,
    preview: { label: "Credits used", values: "{sparkCredits}", intent: "cyan", showLast: true },
    hint: "No axes, no legend, no tooltip: the shape only. Switch the kind between line, area and bars, and the size sm, md and lg. showLast picks the end out. It fills whatever box it is in — here the width of a table column.",
    card: <div style={{ width: 120 }}><Sparkline label="Credits used" values={[40, 36, 52, 48, 61, 58, 72]} intent="cyan" showLast /></div>,
  },
  LineChart: {
    // Sample data swaps in for its {names}; a white panel like a page. Keyed so switching a control plays the motion again.
    render: (p) => <div style={chartPanel}><LineChart key={JSON.stringify(p)} {...chartProps<LineChartProps>(p)} /></div>,
    preview: {
      label: "Revenue by period", title: "Revenue by period", subtitle: "Last 6 months, all accounts",
      categories: "{months}", series: "{revenue}", format: "currency", area: true, showPoints: true, showValues: true,
    },
    hint: "Hover or use the arrow keys for the tooltip. Turn the title, area, stacked, points, values, grid, legend and animate on and off. Variants has a limit line, a dashed forecast, a today marker, and a line and an area that step instead of sloping.",
    block: true,
    card: <div style={{ width: "100%" }}><LineChart label="Revenue" categories={["Jan", "Feb", "Mar", "Apr", "May"]} series={[{ name: "Revenue", values: [3, 3.4, 4.1, 4.3, 4.8], intent: "green" }]} area showLegend={false} height={96} animate={false} /></div>,
  },
  ListPage: {
    // The pattern, driven the way a screen would drive it: the filters, the ticks and the page live in the screen.
    render: ({ state, shell, stage, boot, loadingShape, rowsAs, ...p }) => (
      // Boot plays the whole load over time and reads out the skeleton's own timing rule as it runs.
      <BootPlayer speed={(boot as BootSpeed) ?? "off"}>
        {(booting) => (
          <ListPageDemo
            {...(p as Record<string, unknown>)}
            rowsAs={rowsAs === "datagrid" ? "datagrid" : "table"}
            state={booting ? "loading" : ((state as "ready" | "loading" | "empty" | "error") ?? "ready")}
            loadingShape={loadingShape === "rows" ? "rows" : "content"}
            shell={shell !== false}
            stage={String(stage ?? "desktop")}
          />
        )}
      </BootPlayer>
    ),
    preview: { state: "ready" },
    hide: ["children", "toolbar", "pagination", "bulk", "empty", "error", "onRetry", "label", "loadingRows", "loadingColumns"],
    labels: { loadingShape: "Skeleton shape", rowsAs: "Rows as" },
    toggles: { shell: { label: "In the app frame", default: true } },
    // Rows as is a look, so it rides above Stage and Boot; the State picker closes the panel under them.
    extras: { rowsAs: { values: ["table", "datagrid"], default: "table" }, stage: { values: ["desktop", "laptop", "tablet", "phone"], default: "desktop" }, boot: { values: ["off", "fast", "typical", "slow"], default: "off" }, bootNav: { values: ["brand", "neutral"], default: "brand" } },
    hint: "Rows as swaps the Table View's kit Table for a kit DataGrid, a list people edit in place; switch the state to loading and it boots in its own columns and at its own row heights. Boot plays the page load over time: pick fast, typical or slow and watch the skeleton's timing rule run — the line alone for 200ms, the skeleton held at least 400ms, then the content fading in over 150ms. Fast lands inside the first 200ms, so no skeleton is ever drawn. Stage narrows the box the frame lives in, so watch the list on a phone. Switch between Table View, List View and Card View: the same records, laid out three ways. Tick rows and the bar over the list becomes what can be done to them. In Table View the bar, the rows and the pages hold still as one block: scroll and whatever sits above the list goes for good, while the rows scroll inside the table's own box with the column names held at its top. Search, set a filter, change the page size, and switch the state to see the loading, empty and failed lists. Skeleton shape says what a loading list draws: content follows the rows this page was given — the table's own columns, its tick cell and its Actions column, or the ListView's rows, or the grid of Cards — so every bar stands where its value will; rows is the fallback grid for a list that has nothing to follow yet. Turn the frame off to see the list on its own.",
    block: true,
    wide: true,
    page: <ListPageDemo state="ready" shell />,
    card: (
      <div style={{ width: 340, display: "flex", flexDirection: "column", gap: "var(--space-small)" }}>
        <Toolbar label="Invoices" views={[{ id: "table", label: "Table View" }]} onRefresh={() => {}} actions={<Button size="sm" emphasis="strong" intent="brand" iconStart="add">New</Button>} />
        <Pagination total={248} defaultPage={2} showPageSize={false} />
      </div>
    ),
  },
  Link: {
    // Examples without href act in place, so the page does not jump.
    render: ({ children, ...p }) => <Link {...(p as object)}>{(children as string) || "View recent invoices"}</Link>,
    preview: { children: "View recent invoices" },
    hide: ["onClick"],
    hint: "Switch intent, external and disabled. Without href the link acts in place, as a button that looks like a link.",
    card: <span style={{ fontSize: "var(--font-size-small)", color: "var(--text-neutral)" }}>Legal entity: <Link>Parent Co</Link></span>,
  },
  LinkList: {
    render: (p) => (
      <div style={{ width: 320, maxWidth: "100%" }}>
        <LinkList {...(p as object)} items={(p.items as LinkListItem[] | undefined) ?? QUICK_LINK_ITEMS} />
      </div>
    ),
    preview: { label: "Quick links", items: QUICK_LINK_ITEMS },
    hide: ["items"],
    hint: "A record's quick links. Each row is one link with a chevron; Variants show icons, descriptions and links that open in a new tab.",
    card: <div style={{ width: 220 }}><LinkList label="Quick links" items={QUICK_LINK_ITEMS.slice(0, 3)} /></div>,
  },
  ListView: {
    // Keyed so switching a control starts fresh. The Groups switch splits the sample under two headers; examples pass their own items.
    render: ({ grouped, ...p }) => (
      // Full width up to 720, so two captioned lists share a row of Variants without spilling into each other.
      <div style={{ width: "100%", maxWidth: 720, minWidth: 0, background: "var(--surface-flat)", textAlign: "start" }}>
        <ListView
          key={JSON.stringify(p) + String(grouped)} {...(p as object)} label={(p.label as string) ?? "Invoices"}
          items={(p.items as ListViewItem[] | undefined) ?? LIST_VIEW_ITEMS}
          groups={(p.groups as never) ?? (grouped ? LIST_VIEW_GROUPS : undefined)}
        />
      </div>
    ),
    preview: { label: "Invoices", selection: "single", interaction: "drill", items: LIST_VIEW_ITEMS },
    hide: ["items", "groups", "selected", "collapsed"],
    toggles: { grouped: { label: "Groups", default: false } },
    block: true,
    // Variants stack top to bottom, so each list has the width it would have on a page.
    column: true,
    hint: "Switch selection and interaction: single picks one row, multiple adds checkboxes; drill opens a record, drag reorders by hand. Turn Groups on to split the list under headers, then try the header size, collapsible and sticky.",
    card: (
      <div style={{ width: "100%", background: "var(--surface-flat)" }}>
        <ListView label="Invoices" selection="single" defaultSelected={["inv-1043"]} items={LIST_VIEW_ITEMS.slice(2, 4)} />
      </div>
    ),
  },
  LoadingLine: {
    // Keyed on the props so switching the track restarts the slide, the way the page would start it.
    render: (p) => (
      <div style={{ width: "100%", maxWidth: 480 }}>
        <LoadingLine key={JSON.stringify(p)} {...(p as LoadingLineProps)} />
      </div>
    ),
    preview: { track: "line" },
    hint: "The 2px line a booting page draws over its content column. Switch track: line keeps the faint brand track behind the bar, none drops it for a line that rides an existing border. Turn loading off and nothing is drawn. With reduced motion the bar goes and the line breathes in place.",
    card: <div style={{ width: 220 }}><LoadingLine /></div>,
  },
  Logo: {
    render: (p) => <Logo {...(p as object)} />,
    preview: {},
    card: <Logo />,
  },
  LogoAI: {
    render: (p) => <LogoAI {...(p as object)} />,
    preview: {},
    card: <div style={{ display: "flex", gap: 16, alignItems: "center" }}><LogoAI /><LogoAI intent="filled" /></div>,
  },
  Calendar: {
    // Sample calendars and events swap in for their {names}. Keyed so switching controls starts fresh.
    render: (p) => <Calendar key={JSON.stringify(p)} {...calendarProps(p)} />,
    preview: { label: "Team calendar", calendars: "{calendars}", defaultEvents: "{events}" },
    // view is the controlled view; the switch inside changes it here.
    hide: ["view"],
    snippet: { onEventsChange: "{setEvents}" },
    hint: "Switch views and weeks. Click an empty day or time to add an event, an event to edit or delete it, Calendars to show or hide one. In Month, the arrow keys move the day.",
    block: true,
    wide: true,
    card: <div style={{ width: 400 }}><Calendar label="Team calendar" calendars={CAL_SOURCES} defaultEvents={CAL_EVENTS} readOnly /></div>,
  },
  Cascader: {
    // Sample fields swap in for their {names}. Keyed so switching controls starts fresh. Field keeps a form-like width;
    // panel gets the page width, like the field picker in a modal.
    render: (p) => (
      <div style={{ width: p.variant === "panel" ? "100%" : 360, maxWidth: "100%" }}>
        <Cascader key={JSON.stringify(p)} {...cascaderProps(p)} />
      </div>
    ),
    preview: { label: "Invoice field", options: "{fields}", defaultValue: "{path}", searchable: true },
    snippet: { onChange: "{setPath}" },
    hint: "Open the field and walk the columns: [+] opens a related record's fields, » its child records. Type to search every path. Switch variant to panel for the inline field picker.",
    block: true,
    card: <div style={{ width: "100%" }}><Cascader label="Invoice field" hideLabel options={CASCADER_FIELDS} defaultValue={["BillingProfile", "Account", "Owner", "Email"]} size="sm" /></div>,
  },
  Card: {
    // Figma's card is 554 wide; 420 here so two sit side by side in the variants.
    render: (p) => (
      <div style={{ width: 420, maxWidth: "100%" }}>
        <Card key={JSON.stringify(p)} {...(p as unknown as CardProps)} />
      </div>
    ),
    preview: {
      badge: "New", overline: "Req 6787686", title: "Alpha Logic wireless ergonomic mouse",
      description: "Rechargeable, 6 buttons and a thumb rest. Works with Windows and macOS over Bluetooth or the USB receiver.",
      amount: "$49.00", message: "In stock", icon: "mouse",
    },
    hide: ["selected"],
    // The Figma card's boolean properties. Footer is the real selectable prop; the rest drop parts in normalize.
    toggles: {
      showHeader: { label: "Header slot", default: true },
      showBadge: { label: "Badge", default: true },
      showOverline: { label: "Overline", default: true },
      showTitle: { label: "Title", default: true },
      showDescription: { label: "Secondary", default: true },
      showAmount: { label: "Tertiary", default: true },
      showMessage: { label: "Item message", default: true },
      showImage: { label: "Image", default: true },
      selectable: { label: "Footer", default: true },
    },
    normalize: ({ showHeader, showBadge, showOverline, showTitle, showDescription, showAmount, showMessage, showImage, badge, overline, title, description, amount, message, icon, ...p }) => ({
      ...p,
      ...(showHeader && showBadge ? { badge } : {}),
      ...(showHeader && showOverline ? { overline } : {}),
      ...(showTitle ? { title } : {}),
      ...(showDescription ? { description } : {}),
      ...(showAmount ? { amount } : {}),
      ...(showMessage ? { message } : {}),
      ...(showImage ? { icon } : {}),
    }),
    hint: "Turn each part of the card on and off. Click the card to pick it; switch the message intent and disabled.",
    card: (
      <div style={{ width: 300 }}>
        <Card badge="New" title="Alpha Logic wireless mouse" amount="$49.00" selectable defaultSelected />
      </div>
    ),
  },
  Carousel: {
    // Sample panels swap in for {slides}. Keyed so a changed layout starts on the first slide. Vertical gets a narrow column.
    render: (p) => (
      <div style={{ width: p.orientation === "vertical" ? 320 : "100%", maxWidth: "100%", margin: "0 auto" }}>
        <Carousel key={JSON.stringify(p)} {...(p as unknown as CarouselProps)} items={slides(p.orientation === "vertical")} />
      </div>
    ),
    preview: { items: "{slides}", showIndex: true },
    snippet: { items: "{slides}" },
    hint: "Page with the buttons, swipe or the arrow keys. Switch orientation, slides per view and alignment; turn on loop.",
    block: true,
    card: <div style={{ width: 400 }}><Carousel items={slides(false)} slidesPerView={2} /></div>,
  },
  Cell: {
    // tree previews in a real Table of parent and child accounts, so the toggles open and close rows.
    render: (p) => (p.type === "tree"
      ? <div style={{ width: 640, maxWidth: "100%" }}><CellTreeDemo size={p.size as CellSize | undefined} checkbox={Boolean(p.checkbox)} showLines={p.showLines !== false} treeToggle={p.treeToggle as CellTreeToggle | undefined} /></div>
      : <Cell {...(p as object)} />),
    preview: { type: "text", label: "INV-1042" },
    // expanded belongs to each tree row; the tree preview keeps its own open rows.
    hide: ["expanded"],
    // Fills sample data for the picked type so every type previews with real content.
    normalize: (p) => ({ ...CELL_SAMPLES[(p.type as CellType) ?? "text"], ...p, ...(p.type !== "text" && p.label === "INV-1042" ? { label: CELL_SAMPLES[p.type as CellType]?.label } : {}) }),
    hint: "Pick a type, size and states. Each type fills in sample data.",
    card: <div style={{ display: "grid" }}><Cell type="avatar" size="sm" name="Maya Chen" label="maya@acme.com" src="/faces/maya-chen.jpg" /><Cell type="badge" size="sm" label="Paid" intent="success" /></div>,
  },
  ChatComposer: {
    // The stage wires the box up, so sending, the attachments and the switches all work.
    render: ({ wired, ...p }) => {
      const props = { ...(p as unknown as ChatComposerProps), attachments: (p.attachments === "{files}" ? CHAT_FILES : p.attachments) as ChatComposerProps["attachments"] };
      return wired ? <ChatComposerDemo {...props} /> : <div style={{ width: "100%", maxWidth: 460 }}><ChatComposer {...props} /></div>;
    },
    preview: { scopeLabel: "Accounts page", defaultScoped: true },
    hide: ["value", "defaultValue", "scoped", "attachments", "addMenu", "onSend", "onChange", "onAdd", "onAttachmentRemove", "onScopedChange", "onSelectingChange", "onDictatingChange", "onModeChange", "label", "hints"],
    toggles: { wired: { label: "Working box", default: true } },
    hint: "Type and press Enter to send. Add a file, take a chip off, or turn on field selection and dictation: each one goes red and says how to stop. Deep Thought stays lit while it is on.",
    block: true,
    card: <div style={{ width: 300 }}><ChatComposer placeholder="Ask questions" /></div>,
  },
  ChatHeader: {
    render: (p) => <ChatHeaderDemo {...(p as unknown as ChatHeaderProps)} />,
    preview: { chatsCount: 7, playbooksCount: 9 },
    hide: ["menu", "onNewChat", "onExpandedChange", "onClose", "onPlanModeChange", "onMenuSelect", "label", "chatsCount", "playbooksCount"],
    hint: "Open the options menu for Chats 7, Playbooks 9, Plan Mode and Settings. Switch Plan Mode and it stays ticked, with a badge beside the name; the full-screen button turns into the way back.",
    block: true,
    card: <div style={{ width: 300, border: "var(--border-width-thin) solid var(--border-neutral-subtle)", borderRadius: "var(--radius-medium)", overflow: "hidden" }}><ChatHeader chatsCount={7} playbooksCount={9} onNewChat={() => {}} onClose={() => {}} /></div>,
  },
  ChatList: {
    // Sample chats and playbooks swap in for their {names}; the stage wires the rows and their menus up.
    render: ({ holds, ...p }) => {
      const props = holds === "playbooks"
        ? { title: "Playbooks", items: PLAYBOOK_ITEMS }
        : { title: "Chats", groups: CHAT_GROUPS };
      return <ChatListDemo {...(p as unknown as ChatListProps)} {...props} />;
    },
    preview: { title: "Chats" },
    hide: ["title", "items", "groups", "selected", "query", "more", "createLabel", "closeLabel", "onSelect", "onQueryChange", "onCreate", "onClose", "onItemMenuSelect"],
    extras: { holds: { values: ["chats", "playbooks"], default: "chats" } },
    hint: "Switch between saved chats and playbooks. Open a row, fold a group away, search to narrow the rows, or use a row's menu.",
    block: true,
    card: <div style={{ width: 300, height: 180, overflow: "hidden", border: "var(--border-width-thin) solid var(--border-neutral-subtle)", borderRadius: "var(--radius-medium)" }}><ChatList title="Chats" groups={CHAT_GROUPS} searchable={false} selected="unpaid" /></div>,
  },
  ChatMessage: {
    // The stage runs a short conversation, so the vote, the menu and the suggestions all work.
    render: ({ conversation, apply: askApply, ...p }) => {
      const author = (p.author as "user" | "assistant") ?? "assistant";
      // apply="{insertFormula}" stands in for the screen that would write the answer into the field it is attached to.
      const apply = askApply ? { label: "Insert into formula", onApply: () => {} } : undefined;
      if (conversation) return <ChatMessageDemo {...(p as unknown as ChatMessageProps)} apply={apply} />;
      // One turn on its own: the person asks in a bubble, the assistant answers with its buttons.
      const sample = author === "user"
        ? { text: "How many accounts are inactive?", person: { name: "Ana Petrovic" }, menu: CHAT_TURN_MENU }
        : { text: "42 accounts have had no activity for 90 days or more.", suggestions: [{ id: "new", label: "Create a new account" }] };
      return <div style={{ width: "100%", maxWidth: 460 }}><ChatMessage {...sample} {...(p as unknown as ChatMessageProps)} apply={apply} author={author} /></div>;
    },
    preview: { author: "assistant" },
    hide: ["children", "sections", "actions", "pressed", "suggestions", "menu", "person", "label", "onAction", "onSuggestion", "onMenuSelect"],
    toggles: { conversation: { label: "Whole conversation", default: false } },
    hint: "Switch the author for a person’s turn or the assistant’s. Turn on the whole conversation for a question and an answer with its workings, buttons and suggestions, where the vote and the menu work.",
    block: true,
    card: <div style={{ width: 300 }}><ChatMessage author="assistant" text="Summary of results" actions={[]} /></div>,
  },
  ChatWindow: {
    // The pattern, driven the way a screen would drive it: the panel, the notice and the turns live outside it.
    render: ({ started, page, ...p }) => <ChatWindowDemo {...(p as Record<string, unknown>)} started={Boolean(started)} page={String(page ?? "accounts")} />,
    preview: { size: "panel" },
    hide: ["composer", "children", "empty", "starters", "onStarter", "art", "artAnimated", "autoFocus", "panel", "panelOpen", "title", "notice", "onNoticeDismiss", "onNewChat", "expanded", "onExpandedChange", "onClose", "chatsCount", "playbooksCount", "planMode", "onPlanModeChange", "menu", "onMenuSelect"],
    toggles: { started: { label: "Conversation started", default: false } },
    extras: { page: { values: ["accounts", "product", "invoice", "none"], default: "accounts" } },
    hint: "Switch between the docked column and full screen. Change the page the assistant was opened from: the scope row takes its name, and goes when there is nothing to scope to. Pick a suggestion or type to start; open Chats or Playbooks from the options menu, and watch where the panel lands in each size.",
    block: true,
    wide: true,
    page: <ChatWindowDemo started size="panel" />,
    card: (
      <div style={{ width: 340, display: "flex", flexDirection: "column", gap: "var(--space-small)" }}>
        <ChatHeader title="Assistant" chatsCount={7} onNewChat={() => {}} onClose={() => {}} />
        <ChatMessage author="assistant" text="312 invoices are overdue, worth $1.2M in total." />
      </div>
    ),
  },
  Checkbox: {
    // The Checked switch sets the start value; the checkbox itself stays clickable. Keyed so switches re-apply.
    render: ({ checked, ...p }) => <Checkbox key={JSON.stringify(p) + String(checked)} {...(p as { label: string })} defaultChecked={Boolean(checked ?? p.defaultChecked)} />,
    preview: { label: "Send me product updates" },
    hide: ["defaultChecked"],
    hint: "Toggle size, checked, indeterminate, error, disabled and hidden label. The checkbox itself is clickable too.",
    card: <div style={{ display: "grid", gap: 8 }}><Checkbox label="Send me product updates" defaultChecked /><Checkbox label="Accept terms" /></div>,
  },
  GlobalSearch: {
    // Keyed so a changed default query starts fresh. 480px wide, close to the Figma global search.
    render: (p) => (
      <div style={{ width: 480, maxWidth: "100%" }}>
        <GlobalSearch key={JSON.stringify(p)} {...(p as unknown as GlobalSearchProps)} groups={(p.groups as GlobalSearchGroup[] | undefined) ?? []} />
      </div>
    ),
    preview: { groups: COMMAND_GROUPS },
    hint: "Type to filter. Arrow keys move the highlight and Enter picks. Escape clears. Toggle the key hints.",
    card: (
      <div style={{ width: "85%" }}>
        {/* Two results and no hints: the search and the start of the list. */}
        <GlobalSearch groups={[{ items: [{ id: "invoices", label: "Invoices", icon: "receipt_long" }, { id: "customers", label: "Customers", icon: "group" }] }]} hints={false} />
      </div>
    ),
  },
  Conveyor: {
    // The run inside is a Scoreboard with its own scrolling off, or a row of filter chips.
    render: ({ content, ...p }) => {
      const down = p.orientation === "vertical";
      const run = content === "chips"
        ? <div style={{ display: "flex", flexDirection: down ? "column" : "row", alignItems: down ? "flex-start" : "center", gap: "var(--space-xsmall)", padding: "var(--space-xxsmall)" }}>
            {CHIPS.map((t) => <span key={t} style={{ flex: "none" }}><Badge intent="neutral">{t}</Badge></span>)}
          </div>
        : <Scoreboard items={NINE_KPIS} scroll={false} label="Key metrics" />;
      const inside = <Conveyor {...(p as unknown as ConveyorProps)}>{run}</Conveyor>;
      return down ? <div style={{ height: 220, maxWidth: 280 }}>{inside}</div> : inside;
    },
    preview: { label: "Key metrics" },
    hide: ["children", "step"],
    extras: { content: { values: ["scorecards", "chips"], default: "scorecards" } },
    hint: "Switch what is inside and the direction. The arrows show only when there is something to scroll, and turn off at the ends.",
    block: true,
    wide: true,
    card: <div style={{ width: 300 }}><Conveyor label="Key metrics"><Scoreboard items={NINE_KPIS.slice(0, 4)} scroll={false} /></Conveyor></div>,
  },
  Count: {
    render: (p) => <Count {...(p as object)} count={Number(p.count ?? 3)} />,
    preview: { count: 3, label: "unread messages" },
    extras: { value: { values: ["3", "42", "150"], default: "3" } },
    normalize: ({ value, ...p }) => ({ ...p, count: Number(value ?? p.count) }),
    hint: "Switch size, intent and value. 150 shows as 99+ with the default max.",
    card: <div style={{ display: "flex", gap: 8, alignItems: "center" }}><Count count={3} /><Count intent="danger" count={12} /><Count intent="neutral" count={150} /></div>,
  },
  Dashboard: {
    // The pattern in the frame, driven the way a screen would drive it: the dashboard, the open groups and
    // the filters live in the screen.
    render: ({ state, shell, stage, boot, loadingShape, ...p }) => (
      <BootPlayer speed={(boot as BootSpeed) ?? "off"}>
        {(booting) => (
          <DashboardDemo
            {...(p as Record<string, unknown>)}
            state={booting ? "loading" : ((state as "ready" | "loading" | "empty") ?? "ready")}
            loadingShape={loadingShape === "rows" ? "rows" : "content"}
            shell={shell !== false}
            stage={String(stage ?? "desktop")}
          />
        )}
      </BootPlayer>
    ),
    preview: { state: "ready" },
    hide: ["children", "toolbar", "name", "empty", "loadingRows", "label"],
    labels: { loadingShape: "Skeleton shape" },
    toggles: { stickyToolbar: { label: "Bar stays put", default: true }, shell: { label: "In the app frame", default: true } },
    extras: { stage: { values: ["desktop", "laptop", "tablet", "phone"], default: "desktop" }, boot: { values: ["off", "fast", "typical", "slow"], default: "off" }, bootNav: { values: ["brand", "neutral"], default: "brand" } },
    hint: "Boot plays the page load over time and reads out the skeleton's timing rule as it runs. Stage narrows the box the frame lives in, so watch the numbers and the bar on a phone. Fold a group of numbers away, pick another saved dashboard from the bar, and scroll: the page header shrinks to one compact line and the bar stays under it. Switch the state to see the loading and empty dashboards. Skeleton shape says what a loading dashboard draws: content follows this dashboard's own groups — each section's header, its scoreboard cards, the frame of every chart and the rows of every table — so the numbers land where their bars stood; rows is the fallback Home shape, its search band over a message card and a dashboard card. Turn the frame off to see the dashboard on its own.",
    block: true,
    wide: true,
    page: <DashboardDemo state="ready" shell />,
    card: (
      <div style={{ width: 340, display: "flex", flexDirection: "column", gap: "var(--space-small)" }}>
        <Scoreboard items={TREND_KPIS.slice(0, 3)} label="Dashboard numbers" />
        <BarChart label="Aging" categories={["Current", "1-30", "31-60", "61-90"]} series={[{ name: "Balance", values: [230, 60, 22, 8], intent: "orange" }]} height={96} />
      </div>
    ),
  },
  DataGrid: {
    // Sample columns and rows swap in for their {names}. Keyed so switching controls starts fresh. state is
    // playground-only: loading stands in for the page a grid boots inside, which says so on FormLayoutContext.
    render: ({ state, ...p }) => {
      const grid = <DataGrid key={JSON.stringify(p)} {...gridProps(p)} />;
      return state === "loading" ? <FormLayoutContext.Provider value={{ loading: true }}>{grid}</FormLayoutContext.Provider> : grid;
    },
    preview: { label: "Conditions", columns: "{conditionColumns}", defaultRows: "{conditions}", canAddRows: true, canRemoveRows: true },
    snippet: { onRowsChange: "{setRules}" },
    extras: { state: { values: ["ready", "loading"], default: "ready" } },
    hint: "Click a cell to edit it: Field opens the formula editor, Condition is a select, Value is text. Enter saves, Escape cancels. Add and remove rows. State loading draws the grid as it boots inside a loading page: its own columns and header line, a row of bars per row at its own row heights, and Add row as a block.",
    block: true,
    wide: true,
    card: <div style={{ width: 400 }}><DataGrid label="Conditions" columns={CONDITION_COLUMNS} defaultRows={CONDITIONS.slice(0, 2)} canInsertRows insertLabel="Add condition" canRemoveRows /></div>,
  },
  DatePicker: {
    // Keyed so a changed default value applies again. The wrapper gives the full-width field a form-like width.
    render: (p) => (
      <div style={{ width: fieldBox(p, 320, 440), maxWidth: "100%" }}>
        <DatePicker key={JSON.stringify(p)} {...(p as unknown as DatePickerProps)} />
      </div>
    ),
    preview: { label: "Invoice date" },
    extras: { message: { values: ["none", "hint", "error"], default: "none" } },
    normalize: ({ message, ...p }) =>
      message === "error" ? { ...p, error: "Pick a date to continue." } : message === "hint" ? { ...p, hint: "Shown on the invoice." } : p,
    hint: "Click the field to open the calendar. Switch type to dual for two dates. Picks save on Apply.",
    column: true,
    card: <div style={{ width: "80%" }}><DatePicker size="sm" label="Invoice date" defaultValue="2027-01-08" /></div>,
  },
  Drawer: {
    // A kit Button opens the real Drawer. content is playground-only: it picks the sample body.
    render: (p) => <DrawerDemo {...(p as { title: string })} content={p.content as DrawerDemoContent | undefined} />,
    preview: { title: "Invoice INV-1042" },
    hide: ["open"],
    snippet: { open: "{open}", onClose: "{close}" },
    extras: { content: { values: ["details", "form", "blocks"], default: "details" } },
    hint: "Click the button to open it. Switch size and content; blocks shows layouts measuring the drawer. Escape, the close button, or a click behind it closes.",
    // Four long size chips need more room than the default panel.
    panelWidth: 300,
    card: <Button>Open drawer</Button>,
  },
  Dropdown: {
    // Keyed by props so a control change starts closed. The demo keeps picks in state; the menu is the real kit piece.
    render: (p) => <DropdownMenuDemo key={JSON.stringify(p)} {...(p as unknown as DropdownProps)} items={(p.items as DropdownEntry[] | undefined) ?? []} />,
    preview: { label: "Actions", items: MENU_ITEMS },
    hide: ["open"],
    // The filter trigger gets filter options and a count so it previews like a real filter.
    normalize: (p) => (p.trigger === "filter" && p.items === MENU_ITEMS ? { ...p, label: "Status", count: 2, items: FILTER_ITEMS } : p),
    hint: "Click the trigger to open the menu. Switch trigger, emphasis, intent, size and alignment.",
    card: (
      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
        <Dropdown label="Actions" items={MENU_ITEMS} />
        <Dropdown label="Status" trigger="filter" count={2} items={FILTER_ITEMS} />
        <Dropdown label="Row actions" iconOnly emphasis="minimal" items={MENU_ITEMS} />
      </div>
    ),
  },
  HeaderCell: {
    // The Checked switch sets the start value; the checkbox stays clickable. Keyed so switches re-apply.
    render: ({ checked, ...p }) => <HeaderCell key={JSON.stringify(p) + String(checked)} {...(p as object)} defaultChecked={Boolean(checked ?? p.defaultChecked)} />,
    preview: { label: "Customer", sortable: true, sort: "asc" },
    hide: ["defaultChecked"],
    hint: "Switch size, alignment and sort. Toggle checkbox for select-all.",
    card: (
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", width: "85%" }}>
        <HeaderCell size="sm" label="Customer" sortable sort="asc" />
        <HeaderCell size="sm" label="Status" />
        <Cell size="sm" type="link" label="Acme Inc." href="#" />
        <Cell size="sm" type="badge" label="Paid" intent="success" />
      </div>
    ),
  },
  EmptyState: {
    // Sample actions and media swap in for their {names}. The switches drop parts, like Figma boolean properties.
    // Its icon well is the stage gray, so it sits on a white page panel.
    render: (p) => (
      <div style={{ width: 480, maxWidth: "100%", padding: "var(--space-medium)", background: "var(--surface-flat)", borderRadius: "var(--radius-medium)" }}>
        <EmptyState {...emptyProps(p)} />
      </div>
    ),
    preview: { icon: "receipt_long", title: "No invoices yet", description: "Create an invoice or import them from a file.", actions: "{createActions}" },
    toggles: {
      showIcon: { label: "Icon", default: true },
      showDescription: { label: "Description", default: true },
      showActions: { label: "Actions", default: true },
    },
    normalize: ({ showIcon, showDescription, showActions, icon, description, actions, ...p }) => ({
      ...p, ...(showIcon ? { icon } : {}), ...(showDescription ? { description } : {}), ...(showActions ? { actions } : {}),
    }),
    hint: "Turn the icon, description and actions on and off; outlined adds the border.",
    card: <EmptyState icon="receipt_long" title="No invoices yet" />,
  },
  Form: {
    // FormDemo fills the real Form with sample kit fields. content and message are playground-only. Keyed so defaults re-apply.
    // Start labels and two or three columns need more room; narrow stages drop to one column on their own.
    render: ({ content, ...p }) => (
      <div style={{ width: (p.columns === 3 ? 960 : p.columns === 2 ? 640 : 480) + (p.labelPosition === "start" ? { sm: 80, md: 160, lg: 240 }[(p.labelWidth as FormLabelWidth | undefined) ?? "md"] : 0), maxWidth: "100%" }}>
        <FormDemo key={JSON.stringify(p) + String(content)} {...(p as FormProps)} content={content as FormDemoContent | undefined} grid={content === "rates" ? formRateBands : undefined} />
      </div>
    ),
    preview: { title: "Company details", description: "Shown on every invoice you send." },
    snippet: { onSubmit: "{save}", actions: "{actions}", children: '<Input label="Company" name="company" required />' },
    extras: { content: { values: ["fields", "sections", "details", "rates"], default: "fields" }, message: { values: ["none", "error"], default: "none" } },
    normalize: ({ message, ...p }) => (message === "error" ? { ...p, error: "We couldn't save your changes. Try again." } : p),
    hint: "Switch variant, content and message. The fields are live; Save submits.",
    column: true,
    card: (
      <div style={{ width: "80%" }}>
        <Form actions={<Button size="sm" emphasis="strong" intent="brand" type="submit">Save</Button>}>
          <Input size="sm" label="Company" defaultValue="Acme Inc." />
        </Form>
      </div>
    ),
  },
  FormPage: {
    // The pattern in the frame, driven the way a screen would drive it: the values, the folds and what has
    // been saved live in the screen.
    render: ({ shell, notice, stage, labels, columns, boot, loading, loadingShape, preview, previewStart, previewOpen, ...p }) => {
      // The Preview tab says how the screen starts it (Preview starts); a contract example says previewOpen, and a
      // closed one is the contract's blank create form, opened on the first field filled in.
      const start = previewStart ?? (previewOpen === true ? "open" : "first input");
      return (
      <BootPlayer speed={(boot as BootSpeed) ?? "off"}>
        {(booting) => (
          <FormPageDemo
            // Each Preview starts is a fresh visit to the screen: its values and whether the preview is open start over.
            key={String(start)}
            {...(p as Record<string, unknown>)}
            previewStart={start as FormPagePreviewStart}
            // The toggle, or the contract example's "{preview}", turns on the rate ramp method with its preview.
            withPreview={Boolean(preview)}
            loading={booting || loading === true}
            loadingShape={loadingShape === "rows" ? "rows" : "content"}
            shell={shell !== false} notice={notice !== false} stage={String(stage ?? "desktop")}
            labels={labels === "top" ? "top" : "start"}
            // With a preview the page picks its own default (one column) unless the control set one.
            columns={columns === 3 ? 3 : columns === 1 ? 1 : columns === 2 ? 2 : preview ? undefined : 2}
          />
        )}
      </BootPlayer>
      );
    },
    preview: {},
    // previewOpen only means something with a preview on.
    // The screen holds whether the preview is open, so the panel asks how the screen starts it (Preview starts)
    // rather than setting previewOpen; that only means something with a preview on.
    hide: (p) => ["children", "header", "notice", "onStickyChange", "label", "loadingRows", "previewLabel", "onPreviewOpenChange", "previewOpen", ...(p.preview ? [] : ["previewStart"])],
    // The preview toggle is a real ReactNode prop: on, the code reads preview={preview} rather than a bare flag, and
    // the screen holds whether it is open.
    normalize: (p) => (p.preview === true ? { ...p, preview: "{preview}", onPreviewOpenChange: "{setPreviewOpen}" } : p),
    labels: { loadingShape: "Skeleton shape", previewStart: "Preview starts" },
    toggles: {
      preview: { label: "Preview beside the fields", default: false },
      sticky: { label: "Top stays put", default: true },
      stickyNotice: { label: "Notice stays put", default: true },
      notice: { label: "Something to read first", default: true },
      shell: { label: "In the app frame", default: true },
    },
    extras: {
      labels: { values: ["start", "top"], default: "start" },
      stage: { values: ["desktop", "laptop", "tablet", "phone", "1920", "2560", "3008"], default: "desktop" },
      boot: { values: ["off", "fast", "typical", "slow"], default: "off" }, bootNav: { values: ["brand", "neutral"], default: "brand" },
      previewStart: { values: ["first input", "open", "closed", "remembered"], default: "first input" },
    },
    hint: "Boot plays the form's load over time and reads out the skeleton's timing rule as it runs. Fill in the new account: the name is the only field that has to be filled in, and Create in the bar saves every group at once. Fold a group away, open one of the three that start closed, and scroll: the name and the notice stay at the top while the fields pass under them. Labels switches the whole form between a label column at the start of each field and a label over it. Columns lays the fields out in one, two or three; below 1280px of viewport they are always one, and above it each column stops at 554px, so on a big screen the space past the last one stays empty, and the contacts table under the form keeps the full width. Three gives way to two when the page is too narrow for them. Stage 1920, 2560 and 3008 draws the frame at that screen's real width, scaled down to fit. Stage narrows the box the frame lives in, so watch the two columns become one on a phone. Skeleton shape says what a loading form draws: content follows this form's own groups, headers and fields, so each bar stands where its field will stand; rows is the fallback grid for a page that has nothing to follow yet. Turn Loading on, or play Boot, and switch Labels and Columns while it loads: the bars move with them. Preview beside the fields swaps in a rate ramp method: type an increase, a starting price or a number of periods and the Summary on the right (the increase, the dates and an example price at a glance, and the price in each period) follows at once, and stays in view while the fields scroll. On its own the page puts the fields in one column beside a preview; this panel's Columns starts at two, so pick 1 to see that default, and watch two give way to one when the page is too narrow for both. Narrow the Stage to a tablet or a phone and the preview moves under the fields. Hide summary, at the panel's top end, slides it out to the right and the fields take the room back; Show summary on the slim rail (or, on a narrow page, under the fields) brings it back; the demo names its preview Summary with previewLabel, so the Buttons and their Tooltips say summary. Preview starts is how the screen holds it, after the contract's rule (is there anything to show yet?): first input is a blank create form, so the fields start empty with the whole width and the summary slides in the first time one is filled in, then stays where the person puts it; open is a create form whose fields start filled, or an edit page, so the summary is there from the start; closed starts it away; and remembered keeps the person's last choice for the next visit, so closing it turns it off until it is brought back from the rail.",
    block: true,
    wide: true,
    page: <FormPageDemo shell />,
    card: (
      <div style={{ width: 340, display: "flex", flexDirection: "column", gap: "var(--space-small)" }}>
        <PageHeader title="Create account" breadcrumbs={[{ label: "Home", href: "#" }, { label: "Accounts", href: "#" }]} actions={<><Button size="sm">Cancel</Button><Button size="sm" emphasis="strong" intent="brand">Create</Button></>} />
        <Input size="sm" label="Account name" labelPosition="start" placeholder="Enter a value" required />
        <Select size="sm" label="Status" labelPosition="start" options={[{ value: "active", label: "Active" }, { value: "pending", label: "Pending" }]} defaultValue="active" />
      </div>
    ),
  },
  AccountFlow: {
    // The flow in the frame, walked the way a screen would walk it: which page is showing and what was saved
    // live in the screen.
    // Boot plays the page that is showing as it arrives: the flow hands loading to that page, so it draws its own
    // skeleton under the frame's line.
    render: ({ stage, start, boot, loading }) => (
      <BootPlayer speed={(boot as BootSpeed) ?? "off"}>
        {(booting) => (
          <AccountFlowDemo
            stage={String(stage ?? "desktop")}
            start={start === "account" || start === "newAccount" || start === "newProduct" ? start : "list"}
            loading={booting || loading === true}
          />
        )}
      </BootPlayer>
    ),
    preview: {},
    hide: ["view", "list", "account", "newAccount", "newProduct", "provisionProduct", "bulkProducts", "loadingLabel", "bootTiming"],
    extras: {
      start: { values: ["list", "account", "newAccount", "newProduct"], default: "list" },
      stage: { values: ["desktop", "laptop", "tablet", "phone"], default: "desktop" },
      boot: { values: ["off", "fast", "typical", "slow"], default: "off" }, bootNav: { values: ["brand", "neutral"], default: "brand" },
    },
    hint: "Boot plays the page load over time and reads out the skeleton's timing rule as it runs — the line alone for 200ms, the skeleton held at least 400ms, then the content fading in over 150ms; fast lands inside the first 200ms, so no skeleton is ever drawn. Pick a Start page and play Boot, or turn Loading on: the flow hands loading to the page that is showing, so the list draws its own toolbar, columns and rows, the account its tabs, numbers and sections, and the forms their own groups and fields. Walk the accounts flow: open an account from its blue Account ID, switch to Account Products and add one with New account product, or press New for a new account and Submit it. Cancel and the trail go back. Start jumps straight to a page; Stage narrows the box the frame lives in.",
    block: true,
    wide: true,
    page: <AccountFlowDemo />,
    card: (
      <div style={{ width: 340, display: "flex", flexDirection: "column", gap: "var(--space-small)" }}>
        <PageHeader title="Account" actions={<><Button size="sm">Export</Button><Button size="sm" emphasis="strong" intent="brand">New</Button></>} />
        <Table
          size="sm" columns={[{ key: "accountId", header: "Account ID" }, { key: "name", header: "Account name" }]}
          rows={[
            { id: "72082", accountId: <Cell type="link" size="sm" label="72082" onClick={() => {}} />, name: "Anton Test BI Aug05" },
            { id: "72081", accountId: <Cell type="link" size="sm" label="72081" onClick={() => {}} />, name: "Anton Test Rob Sub 8" },
          ]}
        />
      </div>
    ),
  },
  GuidedProcess: {
    // Part picks the piece. The panel stage walks the process with Start, Back and Next; Variants show each part
    // alone at the size it has in a page.
    render: ({ walk, ...p }) => {
      const steps = (p.steps as GuidedProcessStep[] | undefined) ?? GUIDED_STEPS;
      if (p.part === "footer") {
        return (
          <div style={{ width: "100%" }}>
            <GuidedProcess part="footer" updated={String(p.updated ?? "Last updated on September 13, 12:43 PM")} actions={(p.actions as GuidedProcessAction[] | undefined) ?? GUIDED_ACTIONS} onAction={() => {}} />
          </div>
        );
      }
      if (p.part === "steps") {
        return (
          <div style={{ display: "grid", width: 458, maxWidth: "100%", minHeight: 560 }}>
            <GuidedProcess part="steps" steps={steps} current={Number(p.current ?? 2)} side={p.side === "start" ? "start" : "end"} />
          </div>
        );
      }
      if (p.part === "header") {
        return (
          <div style={{ width: "100%" }}>
            <GuidedProcess part="header" title={String(p.title ?? "Import usage")} stepTitle={String(p.stepTitle ?? "Map the columns")} current={Number(p.current ?? 2)} total={steps.length} />
          </div>
        );
      }
      const props = { ...(p as unknown as GuidedProcessPanelProps), part: "panel" as const, steps };
      if (walk) return <GuidedProcessDemo {...props} />;
      // Contract examples carry no handlers, so give a not-started panel its Start and Cancel.
      const intro = props.started === false ? { onStart: () => {}, onCancel: () => {} } : {};
      return (
        // A grid with a minimum height, so a tall panel grows the box instead of spilling out of it.
        <div style={{ display: "grid", width: 458, maxWidth: "100%", minHeight: props.placement === "band" ? undefined : 560 }}>
          <GuidedProcess {...props} {...intro} />
        </div>
      );
    },
    toggles: { walk: { label: "Start, Back and Next", default: true } },
    preview: { part: "panel", title: "Import usage", subtitle: "Bring a month of metered usage in from a file.", steps: GUIDED_STEPS, current: 1, started: false, placement: "side", shade: 1 },
    hide: ["steps", "onStart", "onCancel", "actions", "onAction", "onClose", "onStepsOpen"],
    block: true,
    hint: "Part picks the piece: the panel for one step, the steps beside the page, the header over a step, or the footer under it. On the panel, press Start, then Next and Back; shade darkens columns further along, and placement band is the shorter panel that stacks on a narrow page. Side on the steps flips the notch for a panel on the start edge.",
    card: (
      <div style={{ width: 220 }}>
        <GuidedProcess placement="band" title="Import usage" steps={[{ title: "Choose the file", status: "success" }, { title: "Map the columns" }]} current={1} />
      </div>
    ),
  },
  GuidedProcessPage: {
    // The pattern in the frame, driven the way a screen would drive it.
    render: ({ shell, stage, side }) => (
      <GuidedProcessPageDemo shell={shell !== false} stage={String(stage ?? "desktop")} side={side === "start" ? "start" : "end"} />
    ),
    preview: { side: "end" },
    hide: ["view", "intro", "header", "children", "footer", "steps", "stepsOpen", "onStepsClose", "label"],
    toggles: { shell: { label: "In the app frame", default: true } },
    extras: { stage: { values: ["desktop", "laptop", "tablet", "phone"], default: "desktop" } },
    hint: "Press Start in the first column, then walk the import: Continue moves on, Skip moves on and marks the step to look at again, Save writes the time in the footer, and Submit on the last step sends the batch. Cancel goes back to the columns. Side puts the steps panel at the end or the start of the page. Stage narrows the box: under 1024 the columns stack, the steps become a drawer opened by the 4 | 6 counter, the quieter footer actions fold into the More menu, and on a phone they are icon buttons.",
    block: true,
    wide: true,
    page: <GuidedProcessPageDemo shell />,
    card: (
      <div style={{ width: 340, height: 180, display: "grid", gridTemplateColumns: "minmax(0, 1fr) 130px", border: "var(--border-width-thin) solid var(--border-neutral-subtle)", borderRadius: "var(--radius-medium)", overflow: "hidden", background: "var(--surface-flat)" }}>
        <div style={{ display: "grid", gridTemplateRows: "minmax(0, 1fr) auto", minWidth: 0 }}>
          <div style={{ display: "grid", alignContent: "start", gap: "var(--space-xsmall)", padding: "var(--space-small)" }}>
            <span style={{ font: "var(--font-weight-regular) var(--font-size-regular) / var(--line-height-tight) var(--font-sans)", color: "var(--text-neutral-strong)" }}>Map the columns</span>
            <Input size="sm" label="Account column" placeholder="Column A" />
          </div>
          <div style={{ display: "flex", justifyContent: "flex-end", padding: "var(--space-xsmall)", background: "var(--surface-sunken)", borderTop: "var(--border-width-thin) solid var(--border-neutral-faint)" }}>
            <Button size="sm">Continue</Button>
          </div>
        </div>
        <div style={{ display: "grid", minHeight: 0, overflow: "hidden" }}>
          <GuidedProcess part="steps" steps={[{ title: "File", status: "success" }, { title: "Columns" }, { title: "Import" }]} current={2} />
        </div>
      </div>
    ),
  },
  AnchorNav: {
    // The stage shows the nav beside a short scrolling page, so the caret follows as it moves.
    render: ({ items, ...p }) =>
      items && items !== "{sections}"
        ? <AnchorNav {...(p as unknown as AnchorNavProps)} items={(ANCHOR_SAMPLES["{sections}"] as AnchorNavProps["items"])} />
        : <AnchorNavDemo {...(p as unknown as AnchorNavProps)} />,
    preview: { variant: "rail" },
    hide: ["items", "active", "defaultActive", "offset"],
    hint: "Switch the variant. Scroll the page beside it, or click a row: the caret and the strong line follow the section the page is at.",
    block: true,
    card: <div style={{ width: 220 }}><AnchorNav items={PAGE_SECTION_ITEMS.slice(0, 3)} defaultActive="demo-billing" spy={false} /></div>,
  },
  AppShell: {
    // The pattern, driven the way a screen would drive it: which section, which page and whether the
    // assistant is open all live in the screen.
    render: ({ assistant, stage, boot, loading, ...p }) => (
      <BootPlayer speed={(boot as BootSpeed) ?? "off"}>
        {(booting) => (
          <AppShellDemo
            {...(p as Record<string, unknown>)}
            loading={booting || loading === true}
            assistant={Boolean(assistant)} stage={String(stage ?? "desktop")}
          />
        )}
      </BootPlayer>
    ),
    preview: { width: "full" },
    hide: ["children", "header", "nav", "pageHeader", "onPageHeaderStick", "assistant", "assistantOpen", "bootTiming", "loadingLabel"],
    toggles: {
      assistant: { label: "Assistant open", default: false },
      // The rail starts open, as the Cobalt screens draw it; the switch and the header's menu button fold it.
      navOpen: { label: "Nav open", default: true },
      stickyPageHeader: { label: "Page header stays put", default: true },
    },
    extras: { stage: { values: ["desktop", "laptop", "tablet", "phone"], default: "desktop" }, boot: { values: ["off", "fast", "typical", "slow"], default: "off" }, bootNav: { values: ["brand", "neutral"], default: "brand" } },
    hint: "Boot plays the frame's load over time and reads out the skeleton's timing rule as it runs: the line alone for 200ms, the skeleton held at least 400ms, then the content fading in over 150ms; fast lands inside the first 200ms, so no skeleton is drawn. The rail starts open at 170px; Nav open and the header's menu button fold it to the 56px rail. Walk the side nav, and press BP AI in the header to bring the assistant in beside the page. Scroll the page: the page header stays at the top and shrinks to one compact line whose trail ends in the page name. Stage narrows the box the frame lives in, so watch the rail go on a phone. Width caps the page to a reading column; it does not resize the frame.",
    block: true,
    wide: true,
    page: <AppShellDemo assistant stage="desktop" width="full" />,
    card: (
      <div style={{ width: 340, display: "flex", flexDirection: "column", gap: "var(--space-small)" }}>
        <AppHeader search={false} />
        <PageHeader title="Accounts" breadcrumbs={[{ label: "Home", href: "#" }]} actions={<Button size="sm" emphasis="strong" intent="brand">New account</Button>} />
      </div>
    ),
  },
  AppHeader: {
    // Full-width bar. AppHeaderDemo wires the account menu (dark mode and density in local state). Keyed so controls re-apply.
    render: (p) => <AppHeaderDemo key={JSON.stringify(p)} {...(p as unknown as AppHeaderProps)} />,
    preview: {
      onNavToggle: "{toggleNav}",
      environment: "UAT-2",
      searchShortcut: "Ctrl+K",
      assistant: { label: "BP AI", onToggle: "{toggleAssistant}" },
      searchScopes: [
        { value: "products", label: "Products" },
        { value: "accounts", label: "Accounts" },
        { value: "invoices", label: "Invoices" },
      ],
      searchGroups: [
        {
          heading: "Recent",
          items: [
            { id: "r1", label: "Acme Inc. — renewal quote", icon: "description" },
            { id: "r2", label: "Premium support plan", icon: "radio_button_unchecked" },
            { id: "r3", label: "Q3 revenue report", icon: "bar_chart" },
            { id: "r4", label: "INV-1042", icon: "description" },
          ],
        },
      ],
      actions: [
        { id: "notifications", label: "Notifications", icon: "notifications", count: 3 },
        { id: "help", label: "Help", icon: "help" },
        { id: "feedback", label: "Feedback", icon: "chat_info" },
      ],
      user: { name: "Maya Chen", src: "/faces/maya-chen.jpg" },
      company: { name: "Acme Inc." },
    },
    snippet: { onSearch: "{openSearch}", onUserSettings: "{openSettings}", onDarkModeChange: "{setDarkMode}", onDensityChange: "{setDensity}", onLogout: "{logOut}" },
    hint: "This stage is narrow, so the header is compact: menu button, logo symbol, search as an icon. Variants show it full width. Click the avatar for the account menu, and BP AI to see it pressed.",
    block: true,
    wide: true,
    card: (
      <div style={{ width: 440 }}>
        <AppHeader environment="UAT-2" searchShortcut="Ctrl+K" actions={[{ id: "help", label: "Help", icon: "help" }]} user={{ name: "Maya Chen", src: "/faces/maya-chen.jpg" }} company={{ name: "Acme Inc." }} />
      </div>
    ),
  },
  Density: {
    // Real kit controls with no size set; the Density around them sets the density tokens.
    render: (p) => <DensityDemo value={p.value as DensityValue | undefined} />,
    preview: {},
    snippet: { children: "<App />" },
    hint: "Switch the value: spacing, control heights, icons and text inside follow the Compact, Default or Comfortable tokens. Controls keep their own size.",
    column: true,
    card: (
      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
        <Density value="compact"><Button>Compact</Button></Density>
        <Density value="default"><Button>Default</Button></Density>
        <Density value="comfortable"><Button>Comfortable</Button></Density>
      </div>
    ),
  },
  FormDisplay: {
    // The wrapper gives the full-width row a form-like width.
    render: (p) => (
      <div style={{ width: 440, maxWidth: "100%" }}>
        <FormDisplay {...(p as unknown as FormDisplayProps)} />
      </div>
    ),
    preview: { label: "Account type", value: "Customer", labelPosition: "start", help: "Set when the account is created." },
    hint: "Switch label position. The line under the row is built in.",
    flush: true,
    card: (
      <div style={{ width: "80%" }}>
        <FormDisplay label="Account type" value="Customer" />
        <FormDisplay label="Terms" value="Net 30" />
      </div>
    ),
  },
  FormulaEditor: {
    // onCalculate="{calculate}" in a contract example turns on the playground's sample Calculate. onAiAssist="{assist}"
    // stands in for the screen that would open the assistant. Keyed so defaults re-apply.
    render: (p) => (
      <div style={{ width: fieldBox(p, 720, 840), maxWidth: "100%" }}>
        <FormulaEditorDemo key={JSON.stringify(p)} {...(p as unknown as FormulaEditorProps)} onCalculate={p.onCalculate ? calculate : undefined} assist={Boolean(p.onAiAssist)} />
      </div>
    ),
    preview: {
      label: "Discount formula",
      defaultValue: "{!Amount} * (1 - {!Account.Discount})",
      hint: "Runs when the invoice is created.",
      fields: [
        { id: "Amount", label: "Amount" },
        { id: "Account.Discount", label: "Account discount" },
        { id: "Invoice.Quantity", label: "Quantity" },
      ],
      onCalculate: "{calculate}",
    },
    hint: "Switch size and label position. Insert a field, operator or function, then Check syntax or Calculate. The editor is live.",
    column: true,
    card: <div style={{ width: 400 }}><FormulaEditor label="Formula" hideLabel defaultValue="{!Amount} * 0.9" /></div>,
  },
  HelpPopover: {
    // trigger is playground-only: a ? icon Button, or a real Input whose help prop opens HelpPopover.
    // The Open switch pins it; off means uncontrolled (hover, focus, click). Keyed so it re-places.
    render: ({ trigger, ...p }) =>
      trigger === "field" ? (
        <div style={{ width: 320, maxWidth: "100%" }}>
          <Input label={(p.title as string) || "Tax ID"} help={p.content as string} placeholder="EU123456789" />
        </div>
      ) : (
        <HelpPopover key={JSON.stringify(p)} {...(p as unknown as Omit<HelpPopoverProps, "children">)} open={p.open ? true : undefined}>
          <Button emphasis="minimal" size="sm" iconOnly iconStart="help_center">{`About ${(p.title as string) || "this"}`}</Button>
        </HelpPopover>
      ),
    preview: { title: "Tax ID", content: "The number on your tax registration, like EU123456789. We print it on every invoice.", open: true },
    snippet: { children: '<Button emphasis="minimal" size="sm" iconOnly iconStart="help_center">About Tax ID</Button>' },
    extras: { trigger: { values: ["icon", "field"], default: "icon" } },
    hint: "Switch position and trigger. Open pins the panel; turn it off, then hover, Tab or click the ? icon.",
    card: (
      // How it is met on a page: the help icon beside a field label, which opens the popover.
      <div style={{ width: "80%" }}><Input size="sm" label="Tax ID" help="The number on your tax registration." placeholder="12-3456789" /></div>
    ),
  },
  Input: {
    // Keyed so a changed default value applies again. The wrapper gives the full-width field a form-like width.
    render: (p) => (
      <div style={{ width: fieldBox(p, 320, 440), maxWidth: "100%" }}>
        <Input key={JSON.stringify(p)} {...(p as unknown as InputProps)} />
      </div>
    ),
    preview: { label: "Email", type: "email", placeholder: "you@example.com" },
    // Types (file included) live in Variants; the code sample still shows the preview's type. multiple is file-only.
    hide: ["type", "multiple"],
    snippet: { type: "email" },
    column: true,
    extras: { message: { values: ["none", "hint", "error"], default: "none" } },
    normalize: ({ message, ...p }) =>
      message === "error" ? { ...p, error: "Enter a full email address, like maya@acme.com." } : message === "hint" ? { ...p, hint: "We never share your email." } : p,
    hint: "Switch size, label position, type and message. Toggle hidden label, required, invalid and disabled. The field is live.",
    card: (
      <div style={{ display: "grid", gap: 8, width: "80%" }}>
        <Input size="sm" label="Email" required placeholder="you@example.com" />
        <Input size="sm" label="Search" hideLabel iconStart="search" placeholder="Search" />
      </div>
    ),
  },
  Select: {
    // Keyed so switching multiple starts with an empty value of the right shape.
    render: (p) => (
      <div style={{ width: fieldBox(p, 320, 440), maxWidth: "100%" }}>
        <Select key={JSON.stringify(p)} {...(p as unknown as SelectProps)} options={(p.options as SelectProps["options"] | undefined) ?? []} />
      </div>
    ),
    preview: {
      label: "Country",
      placeholder: "Select a country",
      // Long enough to show scrolling and search.
      options: ["Australia", "Austria", "Belgium", "Brazil", "Canada", "Croatia", "Denmark", "France", "Germany", "India", "Ireland", "Italy", "Japan", "Serbia", "Spain", "United Kingdom", "United States"]
        .map((n) => ({ value: n.toLowerCase().replace(/ /g, "-"), label: n })),
    },
    // Item check lives in Variants.
    hide: ["itemCheck"],
    extras: { message: { values: ["none", "hint", "error"], default: "none" } },
    normalize: ({ message, ...p }) =>
      message === "error" ? { ...p, error: "Pick a country to continue." } : message === "hint" ? { ...p, hint: "Used for tax on invoices." } : p,
    hint: "Click the field to open the list. Toggle multiple to pick several. Switch size, label position and message.",
    column: true,
    card: <div style={{ width: "80%" }}><Select size="sm" label="Status" defaultValue="paid" options={[{ value: "paid", label: "Paid" }, { value: "draft", label: "Draft" }]} /></div>,
  },
  RecordPage: {
    // The pattern in the frame, driven the way a screen would drive it: the tab and the notice live outside it.
    render: ({ sticky, shell, stage, columns, loading, reloading, tabLoading, loadingShape, boot, view }) => (
      <BootPlayer speed={(boot as BootSpeed) ?? "off"}>
        {(booting) => (
          <RecordPageDemo
            sticky={sticky !== false} shell={shell !== false} stage={String(stage ?? "desktop")}
            columns={columns === 3 ? 3 : columns === 1 ? 1 : 2} loading={booting || loading === true}
            reloading={reloading === true} tabLoading={tabLoading === true} speed={(boot as BootSpeed) ?? "off"}
            loadingShape={loadingShape === "rows" ? "rows" : "content"}
            view={view === "readOnly" ? "readOnly" : "default"}
          />
        )}
      </BootPlayer>
    ),
    preview: { sticky: true },
    hide: ["children", "header", "tabs", "notice", "toolbar", "summary", "onStickyChange", "labelPosition", "label", "loadingRows"],
    labels: { loadingShape: "Skeleton shape", view: "Record" },
    toggles: { sticky: { label: "Top stays put", default: true }, shell: { label: "In the app frame", default: true } },
    extras: { view: { values: ["default", "readOnly"], default: "default" }, stage: { values: ["desktop", "laptop", "tablet", "phone", "1920", "2560", "3008"], default: "desktop" }, boot: { values: ["off", "fast", "typical", "slow"], default: "off" }, bootNav: { values: ["brand", "neutral"], default: "brand" } },
    hint: "Boot plays the record's load over time and reads out the skeleton's timing rule as it runs. Columns lays the details out in one, two or three; below 1280px of viewport they are always one, and above it each column stops at 554px, so on a big screen the space past the last one stays empty, and the related invoices under the details keep the full width. Stage 1920, 2560 and 3008 draws the frame at that screen's real width, scaled down to fit. Stage narrows the box the frame lives in, so watch the record on a phone. Walk the record's tabs, fold a section of details away, dismiss the notice, and scroll: the name stays at the top and shrinks to one compact line whose trail ends in the record, while the tabs scroll away under it and the bar holds still beneath the name. Skeleton shape says what a loading record draws: content follows this record's own sections and rows, with one tab bar per tab it has and the underline under the one that is showing; rows is the fallback grid for a record whose details have not arrived. Record switches between the record with its numbers and its actions beside the name, and readOnly, the read-only record whose actions sit in the bar and which carries no Scoreboard, because not every record has numbers to show; the form you edit it in is FormPage. Switch tabs to see how a tab loads: a tab you have opened before reloads, its content held at the disabled opacity token (48%) and fading back when the data lands, while the name, the tabs and the bar stay at full strength; a tab opened the first time shows the skeleton until its content arrives. Boot sets how long the data takes (typical when off), and the bar's refresh reloads the tab the same way. Reloading and Tab loading under States hold either state still. Turn the frame off to see the record on its own.",
    block: true,
    wide: true,
    page: <RecordPageDemo sticky shell />,
    card: (
      <div style={{ width: 340, display: "flex", flexDirection: "column", gap: "var(--space-small)" }}>
        <PageHeader title="Apex Digital Services" badge="Active" badgeIntent="success" />
        <Tabs label="Record parts" items={[{ id: "details", label: "Details" }, { id: "contacts", label: "Contacts", count: 4 }, { id: "invoices", label: "Invoices", count: 12 }]} />
      </div>
    ),
  },
  Scoreboard: {
    // Sample cards swap in for their {names}. Keyed so switching controls starts fresh.
    render: (p) => <Scoreboard key={JSON.stringify(p)} {...scoreProps(p)} />,
    preview: { items: "{trendKpis}" },
    hide: ["selected", "defaultSelected"],
    extras: { cards: { values: ["trends", "charts", "six"], default: "trends" } },
    normalize: ({ cards, ...p }) => ({ ...p, items: cards === "charts" ? "{chartKpis}" : cards === "six" ? "{sixKpis}" : "{trendKpis}" }),
    hint: "Switch between trends, spark charts and six cards. Past four cards the strip sits in a Conveyor, with arrows when the cards do not fit. Turn on selectable to pick a card.",
    block: true,
    wide: true,
    card: <div style={{ width: 380 }}><Scoreboard items={CHART_KPIS.slice(0, 2)} /></div>,
  },
  Section: {
    // Sample content and actions swap in for their {names}. Keyed so a changed default expanded state applies again.
    render: (p) => <Section key={JSON.stringify(p)} {...sectionProps(p)} />,
    preview: { title: "Account information", help: "Details from the account record. Edit them on the account.", collapsible: true, actions: "{editAction}", children: "{accountRows}" },
    hide: ["expanded"],
    extras: { content: { values: ["body", "header only"], default: "body" } },
    // With columns the rows go straight in, so the preview swaps the wrapped list for loose rows.
    normalize: ({ content, children, ...p }) => (content === "header only" ? p : { ...p, children: p.columns ? "{columnRows}" : children }),
    hint: "Columns puts the rows side by side, each column at most 480px. Click the chevron to fold the section. Turn collapsible off for a static heading; content header only drops the body. Line thin makes the rule under the title 1px; Variants shows thin subsections.",
    block: true,
    card: (
      <div style={{ width: 380 }}>
        <Section title="Account information" collapsible actions={<Button size="sm" iconStart="edit">Edit</Button>}>
          <FormDisplay label="Account name" value="Northwind Traders" />
        </Section>
      </div>
    ),
  },
  Segmented: {
    // Keyed so a changed default value applies again; the options stay clickable.
    render: (p) => (
      <div style={{ width: p.fullWidth ? 360 : "auto", maxWidth: "100%" }}>
        <Segmented key={JSON.stringify(p)} {...(p as unknown as SegmentedProps)} />
      </div>
    ),
    preview: {
      label: "Density & text size",
      options: [
        { value: "compact", label: "Compact" },
        { value: "default", label: "Default" },
        { value: "comfortable", label: "Comfortable" },
      ],
      defaultValue: "default",
    },
    // This preview's options carry no icons, so iconOnly would do nothing here. The Icon only variant shows it.
    hide: ["iconOnly"],
    hint: "Switch size and toggle hidden label, full width and disabled. Click an option or use the arrow keys.",
    column: true,
    card: (
      <Segmented label="View" hideLabel size="sm" defaultValue="board"
        options={[{ value: "list", label: "List", icon: "view_list" }, { value: "board", label: "Board", icon: "view_kanban" }]} />
    ),
  },
  TextLoader: {
    render: ({ children, ...p }) => <TextLoader {...(p as Omit<TextLoaderProps, "children">)}>{(children as string) || "Generating response…"}</TextLoader>,
    preview: { children: "Generating response…" },
    hint: "Switch size and speed. The light runs through the letters left to right; with reduced motion it stays still.",
    card: <TextLoader size="lg">Generating response…</TextLoader>,
  },
  AppNav: {
    // A page-sized frame, tall enough for the whole rail: the nav fills its height, the sunken area stands in for the page. Keyed so the pin control re-applies.
    render: (p) => (
      <div key={JSON.stringify(p)} style={{ display: "flex", height: 720, border: "var(--border-width-thin) solid var(--border-neutral-subtle)", background: "var(--surface-sunken)" }}>
        <AppNav {...sideNavProps(p)} />
      </div>
    ),
    preview: { items: "{sections}", endItems: "{endSections}" },
    hide: ["pinned"],
    snippet: { onNavigate: "{openPage}" },
    hint: "Hover a section for its menu; click one to open its first page. Toggle expanded for labels and default pinned to dock the menu. Tab and Enter work too: expanded, Enter on a section opens its menu. AR's menu is grouped — pinned, each group header collapses its links; hovered, it is the rule and the name alone.",
    block: true,
    wide: true,
    card: (
      // The rail and the pinned menu's first items; the nav fills this height and the preview fades the rest.
      <div style={{ display: "flex", height: 200 }}>
        <AppNav items={APP_NAV} endItems={APP_NAV_END} defaultCurrent="revenue-general-ledger" defaultPinned />
      </div>
    ),
  },
  Skeleton: {
    // SkeletonDemo puts kit Skeletons in real layouts, each wrapping its real content. Keyed so switches restart the motion.
    // On a white panel, like a page: the skeleton gray is the stage gray.
    render: ({ layout, ...p }) => (
      <div style={{ ...chartPanel, width: "auto" }}>
        <SkeletonDemo key={JSON.stringify(p) + String(layout)} layout={layout as SkeletonDemoLayout} {...(p as object)} />
      </div>
    ),
    preview: { lines: 3 },
    hide: ["children", "label"],
    extras: { layout: { values: ["single", "card", "list", "table"], default: "single" } },
    // Variants stack shapes and animations top to bottom, like rows of a page.
    column: true,
    hint: "Switch layout for a card, a list or table rows while they load. Turn Loading off to swap in the real content. Pick shimmer, pulse or none.",
    card: (
      <div style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: "var(--space-small)", alignItems: "center", width: 220 }}>
        <Skeleton shape="circle" animation="none" />
        <div style={{ display: "grid" }}><Skeleton size="sm" width="50%" animation="none" label="" /><Skeleton size="sm" width="80%" animation="none" label="" /></div>
      </div>
    ),
  },
  Spinner: {
    render: (p) => <Spinner {...(p as SpinnerProps)} />,
    preview: { size: "md" },
    hint: "Switch size. Show label writes it beside the ring; screen readers always hear it. With reduced motion the ticks stay still.",
    card: <div style={{ display: "flex", gap: "var(--space-large)", alignItems: "center" }}><Spinner size="sm" /><Spinner /><Spinner size="lg" /></div>,
  },
  Steps: {
    // The stage walks the steps with Back and Next; Variants show the Steps alone.
    render: ({ walk, ...p }) => {
      const props = { ...(p as unknown as StepsProps), steps: (p.steps as string[] | undefined) ?? STEPS };
      return walk ? <StepperDemo {...props} /> : <Steps {...props} />;
    },
    toggles: { walk: { label: "Back and Next", default: true } },
    preview: { steps: STEPS, current: 2 },
    hide: ["steps", "onStepClick"],
    block: true,
    hint: "Switch size. Next and Back walk the steps; click a done step to go back. Fill spreads the steps across the width.",
    card: <div style={{ width: 240 }}><Steps steps={["Setup", "Columns", "Review"]} current={2} fill /></div>,
  },
  Switch: {
    // The Checked switch sets the start value; the switch itself stays clickable. Keyed so controls re-apply.
    render: ({ checked, ...p }) => (
      <div style={{ width: p.hideLabel ? "auto" : 320, maxWidth: "100%" }}>
        <Switch key={JSON.stringify(p) + String(checked)} {...(p as unknown as SwitchProps)} defaultChecked={Boolean(checked ?? p.defaultChecked)} />
      </div>
    ),
    preview: { label: "Email notifications", description: "Get an email when an invoice is paid.", checked: true },
    hide: ["defaultChecked"],
    hint: "Switch size and toggle checked, hidden label and disabled. The switch itself flips too.",
    column: true,
    card: (
      <div style={{ display: "grid", gap: 12, width: "80%" }}>
        <Switch size="sm" label="Email notifications" defaultChecked />
        <Switch size="sm" label="Auto-pay" />
      </div>
    ),
  },
  Table: {
    // Sample columns and rows swap in for their {names}. Keyed so the selectable switch starts fresh.
    // {cellTypes} is a working table of the reference cell types (switch, popup), which keeps its own state.
    render: (p) => (p.rows === "{cellTypes}"
      ? <CellTypesDemo size={p.size as CellSize | undefined} />
      : <Table key={JSON.stringify(p)} {...tableProps(p)} />),
    preview: { caption: "A list of your recent invoices.", columns: "{invoiceColumns}", rows: "{invoices}", footer: "{total}" },
    hide: ["selected"],
    extras: { data: { values: ["invoices", "empty"], default: "invoices" } },
    normalize: ({ data, ...p }) => (data === "empty" ? { ...p, rows: [] } : p),
    hint: "Switch size and turn on selectable for the checkbox column. Data empty shows the empty row.",
    block: true,
    card: (
      <div style={{ width: "100%" }}>
        <Table size="sm" columns={INVOICE_COLUMNS.slice(0, 2).concat(INVOICE_COLUMNS[3])} rows={INVOICES.slice(0, 2)} />
      </div>
    ),
  },
  Tabs: {
    // Keyed so a changed default selection applies again; the tabs stay clickable.
    render: (p) => (
      <div style={{ width: p.expand ? 480 : "auto", maxWidth: "100%" }}>
        <Tabs key={JSON.stringify(p)} {...(p as unknown as TabsProps)} items={(p.items as TabItem[] | undefined) ?? []} />
      </div>
    ),
    preview: {
      label: "Account sections",
      items: [
        { id: "overview", label: "Overview", content: "Balance, plan and the last five invoices." },
        { id: "invoices", label: "Invoices", count: 5, countLabel: "invoices", content: "Every invoice for this account, newest first." },
        { id: "payments", label: "Payments", content: "Payment methods and payment history." },
      ],
    },
    hint: "Switch size and toggle expand and border. Click a tab or use the arrow keys.",
    card: (
      <Tabs label="Account sections" items={[{ id: "overview", label: "Overview" }, { id: "invoices", label: "Invoices", count: 5 }, { id: "payments", label: "Payments" }]} />
    ),
  },
  NavTile: {
    render: (p) => <NavTile {...(p as { title: string })} />,
    preview: { title: "Security & Users", description: "Includes roles, sharing groups, approvals, authentication, and user management.", icon: "shield_person", intent: "red", href: "#" },
    hide: ["onClick"],
    hint: "Walk the intents: each tile in a grid takes its own, so the color becomes part of how people find the place again. A tile is a link, not a choice; comparing options is Card.",
    card: <div style={{ width: 300 }}><NavTile title="Billing" description="Invoices, statements, templates and periods." icon="receipt_long" intent="brand" href="#" /></div>,
  },
  Timeline: {
    render: (p) => <Timeline {...timelineProps(p)} />,
    preview: { items: "{activity}" },
    hide: ["items", "onMenuSelect"],
    extras: { entries: { values: ["activity", "intents", "short"], default: "activity" } },
    normalize: ({ entries, ...p }) => ({ ...p, items: entries === "intents" ? "{intents}" : entries === "short" ? "{short}" : "{activity}" }),
    hint: "Switch the entries and the size. The line joins the entries and stops at the last one. Each entry can carry notes, links, one action and a More menu.",
    block: true,
    card: <div style={{ width: 300 }}><Timeline items={SHORT} size="sm" /></div>,
  },
  Toast: {
    // A kit Button shows the real Toast. It counts down 8 seconds with an action label, 5 without.
    render: (p) => <ToastDemo {...(p as { title: string })} />,
    preview: { title: "Saved successfully", description: "Your changes have been saved.", actionLabel: "Undo" },
    hide: ["open"],
    snippet: { open: "{saved}", onClose: "{close}", onAction: "{undo}" },
    // loading picks progress; a loading toast gets loading copy and a Cancel, as a screen would give it.
    extras: { loading: { values: ["off", "indeterminate", "%"], default: "off" } },
    normalize: ({ loading, ...p }) => loading === "off" || loading === undefined ? p : {
      ...p, title: "Data is loading", description: "You can keep working while it loads.", actionLabel: "Cancel",
      progress: loading === "indeterminate" ? "indeterminate" : 42,
    },
    hint: "Click the button to show it. The top bar counts down 8 seconds with an action like Undo, 5 without; point at the toast or tab into it to pause it, and Escape closes it. Switch the intent. Switch loading to see loading mode: it sits top center with a Spinner, the title wave and a thin bar (% shows a value), and only Cancel closes it.",
    card: <Button>Show toast</Button>,
  },
  Toolbar: {
    // ToolbarDemo wires real filter chips with local value and on/off. Keyed so the open control re-applies.
    render: (p) => <ToolbarDemo key={JSON.stringify(p)} {...p} />,
    preview: {
      filters: "{filterChips}", onReset: "{resetFilters}", onApply: "{applyFilters}",
      filterHelp: "Filters narrow the list. Switch a filter off to keep it without applying it.",
      onSearchChange: "{setQuery}", searchGroups: "{quickLinks}", onSearchViewAll: "{searchAll}",
      views: "{views}", onRefresh: "{reload}", moreActions: "{moreActions}", actions: "{actions}",
    },
    hide: ["filtersOpen"],
    hint: "Click the search and type Sales for quick navigation. Click Filters to open the filter bar; pick a Status or Period, then click its name to switch it off and on.",
    block: true,
    wide: true,
    card: (
      <div style={{ width: 720 }}>
        <Toolbar filters={<></>} onSearchChange={() => {}} views={[{ id: "list", label: "List View" }]} onRefresh={() => {}}
          actions={<><Button size="sm">Export</Button><Button size="sm" emphasis="strong" intent="brand">Create</Button></>} />
      </div>
    ),
    cardCrop: true,
  },
  Tooltip: {
    // A kit Button is the trigger; trigger is playground-only. Open pins the bubble while you switch position. Keyed so it re-places.
    // The Open switch pins it; off means uncontrolled (hover and focus), not forced shut.
    render: ({ trigger, ...p }) => (
      <Tooltip key={JSON.stringify(p)} {...(p as unknown as Omit<TooltipProps, "children">)} open={p.open ? true : undefined}>
        {trigger === "icon" ? <Button emphasis="minimal" iconOnly iconStart="download">Download invoice</Button> : <Button>Export</Button>}
      </Tooltip>
    ),
    preview: { content: "Export includes all projects", open: true },
    snippet: { children: "<Button>Export</Button>" },
    extras: { trigger: { values: ["button", "icon"], default: "button" } },
    hint: "Switch position and trigger. Open pins the bubble; turn it off, then hover or Tab to the button.",
    card: <Tooltip content="Export includes all projects"><Button size="sm">Export</Button></Tooltip>,
  },
  TreeView: {
    // Sample items swap in for their {names}. Keyed so switching controls starts fresh. A white side-panel width: the guide lines are the stage gray.
    render: (p) => <div style={{ ...chartPanel, width: 400, maxWidth: "100%" }}><TreeView key={JSON.stringify(p)} {...treeProps(p)} /></div>,
    preview: { label: "Workspace", defaultItems: "{workspace}", defaultExpanded: "{open}", selection: "multiple", defaultSelected: "{checked}", showIcons: true, reorderable: true },
    snippet: { onItemsChange: "{setItems}" },
    hint: "Simple: selection single, icons and drag off. Advanced: selection multiple, icons and reorderable on. Click chevrons to open folders; drag a row above, below or onto a folder, or click its handle for the Move menu; Alt with the arrows moves the focused row.",
    card: (
      <div style={{ width: "100%" }}>
        <TreeView label="Workspace" items={[{ id: "org", label: "Organization", children: [TREE_ITEMS[0].children![1]] }]} expanded={["org", "design"]} selection="multiple" selected={["sienna", "ammar"]} showIcons size="sm" />
      </div>
    ),
  },
  UsageBar: {
    // A white panel like a Section's content, wide enough for the captions to sit under their parts.
    render: (p) => (
      <div style={{ width: 720, maxWidth: "100%", padding: "var(--space-medium)", background: "var(--surface-flat)", borderRadius: "var(--radius-medium)" }}>
        <UsageBar
          {...(p as object)}
          segments={(p.segments as UsageBarSegment[] | undefined) ?? USAGE_BAR_SEGMENTS}
          figures={p.segments ? (p.figures as UsageBarFigure[] | undefined) : USAGE_BAR_FIGURES}
        />
      </div>
    ),
    preview: { label: "Credits this period", segments: USAGE_BAR_SEGMENTS, figures: USAGE_BAR_FIGURES },
    hide: ["segments", "figures"],
    hint: "One bar for the whole allowance: what each source used, what is left, and the captions under each part. Variants show use over the allowance, a last-hour sliver, and the bar on its own.",
    block: true,
    wide: true,
    card: (
      <div style={{ width: 300 }}>
        <UsageBar label="Credits this period" showLegend={false} segments={USAGE_BAR_SEGMENTS} />
      </div>
    ),
  },
  UsageList: {
    // A white panel like a Section's content; examples pass their own items.
    render: (p) => (
      <div style={{ width: 420, maxWidth: "100%", padding: "var(--space-medium)", background: "var(--surface-flat)", borderRadius: "var(--radius-medium)" }}>
        <UsageList {...(p as object)} items={(p.items as UsageListItem[] | undefined) ?? USAGE_ITEMS} />
      </div>
    ),
    preview: { label: "Plan usage", items: USAGE_ITEMS },
    hide: ["items"],
    hint: "A plan's limits. Bars turn amber at 80% of a limit and red at 100%; Variants show use over a limit and a list with nothing close.",
    card: <div style={{ width: 240 }}><UsageList label="Plan usage" items={USAGE_ITEMS.slice(1)} /></div>,
  },
  Textarea: {
    // Keyed so a changed default value applies again. The wrapper gives the full-width field a form-like width.
    render: (p) => (
      <div style={{ width: fieldBox(p, 400, 520), maxWidth: "100%" }}>
        <Textarea key={JSON.stringify(p)} {...(p as unknown as TextareaProps)} />
      </div>
    ),
    preview: { label: "Notes", placeholder: "Add a note for your team" },
    extras: { message: { values: ["none", "hint", "error"], default: "none" } },
    normalize: ({ message, ...p }) =>
      message === "error" ? { ...p, error: "Add at least 10 characters so the note is clear." } : message === "hint" ? { ...p, hint: "Only your team can see notes." } : p,
    hint: "Switch size, type, label position and message. Toggle hidden label, required, invalid and disabled. The field is live and resizable.",
    column: true,
    card: (
      <div style={{ width: "80%" }}>
        <Textarea size="sm" label="Notes" placeholder="Add a note for your team" />
      </div>
    ),
  },
  Lookup: {
    // Sample products swap in for their {names}. Keyed so switching controls starts fresh. A form-like width.
    render: (p) => (
      <div style={{ width: fieldBox(p, 320, 440), maxWidth: "100%" }}>
        <Lookup key={JSON.stringify(p)} {...lookupProps(p)} />
      </div>
    ),
    preview: { label: "Product", columns: "{productColumns}", rows: "{products}", required: true },
    snippet: { onChange: "{setProductId}" },
    extras: { message: { values: ["none", "hint", "error"], default: "none" } },
    normalize: ({ message, ...p }) =>
      message === "error" ? { ...p, error: "Pick a product to continue." } : message === "hint" ? { ...p, hint: "Only active products can be billed." } : p,
    hint: "Click the field or the lookup button: search, page through the table and click a row to pick it. The × clears the pick.",
    card: <div style={{ width: "80%" }}><Lookup label="Product" columns={PRODUCT_COLUMNS} rows={PRODUCTS} defaultValue="13984" size="sm" /></div>,
  },
  Modal: {
    // A kit Button opens the real Modal. content is playground-only: it picks the sample body.
    render: (p) => <ModalDemo {...(p as { title: string })} content={p.content as ModalDemoContent | undefined} />,
    preview: { title: "Modal title", description: "One line that explains the task." },
    hide: ["open"],
    snippet: { open: "{open}", onClose: "{close}" },
    extras: { content: { values: ["text", "form"], default: "text" } },
    hint: "Click the button to open it. Switch size and content. Escape, the ×, or a backdrop click closes.",
    card: <Button>Open modal</Button>,
  },
  PageHeader: {
    // actionButtons, titleIcon and backArrow are playground-only: one adds a subtle and the one strong brand
    // Button as actions, one puts the optional icon before the title, one the back arrow. Both off by default.
    render: ({ actionButtons, titleIcon, backArrow, ...p }) => (
      <PageHeader
        {...(p as unknown as PageHeaderProps)} onMoreSelect={() => {}}
        icon={titleIcon === "on" ? "folder_open" : (p as unknown as PageHeaderProps).icon}
        back={backArrow === "on" ? { label: "Back to invoices", onClick: () => {} } : (p as unknown as PageHeaderProps).back}
        actions={actionButtons === "off" ? undefined : <><Button size="sm">Send</Button><Button size="sm" emphasis="strong" intent="brand">Approve</Button></>}
      />
    ),
    preview: {
      breadcrumbs: [{ label: "Home", href: "#" }, { label: "Billing", href: "#" }, { label: "Invoices", href: "#" }],
      title: "INV-1042",
      badge: "Draft",
      moreActions: [
        { id: "duplicate", label: "Duplicate", icon: "content_copy" },
        { id: "pdf", label: "Download PDF", icon: "download" },
        { divider: true },
        { id: "delete", label: "Delete", icon: "delete", danger: true },
      ],
    },
    snippet: { actions: "{actions}" },
    extras: { titleIcon: { values: ["off", "on"], default: "off" }, backArrow: { values: ["off", "on"], default: "off" }, actionButtons: { values: ["on", "off"], default: "on" } },
    hint: "Toggle sticky and shadow, pick a badge intent, turn the title icon or the back arrow on, and turn the action buttons off. More opens the overflow menu.",
    block: true,
    wide: true,
    card: (
      <div style={{ width: 560 }}>
        <PageHeader breadcrumbs={[{ label: "Home", href: "#" }, { label: "Billing", href: "#" }, { label: "Invoices", href: "#" }]} title="INV-1042" badge="Draft"
          actions={<><Button size="sm">Send</Button><Button size="sm" emphasis="strong" intent="brand">Approve</Button></>} />
      </div>
    ),
    cardCrop: true,
  },
  Pagination: {
    // Keyed so a changed total or starting page starts fresh. Full width, like the footer of a table.
    render: (p) => <Pagination key={JSON.stringify(p)} {...(p as unknown as PaginationProps)} />,
    preview: { total: 59 },
    extras: { rows: { values: ["59", "500"], default: "59" } },
    normalize: ({ rows, ...p }) => ({ ...p, total: Number(rows ?? p.total) }),
    snippet: { onPageChange: "{setPage}" },
    hint: "Click the pages and arrows, and pick rows per page. Rows 500 shows the ellipsis. Turn the range and the Select on and off.",
    block: true,
    card: <div style={{ width: 560 }}><Pagination total={59} /></div>,
    cardCrop: true,
  },
  PieChart: {
    // Sample data swaps in for its {names}; a white panel like a page, wide enough for the legend beside the pie.
    // Percent reads each value as a share, so it gets shares that add up to 100 rather than dollar amounts.
    // Keyed so switching a control plays the motion again.
    render: (p) => {
      const data = p.format === "percent" && p.data === "{payments}" ? "{paymentShare}" : p.data;
      return <div style={{ ...chartPanel, maxWidth: 520 }}><PieChart key={JSON.stringify(p)} {...chartProps<PieChartProps>({ ...p, data })} /></div>;
    },
    preview: { label: "Payments by method", title: "Payments by method", subtitle: "This period", data: "{payments}", format: "currency" },
    hint: "Hover or use the arrow keys for each slice. Switch size and legend position; turn the title, donut, total, legend and animate on and off.",
    card: <PieChart label="Payments" data={[{ label: "Card", value: 5 }, { label: "ACH", value: 3 }, { label: "Wire", value: 2 }]} size="sm" showLegend={false} animate={false} />,
  },
  Meter: {
    // Its track is the stage gray, so it sits on a white page panel. A bar fills its container, so it gets a 240 column; rings size themselves.
    render: (p) => {
      const ring = p.shape === "circle" || p.shape === "semicircle";
      return (
        <div style={{ width: ring ? "auto" : 240, maxWidth: "100%", padding: "var(--space-medium)", background: "var(--surface-flat)", borderRadius: "var(--radius-medium)" }}>
          <Meter {...(p as unknown as MeterProps)} />
        </div>
      );
    },
    preview: { label: "Budget spent", value: 60, showValue: true },
    extras: { value: { values: ["0", "30", "60", "100", "indeterminate"], default: "60" } },
    normalize: ({ value, ...p }) => ({ ...p, value: (value ?? p.value) === "indeterminate" ? "indeterminate" : Number(value ?? p.value) }),
    hint: "Switch shape, size and thresholds; turn on reference lines and the value. Value moves it between the zones.",
    card: (
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <div style={{ width: 120 }}><Meter label="Upload" value={60} /></div>
        <Meter label="Setup" value={60} shape="circle" size="sm" />
      </div>
    ),
  },
  ProgressBar: {
    // Figma's bar is 180 wide (224 with the label on the right). Its track is the stage gray, so it sits on a white page panel.
    render: (p) => (
      <div style={{ width: p.labelPosition === "right" ? 224 : 180, maxWidth: "100%", padding: "var(--space-small)", background: "var(--surface-flat)", borderRadius: "var(--radius-medium)" }}>
        <ProgressBar {...(p as unknown as ProgressBarProps)} />
      </div>
    ),
    preview: { label: "Upload", value: 25 },
    extras: { value: { values: ["25", "50", "100"], default: "25" } },
    normalize: ({ value, ...p }) => ({ ...p, value: Number(value ?? p.value) }),
    hint: "Switch the value, where the label sits, and whether it shows.",
    card: (
      <div style={{ display: "grid", gap: 8, width: 180 }}>
        <ProgressBar label="Upload" value={25} />
        <ProgressBar label="Upload" value={100} />
      </div>
    ),
  },
  RadioGroup: {
    // Keyed by props so switching layout or state starts fresh; the radios stay clickable.
    render: (p) => <RadioGroup key={JSON.stringify(p)} {...(p as { legend: string })} options={(p.options as RadioGroupOption[] | undefined) ?? []} />,
    preview: {
      legend: "Billing cycle",
      defaultValue: "annual",
      options: [
        { value: "monthly", label: "Monthly", description: "Pay month to month. Cancel anytime." },
        { value: "annual", label: "Annual", description: "Two months free.", badge: "Save 16%", badgeIntent: "success" },
      ],
    },
    extras: { message: { values: ["none", "hint", "error"], default: "none" } },
    normalize: ({ message, ...p }) =>
      message === "error" ? { ...p, error: "Select a billing cycle to continue." } : message === "hint" ? { ...p, hint: "You can change this later." } : p,
    hint: "Switch size, orientation, layout, label position and message. Descriptions and badges show in card layout. Label position start moves the legend into the 234px label column beside the options.",
    card: <RadioGroup legend="Billing cycle" defaultValue="annual" options={[{ value: "monthly", label: "Monthly" }, { value: "annual", label: "Annual" }]} />,
  },
  Illustration: {
    render: (p) => <Illustration {...(p as unknown as IllustrationProps)} name={(p.name as IllustrationName) || "ai-chip"} />,
    preview: { name: "ai-chip", size: "md" },
    hide: ["label"],
    hint: "Pick the artwork and how big it is drawn. Set it moving and the glass walks over the message; it holds still for anyone who asks for less motion. The colors belong to the drawing, so they stay put in light and dark.",
    card: <Illustration name="ai-chip" size="sm" />,
  },
  Icon: {
    render: (p) => <Icon {...(p as object)} name={(p.name as string) || "search"} />,
    preview: { name: "search", size: "lg" },
    card: <div style={{ display: "flex", gap: 12 }}><Icon name="search" size="lg" /><Icon name="check_circle" size="lg" intent="success" /><Icon name="warning" size="lg" intent="warning" filled /></div>,
  },
};
