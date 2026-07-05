# Tarjimon Bot — mustaqil o'rnatish (Render.com / Railway)

Bu papkada Tarjimon (O'zbek↔Rus AI tarjimon) Telegram Mini App va botining to'liq mustaqil versiyasi joylashgan. Uni Replit'dan tashqarida, **bepul** hostingda (Render.com yoki Railway) 24/7 ishlatish uchun tayyorlangan.

## 1-qadam: Kerakli narsalar

- GitHub akkaunt (kod shu yerga yuklanadi)
- Render.com yoki Railway.app akkaunt (bepul, email bilan ro'yxatdan o'tish yetarli)
- `GEMINI_API_KEY` — https://aistudio.google.com/apikey saytidan bepul olinadi
- `TELEGRAM_BOT_TOKEN` — @BotFather orqali olingan token (sizda allaqachon bor)
- Sizning Telegram ID'ingiz (`OWNER_TG_ID`) — botga `/myid` yozib olasiz

## 2-qadam: Kodni GitHub'ga yuklash

1. https://github.com/new saytida yangi repository yarating (masalan `tarjimon-bot`)
2. Shu papkadagi barcha fayllarni o'sha repository'ga yuklang:

```bash
cd tarjimon-bot-export
git init
git add .
git commit -m "Tarjimon bot — mustaqil versiya"
git branch -M main
git remote add origin https://github.com/SIZNING_USERNAME/tarjimon-bot.git
git push -u origin main
```

## 3-qadam: Bepul PostgreSQL baza yaratish

**Render.com'da:**
1. Render Dashboard → **New** → **PostgreSQL**
2. Nomini kiriting (masalan `tarjimon-db`), rejasi **Free** ni tanlang
3. Baza yaratilgach, **Internal Database URL** yoki **External Database URL** ni nusxalab oling — bu sizning `DATABASE_URL` bo'ladi

**Railway'da:** "New Project" → "Provision PostgreSQL" — `DATABASE_URL` avtomatik yaratiladi va servisga ulanadi.

## 4-qadam: Web Service yaratish

**Render.com'da:**
1. Dashboard → **New** → **Web Service**
2. GitHub repository'ingizni tanlang
3. Sozlamalar:
   - **Build Command:** `npm install && npm run build`
   - **Start Command:** `npm start`
   - **Instance Type:** Free
4. **Environment** bo'limida quyidagi o'zgaruvchilarni qo'shing (`.env.example` faylidagi ro'yxat bo'yicha):
   - `GEMINI_API_KEY`
   - `TELEGRAM_BOT_TOKEN`
   - `OWNER_TG_ID`
   - `DATABASE_URL` — 3-qadamda olingan manzil
   - `NODE_ENV` = `production`
   - `WEBHOOK_URL` = servisingiz manzili, masalan `https://tarjimon-bot.onrender.com` (Render sizga domenni beradi, uni servis yaratilgandan keyin shu yerga qo'shing va qayta deploy qiling)
   - `PORT` odatda avtomatik beriladi, qo'shishning hojati yo'q

**Railway'da** ham xuddi shunday: "New Service" → GitHub repo → "Variables" bo'limida yuqoridagi o'zgaruvchilarni kiriting, Railway `PORT`ni o'zi beradi, domenni "Settings → Networking → Generate Domain" orqali oling va `WEBHOOK_URL`ga qo'shing.

## 5-qadam: Baza jadvallarini yaratish

Birinchi marta deploy qilgandan so'ng, o'z kompyuteringizda yoki Render/Railway shell'ida quyidagini bir marta ishga tushiring (u `DATABASE_URL`ni ishlatib kerakli jadvallarni yaratadi):

```bash
npm install
DATABASE_URL="baza-manzilingiz" npm run db:push
```

## 6-qadam: Tekshirish

1. Deploy tugagach, brauzerda `https://sizning-manzil.onrender.com/api/healthz` ni oching — `{"status":"ok"}` ko'rinishi kerak
2. Telegram'da botingizga `/start` yozing — javob berishi kerak
3. Mini App'ni Telegram'dagi bot tugmasi orqali oching

## Muhim eslatmalar

- **Render bepul rejasi**: agar 15 daqiqa faoliyatsiz qolsa, servis "uxlab qoladi" va keyingi so'rovda 30-60 soniya ko'tarilishi mumkin. Agar bot doim tez javob berishi kerak bo'lsa, Railway (oyiga bepul limit bor) yoki Render'ning pullik "Starter" rejasini (~$7/oy) ko'rib chiqing.
- Agar `WEBHOOK_URL` sozlanmasa, bot ishlamaydi (production rejimida webhook orqali ishlaydi). Muqobil variant: `BOT_MODE=polling` o'zgaruvchisini qo'shsangiz, webhook shart emas — bot doimiy so'rov (polling) rejimida ishlaydi (Render/Railow'da ham ishlaydi, biroz sekinroq bo'lishi mumkin).
- Tarjima tarixi (`/api/history`) xotirada saqlanadi — servis qayta ishga tushsa, tarix tozalanadi. Foydalanuvchilar, limit va Pro holati esa PostgreSQL bazada saqlanadi va yo'qolmaydi.
- Telegram Stars orqali to'lovlar ishlashi uchun qo'shimcha sozlash shart emas — bot shu kodning o'zida ishlaydi.

## Loyihani ishga tushirish (lokal test uchun)

```bash
npm install
cp .env.example .env
# .env faylini to'ldiring
npm run build
npm start
```

Muvaffaqiyat tilaymiz! 🚀
