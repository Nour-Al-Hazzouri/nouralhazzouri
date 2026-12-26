import { renderToStaticMarkup } from "react-dom/server";
import { Chip } from "../../packages/ui/src/components/Chip";
import { ExpandableRow } from "../../packages/ui/src/components/ExpandableRow";
import { IndexPill } from "../../packages/ui/src/navigation/IndexPill";
import { MySitesPopover } from "../../packages/ui/src/navigation/MySitesPopover";

describe("UI primitives and navigation SSR", () => {
  it("Chip applies aria-current='page' when current is true", () => {
    const active = renderToStaticMarkup(
      <Chip href="/projects" current>
        Projects
      </Chip>,
    );
    const inactive = renderToStaticMarkup(<Chip href="/about">About</Chip>);

    expect(active).toContain('aria-current="page"');
    expect(inactive).not.toContain("aria-current");
  });

  it("ExpandableRow renders closed by default with + and hidden panel", () => {
    const html = renderToStaticMarkup(
      <ExpandableRow title="Details">
        <dl>
          <dt>Role</dt>
          <dd>Developer</dd>
        </dl>
      </ExpandableRow>,
    );

    expect(html).toContain('aria-expanded="false"');
    expect(html).toContain("aria-controls=");
    expect(html).toContain('hidden=""');
    expect(html).toContain("+");
  });

  it("ExpandableRow renders open with − when defaultOpen is true", () => {
    const html = renderToStaticMarkup(
      <ExpandableRow title="Details" defaultOpen>
        <p>Body</p>
      </ExpandableRow>,
    );

    expect(html).toContain('aria-expanded="true"');
    expect(html).not.toContain('hidden=""');
    expect(html).toContain("−");
  });

  it("MySitesPopover marks current site and hides panel when closed", () => {
    const html = renderToStaticMarkup(
      <MySitesPopover currentSite="web" open={false} onOpenChange={() => {}} />,
    );

    expect(html).toContain('aria-expanded="false"');
    expect(html).toContain('aria-current="page"');
    expect(html).toContain("opens a different site");
    expect(html).toContain('hidden=""');
  });

  it("IndexPill hides panel when closed and shows active section label", () => {
    const html = renderToStaticMarkup(
      <IndexPill
        sections={[{ id: "about", label: "About" }]}
        activeId="about"
        open={false}
        onOpenChange={() => {}}
      />,
    );

    expect(html).toContain('aria-expanded="false"');
    expect(html).toContain("About");
    expect(html).toContain('hidden=""');
  });
});
