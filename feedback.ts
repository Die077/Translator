import { Router, type IRouter, type Request, type Response } from "express";
import { bot } from "../lib/telegram.js";
import { logger } from "../lib/logger.js";

const router: IRouter = Router();

const OWNER_TG_ID = Number(process.env["OWNER_TG_ID"] ?? "0");

const CATEGORY_LABELS: Record<string, string> = {
  suggestion: "💡 Taklif",
  complaint: "😤 Shikoyat",
  bug: "🐛 Xato",
  praise: "🌟 Maqtov",
  other: "📝 Boshqa",
};

router.post("/feedback", async (req: Request, res: Response) => {
  const { tgId, firstName, username, category, text } = req.body as {
    tgId?: number;
    firstName?: string;
    username?: string;
    category?: string;
    text?: string;
  };

  if (!text?.trim()) {
    res.status(400).json({ error: "text required" });
    return;
  }

  const cat = CATEGORY_LABELS[category ?? "other"] ?? CATEGORY_LABELS["other"]!;
  const user = firstName ? `${firstName}${username ? ` (@${username})` : ""}` : `tgId: ${tgId ?? "anonim"}`;
  const msg = `📬 *YANGI XABAR*\n\n${cat}\n👤 Foydalanuvchi: ${user}\n${tgId ? `🆔 ID: ${tgId}` : ""}\n\n💬 Xabar:\n${text.trim()}`;

  try {
    if (OWNER_TG_ID) {
      await bot.sendMessage(OWNER_TG_ID, msg, { parse_mode: "Markdown" });
    }
    logger.info({ tgId, category }, "Feedback received");
    res.json({ success: true });
  } catch (err) {
    logger.error({ err }, "Failed to send feedback");
    res.status(500).json({ error: "Failed to send" });
  }
});

export default router;
