const http = require("http");

const DEFAULT_STATIC_USER = "admin";
const DEFAULT_STATIC_PASS = "1234";

function sendJson(res, statusCode, payload) {
  const body = Buffer.from(JSON.stringify(payload), "utf8");
  res.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
    "Content-Length": body.length,
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
  });
  res.end(body);
}

function sendNoContent(res, statusCode = 204) {
  res.writeHead(statusCode, {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
  });
  res.end();
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    req.on("data", (chunk) => chunks.push(chunk));
    req.on("end", () => resolve(Buffer.concat(chunks)));
    req.on("error", reject);
  });
}

function createServer({ staticUser = DEFAULT_STATIC_USER, staticPass = DEFAULT_STATIC_PASS } = {}) {
  return http.createServer(async (req, res) => {
    if (req.method === "OPTIONS") {
      return sendNoContent(res);
    }

    if (req.method !== "POST" || req.url !== "/login") {
      return sendJson(res, 404, { error: "Not found" });
    }

    const contentType = (req.headers["content-type"] || "").split(";", 1)[0].trim().toLowerCase();
    if (contentType !== "application/json") {
      return sendJson(res, 400, { error: "Unsupported Content-Type (use application/json)" });
    }

    let raw;
    try {
      raw = await readBody(req);
    } catch {
      return sendJson(res, 400, { error: "Invalid request body" });
    }

    if (!raw.length) {
      return sendJson(res, 400, { error: "Request body is required" });
    }

    let data;
    try {
      data = JSON.parse(raw.toString("utf8"));
    } catch {
      return sendJson(res, 400, { error: "Invalid JSON body" });
    }

    if (!data || typeof data !== "object" || Array.isArray(data)) {
      return sendJson(res, 400, { error: "JSON body must be an object" });
    }

    const { username, password } = data;
    if (typeof username !== "string" || typeof password !== "string" || !username || !password) {
      return sendJson(res, 400, { error: "Fields 'username' and 'password' are required" });
    }

    if (username !== staticUser || password !== staticPass) {
      return sendJson(res, 401, { error: "Invalid credentials" });
    }

    return sendJson(res, 200, { message: "Login OK" });
  });
}

module.exports = { createServer };

