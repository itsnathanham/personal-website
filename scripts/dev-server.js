/**
 * Local dev server: static site + /api/chat (no Vercel login required).
 * Create .env.local with: claudeapipersonalsite=your_anthropic_api_key
 */
const http = require("http");
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const PORT = Number(process.env.PORT) || 3000;

function loadEnvLocal() {
  const envPath = path.join(ROOT, ".env.local");
  if (!fs.existsSync(envPath)) return;
  const text = fs.readFileSync(envPath, "utf8");
  for (const line of text.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    let value = trimmed.slice(eq + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (!process.env[key]) process.env[key] = value;
  }
}

loadEnvLocal();

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".pdf": "application/pdf",
  ".ico": "image/x-icon",
  ".webp": "image/webp",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
};

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    req.on("data", (c) => chunks.push(c));
    req.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
    req.on("error", reject);
  });
}

function createResAdapter(res) {
  const adapter = {
    statusCode: 200,
    headers: {},
    headersSent: false,
    setHeader(k, v) {
      this.headers[k] = v;
    },
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(obj) {
      if (!res.headersSent) {
        res.writeHead(this.statusCode, {
          "Content-Type": "application/json",
          ...this.headers,
        });
      }
      res.end(JSON.stringify(obj));
    },
    flushHeaders() {
      if (res.headersSent) return;
      res.writeHead(this.statusCode, this.headers);
      this.headersSent = true;
    },
    write(chunk) {
      if (!res.headersSent) this.flushHeaders();
      res.write(chunk);
    },
    end(chunk) {
      if (!res.headersSent) this.flushHeaders();
      res.end(chunk);
    },
  };
  return adapter;
}

async function handleApi(req, res, name) {
  const handler = require(path.join(ROOT, "api", `${name}.js`));
  let body = undefined;
  if (req.method === "POST") {
    const raw = await readBody(req);
    try {
      body = raw ? JSON.parse(raw) : {};
    } catch {
      res.writeHead(400, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ error: "Invalid JSON body" }));
      return;
    }
  }
  await handler({ method: req.method, body }, createResAdapter(res));
}

function serveStatic(req, res) {
  let urlPath = decodeURIComponent((req.url || "/").split("?")[0]);
  if (urlPath === "/" || urlPath === "/growth" || urlPath === "/growth/") urlPath = "/index.html";
  if (urlPath === "/sofi" || urlPath === "/sofi/") urlPath = "/portfolio/sofi.html";
  const filePath = path.normalize(path.join(ROOT, urlPath));
  if (!filePath.startsWith(ROOT)) {
    res.writeHead(403);
    res.end("Forbidden");
    return;
  }
  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Not found");
      return;
    }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, { "Content-Type": MIME[ext] || "application/octet-stream" });
    res.end(data);
  });
}

const server = http.createServer(async (req, res) => {
  try {
    const urlPath = (req.url || "/").split("?")[0];
    if (urlPath === "/api/chat") {
      await handleApi(req, res, "chat");
      return;
    }
    if (urlPath === "/api/health") {
      await handleApi(req, res, "health");
      return;
    }
    serveStatic(req, res);
  } catch (err) {
    console.error(err);
    if (!res.headersSent) {
      res.writeHead(500, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ error: err.message || "Server error" }));
    }
  }
});

server.listen(PORT, () => {
  const hasKey = Boolean(process.env.claudeapipersonalsite);
  console.log(`\nLocal site:  http://localhost:${PORT}`);
  console.log(`Chat health: http://localhost:${PORT}/api/health`);
  if (hasKey) {
    console.log("API key: loaded from .env.local\n");
  } else {
    console.log("\nMissing API key. Create .env.local in the project root:\n");
    console.log("  claudeapipersonalsite=sk-ant-your-key-here\n");
    console.log("Then restart: npm run dev\n");
  }
});
