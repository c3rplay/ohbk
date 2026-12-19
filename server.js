import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.join(__dirname, "docs");
const BASE = "/ohbk";
const PORT = Number(process.env.PORT) || 4173;
const HOST = process.env.HOST || "0.0.0.0";

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".json": "application/json; charset=utf-8",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".mp3": "audio/mpeg",
  ".wav": "audio/wav",
  ".txt": "text/plain; charset=utf-8",
  ".map": "application/json; charset=utf-8",
};

function safeJoin(root, requestPath) {
  const decoded = decodeURIComponent(requestPath.split("?")[0]);
  const normalized = path.normalize(decoded).replace(/^(\.\.[/\\])+/, "");
  const resolved = path.join(root, normalized);
  if (!resolved.startsWith(root)) return null;
  return resolved;
}

function send(res, status, headers, body) {
  res.writeHead(status, headers);
  res.end(body);
}

function originFrom(req) {
  const proto = req.headers["x-forwarded-proto"] || "http";
  const host = req.headers["x-forwarded-host"] || req.headers.host || `localhost:${PORT}`;
  return `${proto}://${host}`;
}

function serveHtml(req, res, filePath) {
  const origin = originFrom(req);
  let html = fs.readFileSync(filePath, "utf8");
  html = html.replaceAll("{{ORIGIN}}", origin);
  const body = Buffer.from(html);
  send(res, 200, {
    "Content-Type": "text/html; charset=utf-8",
    "Content-Length": body.length,
    "Cache-Control": "no-cache",
  }, req.method === "HEAD" ? undefined : body);
}

function parseRange(rangeHeader, size) {
  if (!rangeHeader) return { type: "full" };
  const match = /^bytes=(\d*)-(\d*)$/.exec(rangeHeader.trim());
  if (!match) return { type: "unsatisfiable" };

  const startRaw = match[1];
  const endRaw = match[2];
  if (startRaw === "" && endRaw === "") return { type: "unsatisfiable" };

  let start;
  let end;

  if (startRaw === "") {
    const suffix = Number(endRaw);
    if (!Number.isFinite(suffix) || suffix <= 0) return { type: "unsatisfiable" };
    start = Math.max(size - suffix, 0);
    end = size - 1;
  } else {
    start = Number(startRaw);
    end = endRaw === "" ? size - 1 : Number(endRaw);
    if (!Number.isFinite(start) || !Number.isFinite(end)) return { type: "unsatisfiable" };
    if (end >= size) end = size - 1;
  }

  if (start < 0 || start >= size || start > end) return { type: "unsatisfiable" };
  return { type: "partial", start, end };
}

function serveFile(req, res, filePath, stat) {
  const ext = path.extname(filePath).toLowerCase();
  const type = MIME[ext] || "application/octet-stream";
  const isAudio = ext === ".mp3" || ext === ".wav";
  const size = stat.size;

  const headers = {
    "Content-Type": type,
    "Accept-Ranges": "bytes",
    "X-Content-Type-Options": "nosniff",
    "Cache-Control": isAudio ? "public, max-age=86400" : "public, max-age=3600",
  };

  if (isAudio) {
    headers["Content-Disposition"] = "inline";
  }

  const range = parseRange(req.headers.range, size);

  if (range.type === "unsatisfiable") {
    send(res, 416, {
      ...headers,
      "Content-Range": `bytes */${size}`,
      "Content-Length": 0,
    });
    return;
  }

  if (range.type === "full") {
    res.writeHead(200, { ...headers, "Content-Length": size });
    if (req.method === "HEAD") {
      res.end();
      return;
    }
    fs.createReadStream(filePath).pipe(res);
    return;
  }

  const { start, end } = range;
  const chunkSize = end - start + 1;
  res.writeHead(206, {
    ...headers,
    "Content-Range": `bytes ${start}-${end}/${size}`,
    "Content-Length": chunkSize,
  });
  if (req.method === "HEAD") {
    res.end();
    return;
  }
  fs.createReadStream(filePath, { start, end }).pipe(res);
}

const server = http.createServer((req, res) => {
  if (req.method !== "GET" && req.method !== "HEAD") {
    send(res, 405, { Allow: "GET, HEAD", "Content-Length": 0 });
    return;
  }

  const urlPath = (req.url || "/").split("?")[0];
  if (urlPath === "/" || urlPath === BASE) {
    res.writeHead(302, { Location: `${BASE}/`, "Content-Length": 0 });
    res.end();
    return;
  }
  const stripped = urlPath.startsWith(`${BASE}/`)
    ? urlPath.slice(BASE.length)
    : urlPath;
  let filePath = safeJoin(DIST, stripped === "/" ? "/index.html" : stripped);
  if (!filePath) {
    send(res, 400, { "Content-Type": "text/plain; charset=utf-8" }, "Bad request");
    return;
  }

  fs.stat(filePath, (err, stat) => {
    if (!err && stat.isDirectory()) {
      filePath = path.join(filePath, "index.html");
    }

    fs.stat(filePath, (fileErr, fileStat) => {
      if (fileErr || !fileStat.isFile()) {
        const fallback = path.join(DIST, "index.html");
        if (fs.existsSync(fallback) && !path.extname(urlPath)) {
          serveHtml(req, res, fallback);
          return;
        }
        send(res, 404, { "Content-Type": "text/plain; charset=utf-8" }, "Not found");
        return;
      }

      if (path.extname(filePath).toLowerCase() === ".html") {
        serveHtml(req, res, filePath);
        return;
      }

      serveFile(req, res, filePath, fileStat);
    });
  });
});

if (!fs.existsSync(DIST)) {
  console.error("Missing docs/. Run npm run build first.");
  process.exit(1);
}

server.listen(PORT, HOST, () => {
  console.log(`C3RPLAY · OHBK écoute privée → http://127.0.0.1:${PORT}`);
});
