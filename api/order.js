// Vercel serverless funksiyasi: POST /api/order
const { handleOrder } = require("../lib/order.js");

module.exports = async (req, res) => {
  // Tekshiruv uchun: brauzerda /api/order ni oching
  if (req.method === "GET") {
    return res.status(200).json({
      api: "ishlayapti",
      BOT_TOKEN: process.env.BOT_TOKEN ? "bor" : "YO‘Q — Vercel Environment Variables ga qo‘shing",
      ADMIN_CHAT_ID: process.env.ADMIN_CHAT_ID ? "bor" : "YO‘Q — Vercel Environment Variables ga qo‘shing"
    });
  }
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ ok: false, error: "Faqat POST" });
  }
  let body = req.body;
  if (typeof body === "string") {
    try { body = JSON.parse(body); } catch { body = null; }
  }
  const { status, json } = await handleOrder(body);
  res.status(status).json(json);
};
