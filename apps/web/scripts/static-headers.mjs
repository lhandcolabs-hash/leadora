import { URL } from "node:url";
import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";

const out = new URL("../out/", import.meta.url);
const theme = await readFile(new URL("theme.js", out), "utf8");
if (/<\/script/i.test(theme))
  throw new Error("Unexpected script terminator in theme bootstrap");
const themeHash = createHash("sha256").update(theme).digest("base64");

const chunkDirectory = new URL("_next/static/leadora/", out);
await mkdir(chunkDirectory, { recursive: true });

// Keep the exporter’s hydration order while serving Next's inline scripts as
// same-origin files. Adjacent scripts can share a single request.
for (const file of [
  "index.html",
  "docs/index.html",
  "404.html",
  "404/index.html",
]) {
  const url = new URL(file, out);
  const html = await readFile(url, "utf8");
  // These routes use native disclosures and the shared theme/navigation script.
  // The docs route still hydrates its React tabs and dialog.
  if (file !== "docs/index.html") {
    const stylesheet = html.match(
      /<link rel="stylesheet" href="(\/_next\/[^"]+\.css)"/,
    )?.[1];
    if (!stylesheet) throw new Error(`Missing stylesheet in ${file}`);
    const css = await readFile(new URL(`.${stylesheet}`, out), "utf8");
    const font = css.match(
      /\.\.\/media\/(outfit-latin-wght-normal\.[\w-]+\.woff2)/,
    )?.[1];
    if (!font)
      throw new Error(`Missing the approved Outfit Latin font in ${file}`);

    const staticHtml = html
      .replace(/<link\b[^>]*\bas="script"[^>]*>/g, "")
      .replace(/<script(?: id="_R_")?>[\s\S]*?<\/script>/g, "")
      .replace(/<script src="\/_next\/[^"]+"[^>]*><\/script>/g, "")
      .replace('<script src="/theme.js"></script>', "")
      .replace(
        "<head>",
        () =>
          `<head><link rel="preload" as="font" type="font/woff2" crossorigin href="/_next/static/media/${font}"><script>${theme}</script>`,
      );
    if ([...staticHtml.matchAll(/<script\b/g)].length !== 1) {
      throw new Error(`Unexpected script in static-only route ${file}`);
    }
    await writeFile(url, staticHtml);
    continue;
  }
  const pattern = /(?:<script(?: id="_R_")?>[\s\S]*?<\/script>)+/g;
  const chunks = new Map();
  const secured = html.replace(pattern, (group) => {
    const scripts = [
      ...group.matchAll(/<script(?: id="(_R_)")?>([\s\S]*?)<\/script>/g),
    ];
    const code = scripts.map(([, , body]) => body).join("\n;\n");
    const id = scripts[0][1] ? ' id="_R_"' : "";
    const hash = createHash("sha256").update(code).digest("hex");
    const name = `${hash}.js`;
    chunks.set(name, code);
    return `<script${id} src="/_next/static/leadora/${name}"></script>`;
  });
  // Fail closed if the framework adds inline assets the export step cannot handle.
  if (
    [...secured.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)].some(
      ([, attrs, body]) => !/\bsrc\s*=/i.test(attrs) || body.trim(),
    )
  ) {
    throw new Error(`Unrecognized inline script in ${file}`);
  }
  for (const [name, code] of chunks) {
    await writeFile(new URL(name, chunkDirectory), code);
  }
  await writeFile(url, secured);
}

const csp = [
  "default-src 'none'",
  `script-src 'self' 'sha256-${themeHash}'`,
  "style-src 'self'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self'",
  "base-uri 'none'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "object-src 'none'",
].join("; ");

const rules = [
  `Content-Security-Policy: ${csp}`,
  "X-Content-Type-Options: nosniff",
  "Referrer-Policy: no-referrer",
  "Permissions-Policy: camera=(), geolocation=(), microphone=()",
  "X-Frame-Options: DENY",
  "Strict-Transport-Security: max-age=31536000",
];

await writeFile(
  new URL("_headers", out),
  `/*\n  ${rules.join("\n  ")}\n\n/_next/static/*\n  Cache-Control: public, max-age=31536000, immutable\n`,
);
