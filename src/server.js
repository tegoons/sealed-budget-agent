// Zero-dependency demo server. Run: node src/server.js  (PORT env, default 3000)
// Analytics here count anonymous local sessions for demo proof ONLY.
// They are not DIDs and must never be reported as T3 traction.
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { randomUUID } from "node:crypto";
import { createBackend } from "./t3-adapter.js";

const { mode, vault } = createBackend();
const stats = { sessions: new Set(), sealed: 0, questions: 0 };
const json = (res, code, obj) => { res.writeHead(code, { "content-type": "application/json" }); res.end(JSON.stringify(obj)); };
const body = (req) => new Promise((ok, bad) => { let d = ""; req.on("data", (c) => (d += c)); req.on("end", () => { try { ok(d ? JSON.parse(d) : {}); } catch (e) { bad(e); } }); });

export const server = createServer(async (req, res) => {
  try {
    const url = new URL(req.url, "http://localhost");
    if (req.method === "GET" && url.pathname === "/") {
      res.writeHead(200, { "content-type": "text/html" });
      return res.end(await readFile(new URL("../public/index.html", import.meta.url)));
    }
    if (req.method === "GET" && url.pathname === "/api/health") return json(res, 200, { ok: true, mode });
    if (req.method === "GET" && url.pathname === "/api/stats")
      return json(res, 200, { mode, uniqueLocalSessions: stats.sessions.size, profilesSealed: stats.sealed, questionsAnswered: stats.questions, note: "local demo sessions, NOT T3 DIDs" });
    if (req.method === "POST" && url.pathname === "/api/session") {
      const id = randomUUID(); stats.sessions.add(id); return json(res, 200, { sessionId: id });
    }
    if (req.method === "POST" && url.pathname === "/api/seal") {
      const { sessionId, profile } = await body(req);
      if (!stats.sessions.has(sessionId)) return json(res, 401, { error: "unknown session" });
      vault.seal(sessionId, profile); stats.sealed++; return json(res, 200, { sealed: true });
    }
    if (req.method === "POST" && url.pathname === "/api/ask") {
      const { sessionId, question } = await body(req);
      if (!stats.sessions.has(sessionId)) return json(res, 401, { error: "unknown session" });
      const out = vault.ask(sessionId, question); stats.questions++; return json(res, 200, out);
    }
    return json(res, 404, { error: "not found" });
  } catch (e) { return json(res, 400, { error: String(e.message || e) }); }
});

if (import.meta.url === `file://${process.argv[1]}`) {
  const port = Number(process.env.PORT || 3000);
  server.listen(port, () => console.log(`Sealed Budget Agent (${mode}) at http://localhost:${port}`));
}
