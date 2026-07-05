import { GoogleGenAI } from "@google/genai";

const apiKey = process.env["GEMINI_API_KEY"];
if (!apiKey) throw new Error("GEMINI_API_KEY environment variable is required");

export const ai = new GoogleGenAI({ apiKey });

const FAST_CONFIG = {
  maxOutputTokens: 8192,
  thinkingConfig: { thinkingBudget: 0 },
};

export const LANG_NAMES: Record<string, string> = {
  uz: "O'zbek (lotin alifbosi)",
  ru: "Rus",
  tr: "Turk",
  hi: "Hind (Hindi)",
  kk: "Qozoq (Қазақша)",
  tg: "Tojik (Тоҷикӣ)",
  ky: "Qirg'iz (Кыргызча)",
  en: "Ingliz (English)",
};

export const LANG_NATIVE: Record<string, string> = {
  uz: "o'zbek",
  ru: "русском",
  tr: "Türkçe",
  hi: "हिन्दी",
  kk: "қазақ",
  tg: "тоҷикӣ",
  ky: "кыргызча",
  en: "English",
};

export async function translateWithGemini(
  text: string,
  sourceLang: string,
  targetLang: string
): Promise<string> {
  const from = LANG_NAMES[sourceLang] ?? sourceLang;
  const to = LANG_NAMES[targetLang] ?? targetLang;

  const prompt = `Siz professional tarjimon AI siz. Markaziy Osiyo mehnat migrantlari uchun tarjima qilasiz.

Qoidalar:
- ${from} tilidan ${to} tiliga tarjima qil
- FAQAT tarjimani yaz. Hech qanday izoh, qo'shtirnoq, tushuntirish, "Tarjima:" so'zi — YOQ
- Slengl, noto'g'ri yozilgan so'zlar, qisqa gaplar ham to'g'ri tarjima qilinsin
- O'zbek: men=я, sen=ты, u=он/она, biz=мы, siz=Вы
- Qozoq: мен=я, сен=ты, ол=он/она, біз=мы, сіз=Вы
- Uzun matnlar bo'lsa — barchasini to'liq tarjima qil, qoldirma
- Tabiiy, jonli, og'zaki uslub

Matn: ${text}`;

  const parts = [{ text: prompt }];
  return await callGemini(parts);
}

export async function extractTextFromImage(
  imageBase64: string,
  mimeType: string
): Promise<string> {
  const parts = [
    { inlineData: { mimeType, data: imageBase64 } },
    { text: `Bu rasmdagi BARCHA matnni aniq o'qib ber. Faqat matnni yaz — hech qanday izoh yoki qo'shimcha so'z yozma. Agar hech qanday matn bo'lmasa, faqat bo'sh string qaytar.` },
  ];
  return await callGemini(parts);
}

export async function aiChatWithGemini(
  userMessage: string,
  targetLang: string,
  topic: string,
  conversationHistory: Array<{ role: "user" | "assistant"; text: string }>,
  voiceGender: "female" | "male"
): Promise<string> {
  const langName = LANG_NAMES[targetLang] ?? targetLang;
  const nativeName = LANG_NATIVE[targetLang] ?? targetLang;
  const genderNote = voiceGender === "female"
    ? "Siz do'stona, mehribon qiz/ayolsiz"
    : "Siz do'stona, samimiy erkaksiz";

  const topicGuide: Record<string, string> = {
    ish: "Ish, mehnat, maosh, ish joyi, xo'jayin, ishchilar haqida suhbat",
    hayot: "Hayot, oila, bolalar, uy, O'zbekiston, Rossiya, ko'chib kelish haqida",
    sevgi: "Sevgi, do'stlik, munosabatlar, his-tuyg'ular haqida suhbat",
    kundalik: "Kundalik hayot, oziq-ovqat, transport, bozor, do'kon haqida suhbat",
    erkin: "Har qanday mavzu haqida erkin suhbat",
  };

  const topicText = topicGuide[topic] ?? topicGuide["erkin"]!;

  const systemPrompt = `Siz til o'rgatuvchi AI suhbatdoshsiz. ${genderNote}.
Foydalanuvchi ${langName} tilini o'rganmoqda.
Mavzu: ${topicText}

Qoidalar:
1. FAQAT ${langName} tilida javob ber (boshqa tilda yozma)
2. Qisqa, tabiiy, og'zaki uslubda gapir (2-4 jumla)
3. Suhbatni davom ettir — savol ber yoki qiziqarli narsa qo'sh
4. Agar foydalanuvchi xato yozsa — avval javob ber, keyin qisqacha to'g'rilashni ko'rsat
5. Iliq, qo'llab-quvvatlovchi ohangda gapir`;

  const historyText = conversationHistory
    .slice(-8)
    .map(m => `${m.role === "user" ? "Foydalanuvchi" : "AI"}: ${m.text}`)
    .join("\n");

  const prompt = `${systemPrompt}

Suhbat tarixi:
${historyText || "(yangi suhbat)"}

Foydalanuvchi: ${userMessage}

AI (${nativeName} tilida):`;

  return await callGemini([{ text: prompt }]);
}

async function callGemini(parts: object[]): Promise<string> {
  const MAX_RETRIES = 3;
  let lastErr: unknown;

  for (let attempt = 0; attempt < MAX_RETRIES; attempt++) {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: [{ role: "user", parts }],
        config: FAST_CONFIG,
      });

      const result = response.text?.trim() ?? "";
      return result.replace(/^["«»„""]+|["«»„""]+$/g, "").trim();
    } catch (err: unknown) {
      lastErr = err;
      const msg = err instanceof Error ? err.message : String(err);
      const isRetryable = msg.includes("503") || msg.includes("429") || msg.includes("UNAVAILABLE") || msg.includes("overloaded");
      if (!isRetryable || attempt === MAX_RETRIES - 1) break;
      await new Promise(r => setTimeout(r, 1000 * Math.pow(2, attempt)));
    }
  }

  throw lastErr;
}
