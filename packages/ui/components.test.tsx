import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import {
  Button,
  DataTable,
  ErrorState,
  Field,
  Notification,
  Skeleton,
} from "./components";

describe("shared component foundations", () => {
  it("uses a non-submitting button by default and preserves disabled state", () => {
    const html = renderToStaticMarkup(<Button disabled>Save</Button>);
    expect(html).toContain('type="button"');
    expect(html).toContain('disabled=""');
  });

  it("associates form labels, help and errors without rendering injected HTML", () => {
    const html = renderToStaticMarkup(
      <Field
        id="email"
        label="Email"
        hint="Use a work address"
        error="<script>invalid</script>"
        type="email"
      />,
    );
    expect(html).toContain('for="email"');
    expect(html).toContain('aria-invalid="true"');
    expect(html).toContain('aria-describedby="email-hint email-error"');
    expect(html).toContain("&lt;script&gt;invalid&lt;/script&gt;");
  });

  it("exposes feedback with the appropriate live-region roles", () => {
    expect(
      renderToStaticMarkup(
        <ErrorState title="Unable to load">Try again.</ErrorState>,
      ),
    ).toContain('role="alert"');
    expect(renderToStaticMarkup(<Notification>Saved</Notification>)).toContain(
      'role="status"',
    );
    expect(
      renderToStaticMarkup(<Skeleton label="Loading records" />),
    ).toContain("Loading records");
  });

  it("keeps the caption and column headings inside a named, keyboard-scrollable region", () => {
    const html = renderToStaticMarkup(
      <DataTable caption="Sources">
        <thead>
          <tr>
            <th scope="col">Source</th>
          </tr>
        </thead>
      </DataTable>,
    );
    expect(html).toContain('tabindex="0" role="region" aria-label="Sources"');
    expect(html).toContain("<caption>Sources</caption>");
    expect(html).toContain('<th scope="col">Source</th>');
  });
});
