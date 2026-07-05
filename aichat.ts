import { Router, type IRouter, type Request, type Response } from "express";
import { aiChatWithGemini } from "../lib/gemini.js";

const router: IRouter = Router();

router.post("/ai-chat", async (req: Request, res: Response) => {
  const { message, targetLang, topic, history, voiceGender } = req.body as {
    message?: string;
    targetLang?: string;
    topic?: string;
    history?: Array<{ role: "user" | "assistant"; text: string }>;
    voiceGender?: "female" | "male";
  };

  if (!message?.trim()) { res.status(400).json({ error: "message required" }); return; }

  try {
    const reply = await aiChatWithGemini(
      message.trim(),
      targetLang ?? "ru",
      topic ?? "erkin",
      history ?? [],
      voiceGender ?? "female"
    );
    res.json({ reply, targetLang: targetLang ?? "ru" });
  } catch (err) {
    req.log.error({ err }, "AI chat error");
    res.status(500).json({ error: "AI suhbatda xato. Qayta urining." });
  }
});

export default router;
