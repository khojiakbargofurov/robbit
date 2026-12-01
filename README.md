# Robbit Burger: online menyu

iOS uslubidagi online menyu. Mijoz savatchani to'ldirib "Buyurtma berish"ni bosadi, buyurtma esa Telegram botingizga keladi.

## Fayllar

| Fayl | Nima qiladi |
|---|---|
| `index.html` | Sayt: menyu, savatcha, ma'lumot va buyurtma oynasi |
| `menu.js` | Mahsulotlar, narxlar, yetkazib berish narxi. Sayt ham, server ham shu yerdan o'qiydi |
| `lib/order.js` | Buyurtmani tekshiradi, summani `menu.js` bo'yicha qayta hisoblaydi va botga yuboradi |
| `api/order.js` | Vercel uchun `POST /api/order` |
| `local-server.js` | Faqat o'z serveringiz (VPS) yoki kompyuter uchun: saytni va API'ni bitta Node.js jarayonida beradi. Vercel uni ishlatmaydi |
| `.env.example` | Muhit o'zgaruvchilari namunasi |

Tashqi kutubxona yo'q, `npm install` shart emas.

## 1. Botni tayyorlash

1. Telegram'da **@BotFather** ga `/newbot` yozing. Bot yarating va **tokenni** oling.
2. Buyurtmalar qayerga kelishini tanlang:
   - **O'zingizga:** botga `/start` yozing.
   - **Guruhga** (bir nechta xodim ko'rishi uchun): guruh oching, botni qo'shing va guruhga biror xabar yozing.
3. Brauzerda oching: `https://api.telegram.org/bot<TOKEN>/getUpdates`. Javobdagi `"chat":{"id": ... }` raqami sizning **ADMIN_CHAT_ID** bo'ladi. Guruhning ID'si minus bilan boshlanadi, masalan `-1001234567890`.

## 2a. Vercel'ga joylash (eng oson)

1. Papkani GitHub'ga yuklang. `.env` fayli `.gitignore` da turibdi, u yuklanmaydi.
2. vercel.com → **Add New → Project** → reponi tanlang.
3. **Environment Variables** bo'limiga ikkita o'zgaruvchi qo'shing: `BOT_TOKEN` va `ADMIN_CHAT_ID`.
4. **Deploy** tugmasini bosing. Sayt ham, `/api/order` ham avtomatik ishlaydi.
5. Tekshirish: `https://<sayt>/api/order` ni brauzerda oching, `BOT_TOKEN` va `ADMIN_CHAT_ID` yonida "bor" yozuvi chiqishi kerak.

> Muhim: loyiha ildizida `server.js`, `app.js` yoki `index.js` nomli fayl bo'lmasin. Vercel bunday faylni butun sayt serveri deb hisoblaydi va sahifalar ochilmay osilib qoladi.

## 2b. O'z serveringizda (VPS)

```bash
cp .env.example .env      # tokenni va chat ID ni yozing
npm start                 # http://localhost:3000
```

Node.js 20.6 yoki undan yangi versiya kerak. Doimiy ishlashi uchun `pm2 start npm -- start` buyrug'idan foydalaning. Domen va HTTPS uchun oldiga nginx qo'ying.

## O'zgartirish

- **Narx, mahsulot, yetkazib berish narxi:** `menu.js`
- **Telefon, manzil, ish vaqti, zaxira Telegram akkaunti:** `index.html` ichidagi `CONFIG`

## Xavfsizlik

- Bot tokeni faqat serverda turadi va saytning kodida ko'rinmaydi.
- Server mijoz yuborgan narxga ishonmaydi: summani `menu.js` bo'yicha o'zi hisoblaydi.
- Ism, telefon va manzil uzunligi tekshiriladi. Botga yuborishdan oldin HTML belgilar xavfsiz ko'rinishga o'tkaziladi.
- Spam botlarga qarshi yashirin "honeypot" maydon qo'yilgan. Ko'p spam kelsa, Cloudflare Turnstile yoki rate-limit qo'shish mumkin.

## Bot ishlamasa

Server botga yubora olmasa, mijozga xato ko'rsatiladi va "Telegram orqali yuborish" tugmasi chiqadi. Bu tugma buyurtma matnini `CONFIG.telegram` akkauntiga tayyor holda ochadi, shuning uchun buyurtma yo'qolmaydi.
