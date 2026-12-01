// FAQAT o'z serveringiz (VPS) yoki kompyuteringiz uchun: npm start
// Vercel bu faylni ishlatmaydi: u yerda sayt statik beriladi, buyurtmani api/order.js qabul qiladi.
// (Fayl ataylab "server.js" deb nomlanmagan: Vercel shunday nomli faylni butun sayt serveri deb o'ylab qoladi.)
// Tashqi kutubxona kerak emas, Node.js 20.6+ yetarli.
const http = require("http");
const fs = require("fs");
const path = require("path");
const { handleOrder } = require("./lib/order.js");

const PORT = process.env.PORT || 3000;
const STATIC = {
  "/": ["index.html", "text/html; charset=utf-8"],
  "/index.html": ["index.html", "text/html; charset=utf-8"],
  "/menu.js": ["menu.js", "text/javascript; charset=utf-8"]
};

function readBody(req, limit = 10 * 1024) {
  return new Promise((resolve, reject) => {
    let size = 0, chunks = [];
    req.on("data", c => {
      size += c.length;
      if (size > limit) { reject(new Error("too large")); req.destroy(); return; }
      chunks.push(c);
    });
    req.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
    req.on("error", reject);
  });
}

function send(res, status, json) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(json));
}

http.createServer(async (req, res) => {
  const url = new URL(req.url, "http://localhost");

  if (url.pathname === "/api/order") {
    if (req.method !== "POST") return send(res, 405, { ok: false, error: "Faqat POST" });
    let body;
    try { body = JSON.parse(await readBody(req)); } catch { return send(res, 400, { ok: false, error: "Noto‘g‘ri so‘rov" }); }
    const { status, json } = await handleOrder(body);
    return send(res, status, json);
  }

  const file = STATIC[url.pathname];
  if (req.method === "GET" && file) {
    return fs.readFile(path.join(__dirname, file[0]), (err, data) => {
      if (err) { res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" }); return res.end("Fayl o‘qilmadi"); }
      res.writeHead(200, { "Content-Type": file[1] });
      res.end(data);
    });
  }

  res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
  res.end("Topilmadi");
}).listen(PORT, () => console.log(`Robbit Burger: http://localhost:${PORT}`));
