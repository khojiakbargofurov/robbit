/*
 * Buyurtmani tekshiradi, narxni menu.js bo'yicha qayta hisoblaydi
 * va Telegram botga yuboradi.
 *
 * Kerakli muhit o'zgaruvchilari:
 *   BOT_TOKEN      — @BotFather bergan token
 *   ADMIN_CHAT_ID  — buyurtmalar keladigan chat (sizning ID yoki guruh ID, masalan -1001234567890)
 *   TELEGRAM_API   — (ixtiyoriy) faqat sinov uchun, odatda https://api.telegram.org
 */
const MENU = require("../menu.js");

const byId = Object.fromEntries(MENU.products.map(p => [p.id, p]));
const fmt = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " so‘m";
const esc = s => String(s).replace(/[&<>]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
const str = (v, max) => (typeof v === "string" ? v.trim().slice(0, max) : "");

function validate(body) {
  if (!body || typeof body !== "object") return { error: "Noto‘g‘ri so‘rov" };

  const items = Array.isArray(body.items) ? body.items : [];
  if (!items.length || items.length > 50) return { error: "Savatcha bo‘sh" };
  const lines = [];
  for (const it of items) {
    const p = byId[it && it.id];
    const qty = Number(it && it.qty);
    if (!p || !Number.isInteger(qty) || qty < 1 || qty > 50) return { error: "Mahsulot topilmadi yoki soni noto‘g‘ri" };
    lines.push({ name: p.name, qty, sum: p.price * qty });
  }

  const name = str(body.name, 60);
  const phone = str(body.phone, 30);
  const type = body.type === "pickup" ? "pickup" : "delivery";
  const address = str(body.address, 200);
  const note = str(body.note, 300);

  if (name.length < 2) return { error: "Ismingizni yozing" };
  const digits = phone.replace(/\D/g, "");
  if (digits.length < 9 || digits.length > 15) return { error: "Telefon raqamini to‘liq yozing" };
  if (type === "delivery" && address.length < 4) return { error: "Manzilni yozing" };

  const goods = lines.reduce((a, l) => a + l.sum, 0);
  const fee = type === "delivery" ? (MENU.deliveryFee || 0) : 0;
  return { order: { lines, name, phone, type, address, note, goods, fee, total: goods + fee } };
}

function orderNumber() {
  // masalan: 4827 — kunlik takrorlanishi mumkin, lekin oshxona uchun qulay
  return String(Math.floor(1000 + Math.random() * 9000));
}

function formatMessage(o, no) {
  const time = new Date().toLocaleString("uz-UZ", { timeZone: "Asia/Tashkent", hour: "2-digit", minute: "2-digit", day: "2-digit", month: "2-digit" });
  return [
    `🍔 <b>Yangi buyurtma #${no}</b>`,
    "",
    ...o.lines.map(l => `• ${esc(l.name)} × ${l.qty} = ${fmt(l.sum)}`),
    ...(o.fee ? [`• Yetkazib berish = ${fmt(o.fee)}`] : []),
    "",
    `<b>Jami: ${fmt(o.total)}</b>`,
    "",
    `👤 ${esc(o.name)}`,
    `📞 ${esc(o.phone)}`,
    o.type === "delivery" ? `🚚 Yetkazib berish\n📍 ${esc(o.address)}` : "🏃 O‘zi olib ketadi",
    ...(o.note ? [`💬 ${esc(o.note)}`] : []),
    "",
    `🕒 ${time}`
  ].join("\n");
}

async function sendToTelegram(text) {
  const token = process.env.BOT_TOKEN;
  const chatId = process.env.ADMIN_CHAT_ID;
  if (!token || !chatId) throw new Error("BOT_TOKEN yoki ADMIN_CHAT_ID sozlanmagan");
  const api = process.env.TELEGRAM_API || "https://api.telegram.org";
  const r = await fetch(`${api}/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: chatId, text, parse_mode: "HTML", disable_web_page_preview: true })
  });
  const data = await r.json().catch(() => ({}));
  if (!r.ok || !data.ok) throw new Error("Telegram xatosi: " + (data.description || r.status));
}

/** @returns {Promise<{status:number, json:object}>} */
async function handleOrder(body) {
  // Bot-spam uchun yashirin maydon: odam uni ko'rmaydi va to'ldirmaydi
  if (body && body.website) return { status: 200, json: { ok: true, orderNo: orderNumber() } };

  const { error, order } = validate(body);
  if (error) return { status: 400, json: { ok: false, error } };

  const no = orderNumber();
  try {
    await sendToTelegram(formatMessage(order, no));
  } catch (e) {
    console.error("[order]", e.message);
    return { status: 502, json: { ok: false, error: "Buyurtmani yuborib bo‘lmadi" } };
  }
  return { status: 200, json: { ok: true, orderNo: no, total: order.total } };
}

module.exports = { handleOrder, validate, formatMessage };
