"use client";
import { useId, useLayoutEffect, useRef, useState, type FocusEvent, type KeyboardEvent, type MouseEvent, type PointerEvent } from "react";
import { Button } from "../Button/Button";
import { Icon } from "../Icon/Icon";
import { Tooltip } from "../Tooltip/Tooltip";
import { Skeleton } from "../Skeleton/Skeleton";
import styles from "./AppNav.module.css";
import { inspect } from "../inspect";

export interface AppNavLink { id: string; label: string; href?: string }
export interface AppNavDivider { divider: true }
/** A named folder of links inside a menu. Pinned, its header collapses the folder; in a flyout it is a label. */
export interface AppNavGroup { label: string; items: AppNavLink[] }
export type AppNavChild = AppNavLink | AppNavGroup | AppNavDivider;
export interface AppNavItem { id: string; label: string; icon: string; href?: string; children?: AppNavChild[] }
export type AppNavEntry = AppNavItem | AppNavDivider;
/** The booting rail's fill: brand keeps the brand rail; neutral is a grey band, proposed for white-label orgs. */
export type AppNavLoadingFill = "brand" | "neutral";

export interface AppNavProps {
  items: AppNavEntry[];
  endItems?: AppNavItem[];
  current?: string;
  defaultCurrent?: string;
  onNavigate?: (id: string) => void;
  expanded?: boolean;
  pinned?: boolean;
  defaultPinned?: boolean;
  onPinnedChange?: (pinned: boolean) => void;
  loading?: boolean;
  loadingFill?: AppNavLoadingFill;
  label?: string;
}

// Menus up to this many links top-align with their section; each 2 more pull the menu up one row.
const ANCHOR = 6;
// The widths a booting rail's label bars take, so the menu reads as a list of names rather than one block.
const BOOT_LABELS = ["60px", "76px", "48px"];
const isEntry = <T extends object>(e: T | AppNavDivider): e is T => !("divider" in e);
const isGroup = (c: AppNavChild): c is AppNavGroup => isEntry<AppNavLink | AppNavGroup>(c) && "items" in c;
const isLink = (c: AppNavChild): c is AppNavLink => isEntry<AppNavLink | AppNavGroup>(c) && !("items" in c);
/** Every link in a menu, groups flattened: what a section click opens and what the sizer measures. */
const linksOf = (item: AppNavItem) =>
  (item.children ?? []).flatMap((c) => (isGroup(c) ? c.items : isLink(c) ? [c] : []));
const focusables = (el: HTMLElement | null) =>
  [...(el?.querySelectorAll<HTMLElement>("a[href], button:not([tabindex='-1'])") ?? [])];

export function AppNav({
  items, endItems = [], current: currentProp, defaultCurrent, onNavigate, expanded = false,
  pinned: pinnedProp, defaultPinned = false, onPinnedChange, loading = false, loadingFill = "brand", label = "Main",
}: AppNavProps) {
  const panelId = useId();
  const navRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const pointer = useRef("mouse");
  const focusFirst = useRef(false);
  const [innerCurrent, setInnerCurrent] = useState(defaultCurrent);
  const [innerPinned, setInnerPinned] = useState(defaultPinned);
  // openId: the section whose menu is out. shownId keeps its links on screen while the menu rolls back in.
  const [openId, setOpenId] = useState<string | null>(null);
  const [shownId, setShownId] = useState<string | null>(null);
  // Which groups are folded away. Pinned only, and only for this visit: opening another menu or closing one drops it.
  const [collapsed, setCollapsed] = useState<string[]>([]);
  const current = currentProp ?? innerCurrent;
  const pinned = pinnedProp ?? innerPinned;

  const sections = [...items.filter(isEntry<AppNavItem>), ...endItems];
  const byId = (id: string | null) => sections.find((s) => s.id === id);
  const currentSection = sections.find((s) => s.id === current || linksOf(s).some((l) => l.id === current));
  // Pinned keeps a menu docked: the last one opened, else the current section's, else the first section with one.
  const docked = currentSection?.children?.length ? currentSection : sections.find((s) => s.children?.length);
  const menuItem = byId(shownId) ?? (pinned ? docked : undefined);
  const menuOpen = Boolean(menuItem) && (pinned || openId !== null);

  const open = (id: string) => {
    if (id !== shownId) setCollapsed([]);
    setOpenId(id);
    setShownId(id);
  };
  const close = () => { setOpenId(null); setCollapsed([]); };
  const toggleGroup = (key: string) =>
    setCollapsed((c) => (c.includes(key) ? c.filter((k) => k !== key) : [...c, key]));
  const setPinned = (next: boolean) => {
    if (pinnedProp === undefined) setInnerPinned(next);
    onPinnedChange?.(next);
  };
  const navigate = (id: string) => {
    if (currentProp === undefined) setInnerCurrent(id);
    onNavigate?.(id);
  };
  const cascadeOf = (id: string) => navRef.current?.querySelector<HTMLElement>(`[data-cascade="${CSS.escape(id)}"]`) ?? null;

  // Flyout: line the menu up with its section, keep it inside the nav's visible band (never over the header or
  // off screen), and cap its height so long menus scroll. Pinned menus are full height and skip this.
  useLayoutEffect(() => {
    const nav = navRef.current, panel = panelRef.current, list = listRef.current;
    if (!nav || !panel || !list) return;
    const edges = () => {
      panel.dataset.up = String(list.scrollTop > 0);
      panel.dataset.down = String(list.scrollTop + list.clientHeight < list.scrollHeight - 1);
    };
    const place = () => {
      if (!pinned && menuItem) {
        const row = nav.querySelector<HTMLElement>(`[data-section="${CSS.escape(menuItem.id)}"]`);
        const n = nav.getBoundingClientRect();
        const minTop = Math.max(0, -n.top);
        const maxBottom = Math.min(n.height, window.innerHeight - n.top);
        const natural = panel.offsetHeight - list.clientHeight + list.scrollHeight;
        const rowTop = row ? row.getBoundingClientRect().top - n.top : 0;
        const rows = linksOf(menuItem).length + (menuItem.children ?? []).filter(isGroup).length;
        const shift = Math.max(0, Math.ceil((rows - ANCHOR) / 2)) * (row?.offsetHeight ?? 0);
        let top = Math.max(minTop, rowTop - shift);
        if (top + natural > maxBottom) top = Math.max(minTop, maxBottom - natural);
        panel.style.top = `${top}px`;
        panel.style.maxHeight = `${maxBottom - top}px`;
      } else {
        panel.style.top = "";
        panel.style.maxHeight = "";
      }
      edges();
    };
    place();
    list.addEventListener("scroll", edges);
    window.addEventListener("resize", place);
    window.addEventListener("scroll", place, true);
    return () => {
      list.removeEventListener("scroll", edges);
      window.removeEventListener("resize", place);
      window.removeEventListener("scroll", place, true);
    };
  }, [menuItem, pinned, expanded]);

  // After a keyboard open, move focus to the menu's first link once it is on screen.
  useLayoutEffect(() => {
    if (!openId || !focusFirst.current) return;
    focusFirst.current = false;
    listRef.current?.querySelector<HTMLElement>("a, button")?.focus();
  }, [openId]);

  const scrollList = (dir: 1 | -1) => {
    const list = listRef.current;
    if (!list) return;
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    list.scrollBy({ top: dir * list.clientHeight * 0.75, behavior: smooth ? "smooth" : "auto" });
  };

  const onSectionEnter = (item: AppNavItem) => (e: PointerEvent) => {
    if (e.pointerType === "touch") return;
    if (item.children?.length) open(item.id);
    else if (!pinned) close();
  };
  // Click opens the section's first page, so sections without a menu still go somewhere. A tap opens the menu.
  const onSectionClick = (item: AppNavItem) => (e: MouseEvent) => {
    const first = linksOf(item)[0];
    if (pointer.current === "touch" && item.children?.length) {
      e.preventDefault();
      if (openId === item.id) close(); else open(item.id);
      return;
    }
    navigate(first?.id ?? item.id);
  };
  // The cascade button opens the menu and, from the keyboard, moves focus to its first link.
  const onCascade = (item: AppNavItem) => (e: MouseEvent) => {
    if (openId === item.id && !pinned) { close(); return; }
    open(item.id);
    focusFirst.current = e.detail === 0;
  };
  // Expanded there is no cascade button, so the section row itself opens the menu from the keyboard: Enter opens it
  // and moves focus into it, instead of following the link. A mouse click still opens the section's first page.
  const onSectionKey = (item: AppNavItem) => (e: KeyboardEvent) => {
    if (e.key !== "Enter" || e.defaultPrevented) return;
    e.preventDefault();
    if (openId === item.id) listRef.current?.querySelector<HTMLElement>("a, button")?.focus();
    else { focusFirst.current = true; open(item.id); }
  };
  const onLinkClick = (link: AppNavLink) => () => {
    navigate(link.id);
    if (!pinned) close();
  };

  const onRailKey = (e: KeyboardEvent) => {
    // A Tooltip marks its own Escape handled; that one only hides the tooltip.
    if (e.key !== "Escape" || e.defaultPrevented) return;
    e.preventDefault();
    if (openId !== null && !pinned) close();
    else (document.activeElement as HTMLElement | null)?.blur();
  };
  // Escape goes back to the cascade button. Tab past the ends goes back to the rail, next to the section.
  const onPanelKey = (e: KeyboardEvent) => {
    const id = menuItem?.id;
    if (!id) return;
    const cascade = cascadeOf(id);
    if (e.key === "Escape") {
      e.preventDefault();
      e.stopPropagation();
      if (!pinned) close();
      cascade?.focus();
      return;
    }
    if (e.key !== "Tab") return;
    const list = focusables(panelRef.current);
    const i = list.indexOf(document.activeElement as HTMLElement);
    if (e.shiftKey && i === 0) { e.preventDefault(); cascade?.focus(); }
    else if (!e.shiftKey && i === list.length - 1) {
      const rail = focusables(navRef.current).filter((el) => !panelRef.current?.contains(el));
      const next = rail[rail.indexOf(cascade as HTMLElement) + 1];
      if (next) { e.preventDefault(); if (!pinned) close(); next.focus(); }
    }
  };
  // Focus leaving the nav closes a flyout.
  const onBlur = (e: FocusEvent) => {
    if (!pinned && !navRef.current?.contains(e.relatedTarget as Node | null)) close();
  };

  const renderLink = (link: AppNavLink) => (
    link.href ? (
      <a href={link.href} className={styles.link} aria-current={current === link.id ? "page" : undefined} onClick={onLinkClick(link)}>{link.label}</a>
    ) : (
      <button type="button" className={styles.link} aria-current={current === link.id ? "page" : undefined} onClick={onLinkClick(link)}>{link.label}</button>
    )
  );

  // A named folder: the rule it sits on, a 12px label on the links' own inset, and, pinned only, a chevron at the
  // far right that folds the links away: up while the links show, down once they are folded (BP COBALT 2099:91665).
  // A flyout shows the rule and the label and nothing collapses.
  const renderGroup = (sectionId: string, group: AppNavGroup, i: number) => {
    const key = `${sectionId}::${group.label}`;
    const groupOpen = !pinned || !collapsed.includes(key);
    const listId = `${panelId}-group-${i}`;
    const labelId = `${listId}-label`;
    return (
      <li key={`group-${i}`} className={styles.group}>
        <div className={styles.groupHeader}>
          <span id={labelId} className={styles.groupLabel}>{group.label}</span>
          {pinned && (
            <Button
              emphasis="minimal" size="sm" iconOnly className={styles.groupToggle}
              iconStart={groupOpen ? "expand_less" : "expand_more"}
              aria-expanded={groupOpen} aria-controls={listId} onClick={() => toggleGroup(key)}
            >
              {group.label}
            </Button>
          )}
        </div>
        <ul id={listId} className={styles.groupLinks} aria-labelledby={labelId} hidden={!groupOpen}>
          {group.items.map((link) => <li key={link.id}>{renderLink(link)}</li>)}
        </ul>
      </li>
    );
  };

  const renderSection = (item: AppNavItem) => {
    const hasMenu = Boolean(item.children?.length);
    // The cascade chevron belongs to the icon rail. Expanded, the row itself is the way into the menu.
    const hasCascade = hasMenu && !expanded;
    const href = linksOf(item)[0]?.href ?? item.href;
    const cls = [styles.section, currentSection?.id === item.id ? styles.current : "", menuOpen && menuItem?.id === item.id ? styles.open : ""].join(" ");
    const content = (<><Icon name={item.icon} size="lg" /><span className={styles.label}>{item.label}</span></>);
    // Expanded, the row carries what the cascade button carried: the menu's state, and the keyboard way in.
    const menuAttrs = hasMenu && !hasCascade
      ? { "data-cascade": item.id, "aria-expanded": menuOpen && menuItem?.id === item.id, "aria-controls": panelId, onKeyDown: onSectionKey(item) }
      : {};
    const link = href ? (
      <a href={href} className={cls} aria-current={current === item.id ? "page" : undefined} onClick={onSectionClick(item)} {...menuAttrs}>{content}</a>
    ) : (
      <button type="button" className={cls} aria-current={current === item.id ? "page" : undefined} onClick={onSectionClick(item)} {...menuAttrs}>{content}</button>
    );
    return (
      <li key={item.id} className={styles.row} data-section={item.id} onPointerEnter={onSectionEnter(item)}>
        {/* Collapsed icons without a menu name themselves in a Tooltip; sections with a menu show it instead. */}
        {hasMenu ? link : <Tooltip content={item.label} position="right" disabled={expanded}>{link}</Tooltip>}
        {hasCascade && (
          <button
            type="button" className={styles.cascade} data-cascade={item.id} aria-label={`${item.label} menu`}
            aria-expanded={menuOpen && menuItem?.id === item.id} aria-controls={panelId} onClick={onCascade(item)}
          >
            <Icon name="chevron_right" size="sm" />
          </button>
        )}
      </li>
    );
  };

  const titleId = `${panelId}-title`;
  // Both lists hold menus, so the widest link in either one sets the menu width.
  const menuSections = sections.filter((item) => (item.children ?? []).length > 0);
  // Booting: the rail keeps its 48px rows, with an icon block and a label bar where each section's name will be.
  // loadingFill brand keeps the brand fill, with brand-tone blocks (the page's own white, held back, since grey on
  // the rail would read as a hole in it). neutral is a grey band with band-tone blocks: proposed for white-label
  // orgs, since the skeleton paints before the customer's theme has loaded. One row per section the nav was
  // given, so nothing moves when it lands.
  const bootTone = loadingFill === "neutral" ? "band" : "brand";
  if (loading) {
    const rows = (list: AppNavEntry[], offset: number) =>
      list.filter((e) => isEntry<AppNavItem>(e)).map((item, i) => (
        <li key={item.id} className={styles.bootRow}>
          <Skeleton
            shape="rect" tone={bootTone} animation="pulse"
            width="var(--skeleton-nav-icon)" height="var(--skeleton-nav-icon)"
            label={offset + i === 0 ? "Loading navigation" : ""}
          />
          {expanded && (
            <Skeleton
              shape="rect" tone={bootTone} animation="pulse"
              width={BOOT_LABELS[(offset + i) % BOOT_LABELS.length]} height="var(--skeleton-nav-label)" label=""
            />
          )}
        </li>
      ));
    return (
      <nav aria-label={label} aria-busy="true" className={[styles.nav, expanded ? styles.expanded : ""].join(" ")}>
        <div className={[styles.rail, loadingFill === "neutral" ? styles.bootNeutral : ""].join(" ")}>
          <ul className={styles.list}>{rows(items, 0)}</ul>
          {endItems.length > 0 && <ul className={[styles.list, styles.end].join(" ")}>{rows(endItems, items.length)}</ul>}
        </div>
      </nav>
    );
  }

  return (
    <nav {...inspect("AppNav")}
      ref={navRef} aria-label={label}
      className={[styles.nav, expanded ? styles.expanded : "", pinned ? styles.pinned : ""].join(" ")}
      onPointerDown={(e) => { pointer.current = e.pointerType; }}
      onPointerLeave={(e) => { if (e.pointerType !== "touch" && !pinned) close(); }}
      onBlur={onBlur}
    >
      <div className={styles.rail} onKeyDown={onRailKey}>
        <ul className={styles.list}>
          {items.map((e, i) => (isEntry<AppNavItem>(e) ? renderSection(e) : <li key={`divider-${i}`} aria-hidden="true" className={styles.divider} />))}
        </ul>
        {endItems.length > 0 && <ul className={[styles.list, styles.end].join(" ")}>{endItems.map(renderSection)}</ul>}
      </div>
      <div ref={panelRef} id={panelId} className={styles.panel} data-open={menuOpen} inert={!menuOpen} onKeyDown={onPanelKey}>
        {/* Every section's labels, hidden and flat in the same grid cell as the menu, so the menu is as wide as the
            longest link in the nav and keeps that width as people move from section to section. */}
        <div aria-hidden="true" className={styles.sizer}>
          {menuSections.map((item) => (
            <div key={item.id}>
              <span className={styles.sizerTitle}>{item.label}</span>
              {(item.children ?? []).filter(isGroup).map((g) => <span key={g.label} className={styles.sizerGroup}>{g.label}</span>)}
              {linksOf(item).map((c) => <span key={c.id} className={styles.link}>{c.label}</span>)}
            </div>
          ))}
        </div>
        {menuItem && (
          <div className={styles.content}>
            <div className={styles.header}>
              <span id={titleId} className={styles.title}>{menuItem.label}</span>
              <Tooltip content={pinned ? "Close navigation" : "Pin navigation open"} position="below">
                <Button
                  emphasis="minimal" size="sm" iconOnly iconStart={pinned ? "close" : "keep"}
                  onClick={() => { if (pinned) close(); setPinned(!pinned); }}
                >
                  {pinned ? "Close navigation" : "Pin navigation open"}
                </Button>
              </Tooltip>
            </div>
            {/* Overflow rows scroll the menu. Mouse aids only: keyboard focus scrolls links into view. */}
            <button type="button" tabIndex={-1} aria-hidden="true" className={[styles.overflow, styles.up].join(" ")} onClick={() => scrollList(-1)}>
              <Icon name="expand_less" size="md" />
            </button>
            <ul ref={listRef} className={styles.links} aria-labelledby={titleId}>
              {(menuItem.children ?? []).map((c, i) => {
                if (isLink(c)) return <li key={c.id}>{renderLink(c)}</li>;
                if (isGroup(c)) return renderGroup(menuItem.id, c, i);
                return <li key={`divider-${i}`} aria-hidden="true" className={styles.linkDivider} />;
              })}
            </ul>
            <button type="button" tabIndex={-1} aria-hidden="true" className={[styles.overflow, styles.down].join(" ")} onClick={() => scrollList(1)}>
              <Icon name="expand_more" size="md" />
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
