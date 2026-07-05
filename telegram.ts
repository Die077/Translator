import TelegramBot from "node-telegram-bot-api";
import { translateWithGemini } from "./gemini.js";
import { grantPro, getUserStatus, upsertUser, PLANS, type PlanKey } from "./subscription.js";
import { logger } from "./logger.js";

const token = process.env["TELEGRAM_BOT_TOKEN"];
if (!token) throw new Error("TELEGRAM_BOT_TOKEN environment variable is required");

const isDev = process.env["NODE_ENV"] === "development";
const forcePolling = process.env["BOT_MODE"] === "polling";
const usePolling = isDev || forcePolling;

export const bot = new TelegramBot(token, { polling: usePolling });

const userLangState = new Map<number, { sourceLang: string; targetLang: string }>();
function getUserLang(id: number) {
  return userLangState.get(id) ?? { sourceLang: "uz", targetLang: "ru" };
}

const FLAGS: Record<string, string> = { uz: "🇺🇿 O'zbek", ru: "🇷🇺 Rus" };

const MAIN_KEYBOARD = {
  keyboard: [
    [{ text: "🇺🇿 O'zbek → Rus" }, { text: "🇷🇺 Rus → O'zbek" }],
    [{ text: "💎 Pro rejim" }, { text: "📊 Status" }],
    [{ text: "❓ Yordam" }],
  ],
  resize_keyboard: true,
};

bot.onText(/\/start/, async (msg) => {
  const chatId = msg.chat.id;
  const userId = msg.from?.id ?? chatId;
  const name = msg.from?.first_name ?? "Do'st";
  await upsertUser(userId, msg.from?.first_name, msg.from?.username);

  const status = await getUserStatus(userId);
  const badge = status.isPro ? "💎 Pro" : `🆓 Bepul (${status.remaining}/5)`;

  bot.sendMessage(chatId,
    `👋 Salom, *${name}*!\n\n` +
    `🌐 *Tarjimon* — AI tarjimon botiga xush kelibsiz!\n\n` +
    `📊 Sizning holatIngiz: *${badge}*\n\n` +
    `✍️ Matn yuboring — Gemini AI darhol tarjima qiladi!\n\n` +
    `💡 *Buyruqlar:*\n` +
    `/uz — O'zbek → Rus\n/ru — Rus → O'zbek\n` +
    `/status — Limitni ko'rish\n/pro — Pro rejimni sotib olish\n/myid — Telegram ID\n/help — Yordam`,
    { parse_mode: "Markdown", reply_markup: MAIN_KEYBOARD }
  );
});

bot.onText(/\/myid/, (msg) => {
  const id = msg.from?.id ?? msg.chat.id;
  bot.sendMessage(msg.chat.id,
    `🆔 Sizning Telegram ID'ingiz:\n\n\`${id}\`\n\n_Bu raqamni admin panelda foydalanasiz._`,
    { parse_mode: "Markdown" }
  );
});

bot.onText(/\/status|📊 Status/, async (msg) => {
  const chatId = msg.chat.id;
  const userId = msg.from?.id ?? chatId;
  const status = await getUserStatus(userId);

  let text = "";
  if (status.isOwner) {
    text = "👑 *Admin* — Cheksiz Pro rejim";
  } else if (status.isPro) {
    const until = status.proUntil?.toLocaleDateString("uz-UZ") ?? "—";
    text = `💎 *Pro rejim*\n📅 Muddati: ${until}\n📦 Tarjimalar: Cheksiz`;
  } else {
    text = `🆓 *Bepul rejim*\n📊 Bugungi limit: ${status.usedToday}/5\n✨ Qolgan: ${status.remaining} ta\n\nPro rejim uchun /pro`;
  }

  bot.sendMessage(chatId, text, { parse_mode: "Markdown" });
});

bot.onText(/\/pro|💎 Pro rejim/, async (msg) => {
  const chatId = msg.chat.id;
  bot.sendMessage(chatId,
    `💎 *Tarjimon Pro*\n\n` +
    `🌟 Cheksiz tarjima\n🤖 Gemini AI bilan aniq tarjima\n📱 Mini App to'liq ishlaydi\n\n` +
    `*Narxlar (Telegram Stars):*\n` +
    `• 1 oy — 250 ⭐ (~$5)\n` +
    `• 3 oy — 750 ⭐ (~$15)\n` +
    `• 12 oy — 1750 ⭐ (~$35)\n\n` +
    `Qaysi rejimni tanlaysiz?`,
    {
      parse_mode: "Markdown",
      reply_markup: {
        inline_keyboard: [
          [{ text: "⭐ 1 oy — 250 Stars", callback_data: "buy_1m" }],
          [{ text: "⭐ 3 oy — 750 Stars", callback_data: "buy_3m" }],
          [{ text: "🏆 12 oy — 1750 Stars", callback_data: "buy_12m" }],
        ],
      },
    }
  );
});

bot.onText(/\/help|❓ Yordam/, (msg) => {
  bot.sendMessage(msg.chat.id,
    `📖 *Tarjimon Bot — Yordam*\n\n` +
    `*Buyruqlar:*\n` +
    `/uz — O'zbek → Rus rejimi\n` +
    `/ru — Rus → O'zbek rejimi\n` +
    `/status — Limitingizni ko'ring\n` +
    `/pro — Pro versiya sotib oling\n` +
    `/myid — Telegram ID'ingizni bilin\n\n` +
    `*Bepul:* Kuniga 5 ta tarjima\n` +
    `*Pro:* Cheksiz tarjima\n\n` +
    `🤖 Gemini AI — slengl, qisqa gaplar ham to'g'ri tarjima qilinadi!`,
    { parse_mode: "Markdown" }
  );
});

bot.onText(/\/uz|🇺🇿 O'zbek → Rus/, (msg) => {
  userLangState.set(msg.from?.id ?? msg.chat.id, { sourceLang: "uz", targetLang: "ru" });
  bot.sendMessage(msg.chat.id, "✅ *O'zbek → Rus* rejimi", { parse_mode: "Markdown" });
});
bot.onText(/\/ru|🇷🇺 Rus → O'zbek/, (msg) => {
  userLangState.set(msg.from?.id ?? msg.chat.id, { sourceLang: "ru", targetLang: "uz" });
  bot.sendMessage(msg.chat.id, "✅ *Rus → O'zbek* rejimi", { parse_mode: "Markdown" });
});

bot.on("callback_query", async (query) => {
  const chatId = query.message?.chat.id;
  const userId = query.from.id;
  if (!chatId) return;

  bot.answerCallbackQuery(query.id);

  const planKey = query.data?.replace("buy_", "") as PlanKey;
  if (!PLANS[planKey]) return;

  const p = PLANS[planKey];

  try {
    await bot.sendInvoice(
      chatId,
      `Tarjimon Pro — ${p.label}`,
      `✅ ${p.label} davomida cheksiz AI tarjima\n🌐 O'zbek ↔ Rus\n⚡ Gemini AI`,
      JSON.stringify({ tgId: userId, plan: planKey }),
      "",
      "XTR",
      [{ label: `Pro ${p.label}`, amount: p.stars }]
    );
  } catch (err) {
    logger.error({ err }, "sendInvoice failed");
    bot.sendMessage(chatId, "❌ Xato yuz berdi. Qayta urinib ko'ring.");
  }
});

bot.on("pre_checkout_query", (query) => {
  bot.answerPreCheckoutQuery(query.id, true);
});

bot.on("successful_payment", async (msg) => {
  const chatId = msg.chat.id;
  const payment = msg.successful_payment;
  if (!payment) return;

  try {
    const payload = JSON.parse(payment.invoice_payload) as { tgId: number; plan: PlanKey };
    await grantPro(payload.tgId, payload.plan);
    const p = PLANS[payload.plan];

    bot.sendMessage(chatId,
      `🎉 *To'lov muvaffaqiyatli!*\n\n` +
      `💎 *Pro rejim faollashtirildi!*\n` +
      `📅 Muddat: ${p.label}\n` +
      `⭐ To'langan: ${p.stars} Stars\n\n` +
      `Endi cheksiz tarjima qiling! 🚀`,
      { parse_mode: "Markdown" }
    );
  } catch (err) {
    logger.error({ err }, "Failed to grant Pro after payment");
  }
});

bot.on("message", async (msg) => {
  const chatId = msg.chat.id;
  const userId = msg.from?.id ?? chatId;
  const text = msg.text;

  const skipPhrases = [
    "/start", "/help", "/uz", "/ru", "/status", "/pro", "/myid",
    "🇺🇿 O'zbek → Rus", "🇷🇺 Rus → O'zbek", "💎 Pro rejim", "📊 Status", "❓ Yordam",
  ];
  if (!text || skipPhrases.some(p => text.startsWith(p))) return;

  await upsertUser(userId, msg.from?.first_name, msg.from?.username);

  const { allowed, remaining, isPro } = await (async () => {
    try { return await import("./subscription.js").then(s => s.consumeTranslation(userId)); }
    catch { return { allowed: false, remaining: 0, isPro: false }; }
  })();

  if (!allowed) {
    bot.sendMessage(chatId,
      `⛔ *Kunlik limit tugadi!*\n\n` +
      `Bepul rejimda kuniga 5 ta tarjima qilish mumkin.\n\n` +
      `💎 *Pro versiyaga o'ting:* /pro\n` +
      `• 1 oy — 250 ⭐\n• 3 oy — 750 ⭐\n• 12 oy — 1750 ⭐`,
      { parse_mode: "Markdown" }
    );
    return;
  }

  bot.sendChatAction(chatId, "typing");

  try {
    const { sourceLang, targetLang } = getUserLang(userId);
    const translated = await translateWithGemini(text, sourceLang, targetLang);
    const arrow = `${FLAGS[sourceLang]?.slice(0, 2)} → ${FLAGS[targetLang]?.slice(0, 2)}`;
    const limitNote = isPro ? "" : `\n\n📊 _Qolgan: ${Math.max(0, remaining - 1)} ta (bugun)_`;

    await bot.sendMessage(chatId, `${arrow}\n\n${translated}${limitNote}`,
      { reply_to_message_id: msg.message_id, parse_mode: "Markdown" }
    );
  } catch (err) {
    logger.error({ err }, "Bot translation error");
    bot.sendMessage(chatId, "❌ Tarjimada xato. Qayta urinib ko'ring.");
  }
});

logger.info({ mode: isDev ? "polling" : "webhook" }, "Telegram bot initialized");
export default bot;
