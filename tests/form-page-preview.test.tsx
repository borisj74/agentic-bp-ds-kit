import { readFileSync } from "node:fs";
import { useContext } from "react";
import { render, screen } from "@testing-library/react";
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
  { title: "Method", content: <Input label="Increase" name="step" defaultValue="3" /> },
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
