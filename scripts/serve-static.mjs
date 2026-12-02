import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { resolve, extname, sep } from "node:path";
import { gzipSync } from "node:zlib";
const root = resolve("dist"),
  port = Number(process.env.PORT || 4173),
  base = (process.env.VITE_BASE_PATH || "/").replace(/\/$/, "");
createServer(async (req, res) => {
  let path;
  try {
    path = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
  } catch {
    res.writeHead(400).end();
    return;
  }
  if (base && !path.startsWith(base + "/")) {
    res.writeHead(404).end();
    return;
  }
  let file = resolve(root, "." + path.slice(base.length));
  if (file !== root && !file.startsWith(root + sep)) {
    res.writeHead(403).end();
    return;
  }
  try {
    if ((await stat(file)).isDirectory()) {
      if (!path.endsWith("/")) {
        res.writeHead(301, { Location: path + "/" }).end();
        return;
      }
      file = resolve(file, "index.html");
    }
    let body = await readFile(file);
    const ext = extname(file);
    const headers = {
      "Content-Type":
        {
          ".html": "text/html; charset=utf-8",
          ".js": "application/javascript",
          ".css": "text/css",
          ".xml": "application/xml",
          ".json": "application/json",
          ".txt": "text/plain",
          ".webp": "image/webp",
          ".avif": "image/avif",
          ".woff2": "font/woff2",
          ".svg": "image/svg+xml",
        }[ext] || "application/octet-stream",
      "Cache-Control": /\/(assets|media)\//.test(path)
        ? "public, max-age=31536000, immutable"
        : "no-cache",
      Vary: "Accept-Encoding",
    };
    if (
      /gzip/.test(req.headers["accept-encoding"] || "") &&
      [".html", ".js", ".css", ".xml", ".json", ".txt"].includes(ext)
    ) {
      body = gzipSync(body);
      headers["Content-Encoding"] = "gzip";
    }
    res.writeHead(200, headers).end(body);
  } catch {
    res
      .writeHead(404, { "Content-Type": "text/html; charset=utf-8" })
      .end(await readFile(resolve(root, "404.html")));
  }
}).listen(port, "127.0.0.1", () =>
  console.log(`Static HTML at http://127.0.0.1:${port}${base}/`),
);
