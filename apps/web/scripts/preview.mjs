import process from "node:process";
import { createReadStream } from "node:fs";
import { readFile, stat } from "node:fs/promises";
import { createServer } from "node:http";
import { extname, resolve, sep } from "node:path";
import { fileURLToPath, URL } from "node:url";

const root = fileURLToPath(new URL("../out", import.meta.url));
const headerFile = await readFile(resolve(root, "_headers"), "utf8");
function headerRules(path) {
  const section = headerFile
    .trim()
    .split(/\r?\n\r?\n/)
    .map((block) => block.split(/\r?\n/))
    .find(([route]) => route === path);
  return Object.fromEntries(
    (section?.slice(1) ?? []).map((line) => {
      const colon = line.indexOf(":");
      return [line.slice(0, colon).trim(), line.slice(colon + 1).trim()];
    }),
  );
}

const headers = headerRules("/*");
const staticHeaders = headerRules("/_next/static/*");
const port = Number(process.env.PORT ?? "4173");
const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".woff2": "font/woff2",
  ".png": "image/png",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
};

createServer(async (request, response) => {
  if (request.method !== "GET" && request.method !== "HEAD") {
    response.writeHead(405, { ...headers, Allow: "GET, HEAD" }).end();
    return;
  }

  let file = resolve(root, "404.html");
  let status = 404;
  try {
    const url = new URL(request.url, "http://localhost");
    const pathname = decodeURIComponent(url.pathname);
    const candidate = resolve(
      root,
      `.${pathname.endsWith("/") ? pathname + "index.html" : pathname}`,
    );
    if (
      candidate.startsWith(root + sep) &&
      ![
        resolve(root, "_headers"),
        file,
        resolve(root, "404/index.html"),
      ].includes(candidate) &&
      Object.hasOwn(types, extname(candidate)) &&
      (await stat(candidate)).isFile()
    ) {
      file = candidate;
      status = 200;
    } else if (pathname === "/docs") {
      response.writeHead(308, { ...headers, Location: "/docs/" }).end();
      return;
    }
  } catch {
    // Send the same generic 404 for missing or malformed paths.
  }

  response.writeHead(status, {
    ...headers,
    "Cache-Control": "no-cache",
    ...(status === 200 && file.startsWith(resolve(root, "_next/static") + sep)
      ? staticHeaders
      : {}),
    "Content-Type": types[extname(file)],
  });
  if (request.method === "HEAD") response.end();
  else
    createReadStream(file)
      .on("error", () => response.destroy())
      .pipe(response);
}).listen(port, "127.0.0.1", () => {
  process.stdout.write(`LEADORA preview: http://127.0.0.1:${port}/\n`);
});
