const http = require("http");
const fs = require("fs");
const path = require("path");

const ROOT = __dirname;
const HOST = "127.0.0.1";
const PORT = 5500;

const CONTENT_TYPES = new Map([
  [".html", "text/html; charset=utf-8"],
  [".js", "text/javascript; charset=utf-8"],
  [".css", "text/css; charset=utf-8"],
  [".json", "application/json; charset=utf-8"],
  [".png", "image/png"],
  [".jpg", "image/jpeg"],
  [".jpeg", "image/jpeg"],
  [".svg", "image/svg+xml"],
  [".ico", "image/x-icon"],
]);

function safePath(urlPath) {
  const decoded = decodeURIComponent(urlPath.split("?", 1)[0]);
  const rel = decoded === "/" ? "/index.html" : decoded;
  const joined = path.join(ROOT, rel);
  const normalized = path.normalize(joined);
  return normalized.startsWith(ROOT) ? normalized : null;
}

const server = http.createServer((req, res) => {
  const filename = safePath(req.url || "/");
  if (!filename) {
    res.writeHead(400);
    return res.end("Bad request");
  }

  fs.readFile(filename, (err, data) => {
    if (err) {
      res.writeHead(404);
      return res.end("Not found");
    }
    const ext = path.extname(filename).toLowerCase();
    res.writeHead(200, { "Content-Type": CONTENT_TYPES.get(ext) || "application/octet-stream" });
    res.end(data);
  });
});

server.listen(PORT, HOST, () => {
  console.log(`Frontend running at http://${HOST}:${PORT}`);
});

