"use client";
import { useCallback, useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Button } from "@/ui/Button/Button";
import { Tooltip } from "@/ui/Tooltip/Tooltip";
import { FormLayoutContext, type FieldColumns } from "@/ui/Form/FormContext";
import { Skeleton } from "@/ui/Skeleton/Skeleton";
import { useBootSkeleton, useFieldSkeleton } from "@/ui/LoadingLine/boot";
import { useStickMark } from "../stick";
import styles from "./FormPage.module.css";
import { inspect } from "../../ui/inspect";

// The widths a booting form's labels take in the rows fallback, so they read as fields rather than one grey block.
const BOOT_LABEL = ["60%", "80%", "45%", "70%"];

export type FormPageLoadingShape = "content" | "rows";

export interface FormPageProps {
  children: ReactNode;
  header?: ReactNode;
  notice?: ReactNode;
  sticky?: boolean;
  stickyNotice?: boolean;
  onStickyChange?: (stuck: boolean) => void;
  columns?: FieldColumns;
  loading?: boolean;
  loadingShape?: FormPageLoadingShape;
  loadingRows?: number;
  label?: string;
  preview?: ReactNode;
  previewLabel?: string;
  previewOpen?: boolean;
  onPreviewOpenChange?: (open: boolean) => void;
}

// One record being filled in: the kit PageHeader with what is being made and the save, a kit Callout with
// whatever has to be read first, and one kit Form underneath whose sections are the folding groups of fields.
// A preview, when the fields make something people need to see while they fill them in, stands beside them.
// A blueprint only: it composes kit pieces and keeps no state of its own. It sits in the AppShell page, which
// owns the page padding.
export function FormPage({
  children, header, notice, sticky = true, stickyNotice = true, onStickyChange, columns, loading = false,
  loadingShape = "content", loadingRows = 12, label, preview, previewLabel = "Preview",
  previewOpen = true, onPreviewOpenChange,
}: FormPageProps) {
  // Beside a preview the fields default to one column: the preview takes the room a second column would have,
  // and one column reads top to bottom next to the result it changes. A columns set on the page still wins.
  const cols: FieldColumns = columns ?? (preview ? 1 : 2);
  // The skeleton follows the frame's boot sequence; on its own it draws at once.
  const { skeleton: own } = useBootSkeleton(loading);
  // Inside a booting AppShell the page boots with the frame, so a screen says loading once, at the top, and the
  // pattern follows the frame's sequence instead of standing live under the line.
  const inFrame = useFieldSkeleton();
  const booting = own || inFrame;
  // The marker above the header says when the top of the page has scrolled away, so the screen can swap the
  // kit PageHeader to its own compact bar.
  const mark = useStickMark(onStickyChange);
  const { pageRef, noticeRef, previewRef, roomStyle, previewScrolls } = usePreviewRoom(Boolean(preview), Boolean(notice) && stickyNotice);
  // The screen owns whether the preview is open; the page only draws Hide and Show when it can say so.
  const toggleable = Boolean(onPreviewOpenChange);
  const open = !toggleable || previewOpen;
  const contentId = useId();
  const { splitRef, turn } = usePreviewTurn(open, contentId, onPreviewOpenChange);

  // Booting (BP COBALT item 1, screen 56), and past what that screen draws: the real children are rendered,
  // and each Section, field and row inside draws itself as bars where it will stand — the page's own
  // sections, their headers, the fields in their columns — so nothing moves when the form arrives. The tree
  // is inert and hidden from screen readers while it is bars; the one status says what is loading.
  const fields = booting && loadingShape === "rows" ? (
    // rows: the old fixed grid, for a page that has no children to follow yet.
    <div className={cols === 1 ? styles.loadingOne : ["layout-split", cols === 3 ? "layout-split--thirds" : ""].join(" ")}>
      {Array.from({ length: cols }, (_, col) => (
        <div key={col} className={styles.loadingColumn}>
          {Array.from({ length: Math.max(1, Math.ceil(loadingRows / cols)) }, (_, r) => (
            <div key={r} className={styles.loadingRow}>
              <Skeleton shape="rect" animation="pulse" height="var(--skeleton-cell)" width={BOOT_LABEL[(r + col) % BOOT_LABEL.length]} label="" />
              <Skeleton shape="rect" animation="pulse" height="var(--control-medium)" label="" />
            </div>
          ))}
        </div>
      ))}
    </div>
  ) : (
    <div className={styles.fields} inert={booting || undefined} aria-hidden={booting || undefined}>{children}</div>
  );

  return (
    <section {...inspect("FormPage")} ref={pageRef} className={styles.page} style={roomStyle} aria-label={label ?? "Form"}>
      {sticky && onStickyChange && <div ref={mark} className={styles.mark} aria-hidden="true" />}
      {/* The name and the save stay at the top: a child of the page, not of the fields under it. */}
      {header && <div className={[styles.head, sticky ? styles.stuck : ""].join(" ")}>{header}</div>}
      {/* How to fill the form in, so it stays under the name rather than scrolling away with the first group.
          Booting, the notice itself holds the space it will take — it is in the tree, out of sight and out of the
          reading order — and one block covers it, so the fields below do not move when the words arrive. */}
      {notice && (
        <div ref={noticeRef} className={[styles.notice, stickyNotice ? styles.stuckNotice : ""].join(" ")}>
          {booting ? (
            <div className={styles.noticeBoot}>
              <div className={styles.noticeGhost} inert aria-hidden="true">{notice}</div>
              <Skeleton shape="rect" animation="pulse" height="100%" label="" />
            </div>
          ) : notice}
        </div>
      )}
      {/* The page sets the columns once and the Form follows them unless it sets its own. A related list after the
          Form, a Section of a Table, keeps the full width of the fields' column. */}
      <FormLayoutContext.Provider value={{ columns: cols, loading: booting && loadingShape === "content" }}>
        {booting && <span className={styles.srOnly} role="status">Loading {label ?? "form"}</span>}
        {preview ? (
          // The fields and, beside them, what they make. The wrapper is the size container, since a box cannot
          // query itself: with room the preview stands at the end and stays in view while the fields scroll;
          // without it, it drops under the fields, in the order it is read.
          <div className={styles.body}>
            <div ref={splitRef} className={[styles.split, open ? "" : styles.closed].join(" ")}>
              <div className={styles.main}>{fields}</div>
              {/* A named region after the fields, so it is read after them and reachable by landmark. Not a live
                  region: it changes on every keystroke and would talk over the typing. Its Sections lay their rows
                  in one column and boot as bars with the page. Focusable only when it scrolls on its own, so the
                  keyboard can scroll it too. */}
              <section
                ref={previewRef} className={styles.preview} aria-label={previewLabel}
                tabIndex={previewScrolls && open ? 0 : undefined}
              >
                <FormLayoutContext.Provider value={{ columns: 1, loading: booting }}>
                  {/* Hide and show, drawn only when the screen holds whether the preview is open. Open, Hide sits at
                      the panel's top end. Closed, a wide page keeps a slim rail with an icon Button where the panel
                      was, and a narrow page a labelled Button where the preview stood; the stylesheet shows the one
                      that fits, so only one is ever in the reading order. */}
                  {toggleable && (
                    <div className={styles.panelBar}>
                      {open ? (
                        // An icon alone does not say what it is for, so a kit Tooltip says it, on the side away
                        // from the edge.
                        <Tooltip content={`Hide the ${previewLabel.toLowerCase()} and give the fields the full width`} position="left">
                          <Button
                            size="sm" emphasis="minimal" intent="neutral" iconOnly iconStart="right_panel_close"
                            aria-expanded aria-controls={contentId} onClick={() => turn(false)}
                          >Hide {previewLabel.toLowerCase()}</Button>
                        </Tooltip>
                      ) : (
                        <>
                          <span className={styles.showRail}>
                            <Tooltip content={`Show the ${previewLabel.toLowerCase()}: what these fields make, as you fill them in`} position="left">
                              <Button
                                size="sm" emphasis="minimal" intent="neutral" iconOnly iconStart="right_panel_open"
                                aria-expanded={false} aria-controls={contentId} onClick={() => turn(true)}
                              >Show {previewLabel.toLowerCase()}</Button>
                            </Tooltip>
                          </span>
                          <span className={styles.showRow}>
                            <Button
                              size="sm" emphasis="subtle" intent="neutral" iconStart="right_panel_open"
                              aria-expanded={false} aria-controls={contentId} onClick={() => turn(true)}
                            >Show {previewLabel.toLowerCase()}</Button>
                          </span>
                        </>
                      )}
                    </div>
                  )}
                  <div
                    id={contentId} className={styles.previewBody}
                    inert={booting || !open || undefined} aria-hidden={booting || !open || undefined}
                  >{preview}</div>
                </FormLayoutContext.Provider>
              </section>
            </div>
          </div>
        ) : fields}
      </FormLayoutContext.Provider>
    </section>
  );
}

// Plumbing for the preview column, not a kit piece. The preview stays in view under the compact header and the
// notice, so it needs two heights CSS cannot know: the notice's, which runs to as many lines as its words, and the
// scroll box's, which is what the preview may fill before it scrolls on its own. Both go onto the page as custom
// properties for the stylesheet. Measuring is not state the screen owns: it is only how the page draws.
function usePreviewRoom(on: boolean, stuckNotice: boolean) {
  const [noticeHeight, setNoticeHeight] = useState(0);
  const [view, setView] = useState(0);
  const [scrolls, setScrolls] = useState(false);
  const pageEl = useRef<HTMLElement | null>(null);
  const noticeEl = useRef<HTMLDivElement | null>(null);
  const previewEl = useRef<HTMLElement | null>(null);

  const page = useCallback((el: HTMLElement | null) => { pageEl.current = el; }, []);
  const notice = useCallback((el: HTMLDivElement | null) => { noticeEl.current = el; }, []);
  const preview = useCallback((el: HTMLElement | null) => { previewEl.current = el; }, []);

  useEffect(() => {
    if (!on || typeof ResizeObserver === "undefined") return;
    // The scroll box is the page around us (the AppShell page), not the window.
    let box: HTMLElement | null = pageEl.current?.parentElement ?? null;
    while (box) {
      const flow = getComputedStyle(box).overflowY;
      if (flow === "auto" || flow === "scroll") break;
      box = box.parentElement;
    }
    const measure = () => {
      setNoticeHeight(stuckNotice && noticeEl.current ? noticeEl.current.offsetHeight : 0);
      setView(box ? box.clientHeight : window.innerHeight);
      const p = previewEl.current;
      setScrolls(Boolean(p && p.scrollHeight > p.clientHeight + 1));
    };
    measure();
    const eye = new ResizeObserver(measure);
    [box, noticeEl.current, previewEl.current, previewEl.current?.firstElementChild].forEach((el) => { if (el) eye.observe(el); });
    window.addEventListener("resize", measure);
    return () => { eye.disconnect(); window.removeEventListener("resize", measure); };
  }, [on, stuckNotice]);

  const style = on
    ? ({ "--form-page-notice": `${noticeHeight}px`, ...(view ? { "--form-page-view": `${view}px` } : {}) } as CSSProperties)
    : undefined;
  return { pageRef: page, noticeRef: notice, previewRef: preview, roomStyle: style, previewScrolls: scrolls };
}

// Plumbing for Hide and Show, not a kit piece. The press goes to the screen, which owns the boolean; once the page
// has drawn the new state, focus lands on the Button that undoes it, so a keyboard user is not dropped onto the body
// when the Button they pressed goes away. Only a press moves focus: a screen that opens or closes the preview on its
// own leaves focus where it is.
function usePreviewTurn(open: boolean, contentId: string, onChange?: (open: boolean) => void) {
  const splitEl = useRef<HTMLDivElement | null>(null);
  const pressed = useRef(false);
  const splitRef = useCallback((el: HTMLDivElement | null) => { splitEl.current = el; }, []);
  const turn = useCallback((next: boolean) => { pressed.current = true; onChange?.(next); }, [onChange]);
  useEffect(() => {
    if (!pressed.current) return;
    pressed.current = false;
    // Only the preview's own Buttons: a folding Section in the fields carries aria-controls too.
    const buttons = Array.from(splitEl.current?.querySelectorAll<HTMLButtonElement>("button[aria-controls]") ?? [])
      .filter((b) => b.getAttribute("aria-controls") === contentId);
    // The one the stylesheet shows at this width.
    (buttons.find((b) => b.getClientRects().length > 0) ?? buttons[0])?.focus();
  }, [open, contentId]);
  return { splitRef, turn };
}
