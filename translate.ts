import { Router, type IRouter, type Request, type Response } from "express";
import { translateWithGemini, extractTextFromImage } from "../lib/gemini.js";
import { consumeTranslation, upsertUser } from "../lib/subscription.js";

const router: IRouter = Router();

const translationHistory: Array<{
  id: string; sourceText: string; translatedText: string;
  sourceLang: string; targetLang: string; timestamp: string;
}> = [];

function id() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }

router.post("/translate", async (req: Request, res: Response) => {
  const { text, sourceLang, targetLang, tgId, firstName, username } = req.body as {
    text?: string; sourceLang?: string; targetLang?: string;
    tgId?: number; firstName?: string; username?: string;
  };

  if (!text?.trim()) { res.status(400).json({ error: "Text is required" }); return; }
  if (!sourceLang || !targetLang) { res.status(400).json({ error: "sourceLang and targetLang required" }); return; }

  const trimmed = text.trim();
  const userId = Number(tgId) || 0;

  if (userId) await upsertUser(userId, firstName, username);

  let isPro = true;
  let remaining = 9999;

  if (userId) {
    const check = await consumeTranslation(userId);
    if (!check.allowed) {
      res.status(402).json({ error: "limit_reached", message: "Kunlik 15 ta tarjima limitingiz tugadi!", remaining: 0, isPro: false });
      return;
    }
    isPro = check.isPro;
    remaining = check.remaining;
  }

  try {
    const translated = await translateWithGemini(trimmed, sourceLang, targetLang);
    const entry = { id: id(), sourceText: trimmed, translatedText: translated, sourceLang, targetLang, timestamp: new Date().toISOString() };
    translationHistory.unshift(entry);
    if (translationHistory.length > 50) translationHistory.splice(50);
    res.json({ translated, sourceLang, targetLang, id: entry.id, isAiPowered: true, isPro, remaining });
  } catch (err) {
    req.log.error({ err }, "Translation error");
    const msg = err instanceof Error ? err.message : String(err);
    res.status(500).json({ error: "Tarjimada xato yuz berdi. Qayta urining.", detail: msg });
  }
});

router.post("/ocr", async (req: Request, res: Response) => {
  const { imageBase64, mimeType, targetLang, sourceLang, tgId, firstName, username } = req.body as {
    imageBase64?: string; mimeType?: string; targetLang?: string; sourceLang?: string;
    tgId?: number; firstName?: string; username?: string;
  };

  if (!imageBase64 || !mimeType) { res.status(400).json({ error: "imageBase64 and mimeType required" }); return; }

  const userId = Number(tgId) || 0;
  if (userId) await upsertUser(userId, firstName, username);

  if (userId) {
    const check = await consumeTranslation(userId);
    if (!check.allowed) {
      res.status(402).json({ error: "limit_reached", message: "Kunlik limit tugadi!", remaining: 0, isPro: false });
      return;
    }
  }

  try {
    const extracted = await extractTextFromImage(imageBase64, mimeType);
    if (!extracted || extracted.length < 2) {
      res.json({ extracted: "", translated: "", message: "Rasmda matn topilmadi" });
      return;
    }

    const tgt = targetLang ?? "ru";
    const src = sourceLang ?? "uz";
    const translated = await translateWithGemini(extracted, src, tgt);

    const entry = { id: id(), sourceText: extracted, translatedText: translated, sourceLang: src, targetLang: tgt, timestamp: new Date().toISOString() };
    translationHistory.unshift(entry);
    if (translationHistory.length > 50) translationHistory.splice(50);

    res.json({ extracted, translated, sourceLang: src, targetLang: tgt });
  } catch (err) {
    req.log.error({ err }, "OCR error");
    res.status(500).json({ error: "Rasmni o'qishda xato yuz berdi. Qayta urining." });
  }
});

router.get("/history", (_req: Request, res: Response) => {
  res.json({ history: translationHistory.slice(0, 20) });
});

router.delete("/history", (_req: Request, res: Response) => {
  translationHistory.length = 0;
  res.json({ success: true });
});

router.get("/languages", (_req: Request, res: Response) => {
  res.json({
    languages: [
      { code: "uz", name: "O'zbek", flag: "🇺🇿" },
      { code: "ru", name: "Русский", flag: "🇷🇺" },
      { code: "en", name: "English", flag: "🇬🇧" },
      { code: "tr", name: "Türkçe", flag: "🇹🇷" },
      { code: "hi", name: "हिन्दी", flag: "🇮🇳" },
      { code: "kk", name: "Қазақша", flag: "🇰🇿" },
      { code: "tg", name: "Тоҷикӣ", flag: "🇹🇯" },
      { code: "ky", name: "Кыргызча", flag: "🇰🇬" },
    ],
  });
});

export default router;
