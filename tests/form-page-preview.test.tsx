import { readFileSync } from "node:fs";
import { useContext, useState } from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { FormPage } from "@/patterns/FormPage/FormPage";
import { Form } from "@/ui/Form/Form";
import { FormLayoutContext } from "@/ui/Form/FormContext";
import { FormDisplay } from "@/ui/FormDisplay/FormDisplay";
import { Input } from "@/ui/Input/Input";
import { Section } from "@/ui/Section/Section";
import { Table } from "@/ui/Table/Table";
import { axeViolations } from "./axe";

// FormPage's preview: what the fields make, in a named region beside them, read after them, booting with the page.

const SECTIONS = [
  { title: "Method", collapsible: true, content: <Input label="Increase" name="step" defaultValue="3" /> },
];

const PREVIEW = (
  <>
    <Section title="Summary">
      <FormDisplay label="Increase" value="3% every year" />
      <FormDisplay label="Example price" value="$100.00 → $112.55" />
    </Section>
    <Section title="Price by period">
      <Table columns={[{ key: "period", header: "Period" }, { key: "price", header: "Price", numeric: true }]} rows={[{ id: "1", period: "1", price: "$100.00" }]} />
    </Section>
  </>
);

// Reads the columns the page hands down, the way a Form or a Section under it does.
function Columns({ id }: { id: string }) {
  const { columns } = useContext(FormLayoutContext);
  return <span data-testid={id}>{String(columns)}</span>;
}

describe("FormPage preview", () => {
  it("puts the preview in a region named Preview, after the fields in the reading order", () => {
    render(
      <FormPage label="Create rate ramp method" preview={PREVIEW}>
        <Form id="m" sections={SECTIONS} />
      </FormPage>,
    );
    const region = screen.getByRole("region", { name: /^Preview$/ });
    expect(region.tagName).toBe("SECTION");
    expect(region.textContent).toContain("$100.00 → $112.55");
    const field = screen.getByLabelText("Increase", { selector: "input" });
    // The field comes before the preview in the document, so it is read and tabbed to first.
    expect(field.compareDocumentPosition(region) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    // Not a live region: it changes with every keystroke.
    expect(region.getAttribute("aria-live")).toBeNull();
  });

  it("takes its name from previewLabel", () => {
    render(
      <FormPage label="Edit rate" preview={PREVIEW} previewLabel="Price schedule">
        <Form id="r" sections={SECTIONS} />
      </FormPage>,
    );
    expect(screen.getByRole("region", { name: "Price schedule" })).toBeTruthy();
  });

  it("draws no preview column when there is no preview", () => {
    const { container } = render(
      <FormPage label="Create account">
        <Form id="a" sections={SECTIONS} />
      </FormPage>,
    );
    expect(container.querySelector('[class*="preview"]')).toBeNull();
    expect(container.querySelector('[class*="split"]')).toBeNull();
  });

  it("drops the fields to one column beside a preview, unless the page sets its own", () => {
    const { unmount } = render(<FormPage preview={PREVIEW}><Columns id="c" /></FormPage>);
    expect(screen.getByTestId("c").textContent).toBe("1");
    unmount();
    const again = render(<FormPage preview={PREVIEW} columns={2}><Columns id="c" /></FormPage>);
    expect(screen.getByTestId("c").textContent).toBe("2");
    again.unmount();
    // Without a preview the default stays two.
    render(<FormPage><Columns id="c" /></FormPage>);
    expect(screen.getByTestId("c").textContent).toBe("2");
  });

  it("lays the preview's own Sections in one column, whatever the page's columns", () => {
    render(<FormPage preview={<Columns id="p" />} columns={3}><Columns id="f" /></FormPage>);
    expect(screen.getByTestId("f").textContent).toBe("3");
    expect(screen.getByTestId("p").textContent).toBe("1");
  });

  it("boots with the page: inert, hidden, and drawn as bars in its own Sections", () => {
    render(
      <FormPage label="Create rate ramp method" loading preview={PREVIEW}>
        <Form id="m" sections={SECTIONS} />
      </FormPage>,
    );
    expect(screen.queryByText("$100.00 → $112.55")).toBeNull();
    const region = screen.getByRole("region", { name: /^Preview$/ });
    const body = region.firstElementChild!;
    expect(body.hasAttribute("inert")).toBe(true);
    expect(body.getAttribute("aria-hidden")).toBe("true");
    expect(region.querySelectorAll('[aria-busy="true"]').length).toBeGreaterThan(0);
    // The page still says it is loading once.
    expect(screen.getAllByRole("status")).toHaveLength(1);
  });

  it("boots the preview in its Sections' shape with the rows fallback too", () => {
    render(
      <FormPage label="Create rate ramp method" loading loadingShape="rows" preview={PREVIEW}>
        <Form id="m" sections={SECTIONS} />
      </FormPage>,
    );
    const region = screen.getByRole("region", { name: /^Preview$/ });
    expect(region.querySelectorAll('[aria-busy="true"]').length).toBeGreaterThan(0);
    expect(screen.queryByText("3% every year")).toBeNull();
  });

  it("has no axe violations with a preview", async () => {
    const { container } = render(
      <FormPage label="Create rate ramp method" preview={PREVIEW}>
        <Form id="m" sections={SECTIONS} />
      </FormPage>,
    );
    expect(await axeViolations(container)).toEqual([]);
  });

  it("stands the preview beside the fields from 930px of page, with tokens only", () => {
    const css = readFileSync("src/patterns/FormPage/FormPage.module.css", "utf8");
    expect(css).toContain("@container (min-width: 930px)");
    expect(css).toMatch(/clamp\(var\(--layout-rail\), 33%, var\(--layout-column-max\)\)/);
    expect(css).not.toMatch(/#[0-9a-f]{3,8}\b/i);
  });
});

// The screen holds whether the preview is open, the way the contract asks.
function Toggling({ start = true }: { start?: boolean }) {
  const [open, setOpen] = useState(start);
  return (
    <FormPage label="Create rate ramp method" preview={PREVIEW} previewOpen={open} onPreviewOpenChange={setOpen}>
      <Form id="m" sections={SECTIONS} />
    </FormPage>
  );
}

describe("FormPage preview hide and show", () => {
  it("draws no Hide button unless the screen can say whether the preview is open", () => {
    render(<FormPage preview={PREVIEW}><Form id="m" sections={SECTIONS} /></FormPage>);
    expect(screen.queryByRole("button", { name: /hide preview/i })).toBeNull();
    expect(screen.queryByRole("button", { name: /show preview/i })).toBeNull();
  });

  it("hides the preview's content, offers Show where it was, and moves focus to it", () => {
    render(<Toggling />);
    const hide = screen.getByRole("button", { name: "Hide preview" });
    expect(hide.getAttribute("aria-expanded")).toBe("true");
    const content = document.getElementById(hide.getAttribute("aria-controls")!)!;
    expect(content.textContent).toContain("$100.00 → $112.55");
    expect(content.hasAttribute("inert")).toBe(false);

    hide.focus();
    fireEvent.click(hide);
    expect(content.hasAttribute("inert")).toBe(true);
    expect(content.getAttribute("aria-hidden")).toBe("true");
    expect(screen.queryByRole("button", { name: "Hide preview" })).toBeNull();
    // Two Show Buttons are drawn, the rail's and the narrow row's; the stylesheet shows the one that fits.
    const shows = screen.getAllByRole("button", { name: "Show preview", hidden: true });
    expect(shows).toHaveLength(2);
    for (const b of shows) {
      expect(b.getAttribute("aria-expanded")).toBe("false");
      expect(b.getAttribute("aria-controls")).toBe(content.id);
    }
    expect(shows).toContain(document.activeElement);
    expect(document.activeElement!.getAttribute("aria-controls")).toBe(content.id);
    // The region stays, named, holding the way back.
    expect(screen.getByRole("region", { name: /^Preview$/ })).toBeTruthy();
  });

  it("brings it back with Show, and focus goes to Hide", () => {
    render(<Toggling start={false} />);
    fireEvent.click(screen.getAllByRole("button", { name: "Show preview" })[0]);
    const hide = screen.getByRole("button", { name: "Hide preview" });
    expect(document.activeElement).toBe(hide);
    expect(document.getElementById(hide.getAttribute("aria-controls")!)!.hasAttribute("inert")).toBe(false);
  });

  it("closed by the screen, it moves no focus", () => {
    const { rerender } = render(
      <FormPage preview={PREVIEW} previewOpen onPreviewOpenChange={() => {}}><Input label="Name" name="n" /></FormPage>,
    );
    const name = screen.getByLabelText("Name", { selector: "input" });
    name.focus();
    rerender(<FormPage preview={PREVIEW} previewOpen={false} onPreviewOpenChange={() => {}}><Input label="Name" name="n" /></FormPage>);
    expect(document.activeElement).toBe(name);
  });

  it("names its Buttons after previewLabel", () => {
    render(
      <FormPage preview={PREVIEW} previewLabel="Price schedule" previewOpen onPreviewOpenChange={() => {}}>
        <Form id="r" sections={SECTIONS} />
      </FormPage>,
    );
    expect(screen.getByRole("button", { name: "Hide price schedule" })).toBeTruthy();
  });

  it("has no axe violations, open or closed", async () => {
    const { container, unmount } = render(<Toggling />);
    expect(await axeViolations(container)).toEqual([]);
    unmount();
    const closed = render(<Toggling start={false} />);
    expect(await axeViolations(closed.container)).toEqual([]);
  });

  it("slides with the kit's page motion and skips it with reduced motion", () => {
    const css = readFileSync("src/patterns/FormPage/FormPage.module.css", "utf8");
    expect(css).toContain("transition: grid-template-columns var(--motion-page-duration) var(--motion-page-easing)");
    expect(css).toMatch(/prefers-reduced-motion: reduce[\s\S]*transition: none/);
    expect(css).toMatch(/\.split\.closed \{ grid-template-columns: minmax\(0, 1fr\) var\(--control-small\); \}/);
  });

  it("says what the icon Buttons are for in a kit Tooltip", () => {
    render(<Toggling />);
    const hide = screen.getByRole("button", { name: "Hide preview" });
    const tip = document.getElementById(hide.getAttribute("aria-describedby")!.split(" ")[0])!;
    expect(tip.textContent).toBe("Hide the preview and give the fields the full width");
    fireEvent.click(hide);
    const show = screen.getAllByRole("button", { name: "Show preview", hidden: true }).find((b) => b.hasAttribute("aria-describedby"))!;
    expect(document.getElementById(show.getAttribute("aria-describedby")!.split(" ")[0])!.textContent)
      .toBe("Show the preview: what these fields make, as you fill them in");
  });

  it("opened by the screen, say on the first field filled in, it moves no focus", () => {
    const { rerender } = render(
      <FormPage preview={PREVIEW} previewOpen={false} onPreviewOpenChange={() => {}}><Input label="Name" name="n" /></FormPage>,
    );
    const name = screen.getByLabelText("Name", { selector: "input" });
    name.focus();
    rerender(<FormPage preview={PREVIEW} previewOpen onPreviewOpenChange={() => {}}><Input label="Name" name="n" /></FormPage>);
    expect(document.activeElement).toBe(name);
    expect(screen.getByRole("button", { name: "Hide preview" })).toBeTruthy();
  });

  it("leaves room for a Button's whole focus ring at the preview's edge", () => {
    const css = readFileSync("src/patterns/FormPage/FormPage.module.css", "utf8");
    expect(css).toContain("--preview-ring: calc(var(--focus-offset) + var(--border-width-medium));");
    expect(css).toContain("padding: var(--preview-ring); margin: calc(-1 * var(--preview-ring));");
  });
});
