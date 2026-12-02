// Local preview: `npm run dev` then open http://localhost:3000
// With GROQ_API_KEY set, the assistant uses the real model.
// Without it, the assistant replies with a short demo answer so you can test the UI.
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import handler from "./api/chat.js";

const root = process.cwd();
const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".pdf": "application/pdf", ".png": "image/png", ".jpg": "image/jpeg", ".svg": "image/svg+xml" };

async function demoStream() {
  const text = "(Demo mode — set GROQ_API_KEY to get real answers.) Mohamed built Maktaba, a social reading platform with a RAG chatbot, and a fully local RAG system on space exploration reaching 100% Recall@5.";
  const enc = new TextEncoder();
  return new ReadableStream({
    async start(c) {
      for (const w of text.split(" ")) { c.enqueue(enc.encode(w + " ")); await new Promise(r => setTimeout(r, 25)); }
      c.close();
    },
  });
}

createServer(async (req, res) => {
  const url = new URL(req.url, "http://localhost");
  if (url.pathname === "/api/chat") {
    const body = await new Promise(r => { let b = ""; req.on("data", d => b += d); req.on("end", () => r(b)); });
    let response;
    if (!process.env.GROQ_API_KEY && req.method === "POST") {
      response = new Response(await demoStream(), { headers: { "content-type": "text/plain" } });
    } else {
      response = await handler(new Request(url, { method: req.method, headers: req.headers, body: req.method === "POST" ? body : undefined }));
    }
    res.writeHead(response.status, Object.fromEntries(response.headers));
    if (response.body) for await (const chunk of response.body) res.write(chunk);
    return res.end();
  }
  const path = normalize(join(root, url.pathname === "/" ? "index.html" : url.pathname));
  if (!path.startsWith(root)) { res.writeHead(403); return res.end(); }
  try {
    const data = await readFile(path);
    res.writeHead(200, { "content-type": types[extname(path)] || "application/octet-stream" });
    res.end(data);
  } catch { res.writeHead(404); res.end("Not found"); }
}).listen(3000, () => console.log("Portfolio running at http://localhost:3000"));
