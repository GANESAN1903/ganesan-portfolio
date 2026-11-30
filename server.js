const http = require("http");
const fs = require("fs");
const path = require("path");
const { readJson, writeJson } = require("./lib/jsonStore");

const PORT = process.env.PORT || 3000;
const PUBLIC_DIR = path.join(__dirname, "public");
const PROFILE_PATH = path.join(__dirname, "data", "profile.json");
const MESSAGES_PATH = path.join(__dirname, "data", "messages.json");

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".ico": "image/x-icon"
};

function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(payload, null, 2));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk;
      if (body.length > 1e6) {
        reject(new Error("Payload too large"));
      }
    });
    req.on("end", () => resolve(body));
    req.on("error", reject);
  });
}

const server = http.createServer(async (req, res) => {
  const reqPath = req.url.split("?")[0];

  if (reqPath === "/api/profile" && req.method === "GET") {
    try {
      const profile = await readJson(PROFILE_PATH);
      sendJson(res, 200, profile);
    } catch {
      sendJson(res, 500, { error: "Failed to load profile data" });
    }
    return;
  }

  if (reqPath === "/api/messages" && req.method === "GET") {
    try {
      const messages = await readJson(MESSAGES_PATH);
      sendJson(res, 200, messages);
    } catch {
      sendJson(res, 500, { error: "Failed to load messages" });
    }
    return;
  }

  if (reqPath === "/api/messages" && req.method === "POST") {
    try {
      const raw = await readBody(req);
      const parsed = JSON.parse(raw || "{}");
      const messages = await readJson(MESSAGES_PATH);
      const entry = {
        id: Date.now(),
        name: String(parsed.name || "").trim(),
        email: String(parsed.email || "").trim(),
        message: String(parsed.message || "").trim(),
        createdAt: new Date().toISOString()
      };
      messages.push(entry);
      await writeJson(MESSAGES_PATH, messages);
      sendJson(res, 201, entry);
    } catch {
      sendJson(res, 400, { error: "Invalid message payload" });
    }
    return;
  }

  const safePath = reqPath === "/" ? "index.html" : reqPath.replace(/^\/+/, "");
  const filePath = path.join(PUBLIC_DIR, safePath);

  if (!filePath.startsWith(PUBLIC_DIR)) {
    res.writeHead(403, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Forbidden");
    return;
  }

  fs.readFile(filePath, (err, content) => {
    if (err) {
      res.writeHead(err.code === "ENOENT" ? 404 : 500, {
        "Content-Type": "text/plain; charset=utf-8"
      });
      res.end(err.code === "ENOENT" ? "Not Found" : "Internal Server Error");
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, { "Content-Type": MIME_TYPES[ext] || "application/octet-stream" });
    res.end(content);
  });
});

server.listen(PORT, () => {
  console.log(`GANESAN R portfolio running at http://localhost:${PORT}`);
});
