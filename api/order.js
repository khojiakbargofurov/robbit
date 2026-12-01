// Vercel serverless funksiyasi: POST /api/order
const { handleOrder } = require("../lib/order.js");

module.exports = async (req, res) => {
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
