/**
 * Tarjimon — app.js
 * 8 tilda to'liq interfeys, uzluksiz mikrofon, AI suhbat, kamera
 */

/* ── Telegram ── */
const tg = window.Telegram?.WebApp;
if (tg) { tg.ready(); tg.expand(); }
const TG_USER = tg?.initDataUnsafe?.user ?? null;
const TG_ID   = TG_USER?.id ?? null;

/* ════════════════════════════════════════
   I18N — 8 tilda barcha UI matnlari
════════════════════════════════════════ */
const I18N = {
  uz: {
    translate_btn:"Tarjima", idle_text:"Tarjima bu yerda ko'rinadi",
    loading:"Tarjima qilinmoqda...", ocr_loading:"Rasm o'qilmoqda...",
    quick_phrases:"⚡ Tez iboralar", chat_tab:"Suhbat", camera_tab:"Kamera",
    history_title:"Tarix", clear:"O'chirish", history_empty:"Tarix bo'sh",
    history_empty_sub:"Tarjimalar bu yerda saqlanadi", select_lang:"Til tanlash",
    app_lang_title:"Dastur tili", mic_title:"Gapiring...",
    mic_stop:"✓ Tayyor — Tarjima qil", cam_menu_title:"Rasm tarjimasi 📷",
    cam_camera:"Kamera", cam_camera_sub:"Rasm olib tarjima",
    cam_gallery:"Galereya", cam_gallery_sub:"Rasmdan tanlash",
    cam_live:"Live", cam_live_sub:"Real-time tarjima",
    close:"✕ Yopish", cam_translate:"📷 Tarjima qil",
    ocr_tag:"Rasmdan o'qildi", orig_text:"Asl matn:",
    conv_title:"💬 Suhbat rejimi", conv_hint:"Tugmani bosib gapiring",
    ai_chat_title:"🤖 AI Suhbatdosh", lang_label:"Til:", topic_label:"Mavzu:",
    voice_label:"Ovoz:", topic_free:"🎯 Erkin", topic_work:"💼 Ish",
    topic_life:"🌱 Hayot", topic_love:"❤️ Sevgi", topic_daily:"🛒 Kundalik",
    voice_female:"👩 Alisa", voice_male:"👨 Sardor",
    ai_welcome:"Salom! Men AI suhbatdoshingizman. Til o'rganishga yordam beraman!",
    ai_placeholder:"Yozing yoki mikrofon bosing...",
    pro_sub:"Cheksiz AI tarjima — Telegram Stars orqali",
    pro_f1:"Cheksiz kunlik tarjima (bepul: 15/kun)",
    pro_f2:"8 til tarjimasi", pro_f3:"📷 Rasm & Live kamera tarjimasi",
    pro_f4:"🤖 AI suhbatdosh — til o'rganish",
    plan_1m:"1 oy", plan_3m:"3 oy", plan_12m:"12 oy",
    plan_popular:"Mashhur", plan_best:"Tejamkor",
    stars_info:"Telegram Stars — karta, Google Pay, Apple Pay qabul qilinadi.",
    pay_btn:"Stars bilan to'lash", pro_note:"Istalgan vaqt bekor qilish mumkin",
    upgrade_btn:"⭐ Pro", limit_text:"Bugun: %d/15 tarjima",
    toast_copied:"Nusxalandi ✓", toast_limit:"Kunlik 15 ta limit tugadi! Pro rejimga o'ting ⭐",
    toast_no_text:"Rasmda matn topilmadi 🔍", toast_no_mic:"Brauzeringiz ovoz tanishni qo'llab-quvvatlamaydi",
    toast_mic_denied:"Mikrofon ruxsati berilmadi", toast_speak:"O'qilmoqda 🔊",
    toast_auto_on:"Avtomatik o'qish yoqildi 🔊", toast_auto_off:"Avtomatik o'qish o'chirildi",
    toast_cleared:"Tarix tozalandi", toast_paid:"🎉 Pro faollashtirildi! Cheksiz tarjima!",
    toast_cancelled:"To'lov bekor qilindi", toast_failed:"To'lov amalga oshmadi",
    toast_invoice_err:"Invoice yaratishda xato", toast_ocr_err:"Rasmni o'qishda xato. Qayta urining.",
    toast_translate_err:"Tarjimada xato. Qayta urining.", toast_internet:"Internet ulanishini tekshiring",
    toast_cam_denied:"Kamera ruxsati berilmadi", toast_cam_nosup:"Live kamera qo'llab-quvvatlanmaydi",
    toast_ai_err:"AI suhbatda xato. Qayta urining.", invoice_loading:"Invoice yaratilmoqda...",
    source_lang_title:"Manba til", target_lang_title:"Maqsad til",
    owner_toast:"👑 Admin — cheksiz Pro!", pro_until_toast:"💎 Pro — %s gacha",
    lang_ru:"Rus", lang_en:"Ing", lang_tr:"Turk", lang_kk:"Qoz",
    lang_tg:"Toj", lang_ky:"Qir", lang_hi:"Hind", lang_uz:"O'z",
    p_hello:"Salom", p_thanks:"Rahmat", p_work:"Ish vaqti", p_salary:"Maosh",
    p_help:"Yordam", p_hospital:"Kasalxona", p_sorry:"Kechirasiz", p_price:"Narx",
    more_tab:"Boshqa", more_pdf:"PDF tarjima", more_feedback:"Taklif & Shikoyat",
    more_donate:"Ehson", more_ai_sub:"Aqlli yordamchi", more_pro:"Pro obuna",
    more_pro_sub:"Cheksiz tarjima", more_feedback_sub:"Fikringizni bildiring",
    more_donate_sub:"Loyihani qo'llab-quvvatlang",
    cam_pdf:"PDF / Kitob", cam_pdf_sub:"Ko'p sahifali tarjima",
    fb_suggestion:"Taklif", fb_complaint:"Shikoyat", fb_bug:"Xato", fb_praise:"Maqtov",
    fb_placeholder:"Fikringizni yozing...", fb_send:"📤 Yuborish",
    donate_title:"Ehson qiling", donate_sub:"Dasturimiz yanada rivojlanishi uchun oz hissangizni qo'shing",
    dc_copy:"Nusxa", dc_copied:"Nusxalandi ✓",
    toast_fb_sent:"Yuborildi! Rahmat ✓", toast_fb_err:"Yuborishda xato. Qayta urining.",
    pdf_reading:"PDF sahifalari o'qilmoqda...", pdf_translating:"Sahifalar tarjima qilinmoqda...",
    pdf_done:"PDF tarjima tayyor!", pdf_page:"sahifa",
    ad_text:"📢 Reklama joyi · Bog'lanish: @Ai_migrant_bot",
    pro_f2:"50+ tilda tarjima",
  },
  ru: {
    translate_btn:"Перевести", idle_text:"Перевод появится здесь",
    loading:"Переводится...", ocr_loading:"Читаем изображение...",
    quick_phrases:"⚡ Быстрые фразы", chat_tab:"Разговор", camera_tab:"Камера",
    history_title:"История", clear:"Очистить", history_empty:"История пуста",
    history_empty_sub:"Переводы сохраняются здесь", select_lang:"Выбор языка",
    app_lang_title:"Язык приложения", mic_title:"Говорите...",
    mic_stop:"✓ Готово — Перевести", cam_menu_title:"Перевод фото 📷",
    cam_camera:"Камера", cam_camera_sub:"Сфотографировать и перевести",
    cam_gallery:"Галерея", cam_gallery_sub:"Выбрать из галереи",
    cam_live:"Live", cam_live_sub:"Перевод в реальном времени",
    close:"✕ Закрыть", cam_translate:"📷 Перевести",
    ocr_tag:"Прочитано с фото", orig_text:"Исходный текст:",
    conv_title:"💬 Режим разговора", conv_hint:"Нажмите кнопку и говорите",
    ai_chat_title:"🤖 AI Собеседник", lang_label:"Язык:", topic_label:"Тема:",
    voice_label:"Голос:", topic_free:"🎯 Свободно", topic_work:"💼 Работа",
    topic_life:"🌱 Жизнь", topic_love:"❤️ Любовь", topic_daily:"🛒 Быт",
    voice_female:"👩 Алиса", voice_male:"👨 Дмитрий",
    ai_welcome:"Привет! Я ваш AI собеседник. Помогу вам учить языки!",
    ai_placeholder:"Напишите или нажмите микрофон...",
    pro_sub:"Безлимитный AI перевод — через Telegram Stars",
    pro_f1:"Безлимитный перевод (бесплатно: 15/день)",
    pro_f2:"8 языков перевода", pro_f3:"📷 Фото и Live-камера",
    pro_f4:"🤖 AI собеседник — изучение языков",
    plan_1m:"1 месяц", plan_3m:"3 месяца", plan_12m:"12 месяцев",
    plan_popular:"Популярно", plan_best:"Выгодно",
    stars_info:"Telegram Stars — карта, Google Pay, Apple Pay принимается.",
    pay_btn:"Оплатить через Stars", pro_note:"Отмена в любое время",
    upgrade_btn:"⭐ Pro", limit_text:"Сегодня: %d/15 переводов",
    toast_copied:"Скопировано ✓", toast_limit:"Дневной лимит 15 исчерпан! Перейдите на Pro ⭐",
    toast_no_text:"На фото нет текста 🔍", toast_no_mic:"Ваш браузер не поддерживает распознавание речи",
    toast_mic_denied:"Доступ к микрофону запрещён", toast_speak:"Читается 🔊",
    toast_auto_on:"Авточтение включено 🔊", toast_auto_off:"Авточтение выключено",
    toast_cleared:"История очищена", toast_paid:"🎉 Pro активирован! Безлимитный перевод!",
    toast_cancelled:"Оплата отменена", toast_failed:"Оплата не прошла",
    toast_invoice_err:"Ошибка создания счёта", toast_ocr_err:"Ошибка чтения фото. Попробуйте снова.",
    toast_translate_err:"Ошибка перевода. Попробуйте снова.", toast_internet:"Проверьте подключение к интернету",
    toast_cam_denied:"Доступ к камере запрещён", toast_cam_nosup:"Live-камера не поддерживается",
    toast_ai_err:"Ошибка AI чата. Попробуйте снова.", invoice_loading:"Создаётся счёт...",
    source_lang_title:"Исходный язык", target_lang_title:"Целевой язык",
    owner_toast:"👑 Администратор — безлимитный Pro!", pro_until_toast:"💎 Pro — до %s",
    lang_ru:"Рус", lang_en:"Анг", lang_tr:"Тур", lang_kk:"Каз",
    lang_tg:"Тадж", lang_ky:"Кырг", lang_hi:"Хинд", lang_uz:"Узб",
    p_hello:"Привет", p_thanks:"Спасибо", p_work:"Рабочее время", p_salary:"Зарплата",
    p_help:"Помощь", p_hospital:"Больница", p_sorry:"Извините", p_price:"Цена",
    more_tab:"Прочее", more_pdf:"PDF перевод", more_feedback:"Предложения & Жалобы",
    more_donate:"Пожертвование", more_ai_sub:"Умный помощник", more_pro:"Pro подписка",
    more_pro_sub:"Безлимитный перевод", more_feedback_sub:"Выскажите своё мнение",
    more_donate_sub:"Поддержите проект",
    cam_pdf:"PDF / Книга", cam_pdf_sub:"Многостраничный перевод",
    fb_suggestion:"Предложение", fb_complaint:"Жалоба", fb_bug:"Ошибка", fb_praise:"Похвала",
    fb_placeholder:"Напишите ваше мнение...", fb_send:"📤 Отправить",
    donate_title:"Сделать пожертвование", donate_sub:"Внесите свой вклад в развитие приложения",
    dc_copy:"Копировать", dc_copied:"Скопировано ✓",
    toast_fb_sent:"Отправлено! Спасибо ✓", toast_fb_err:"Ошибка отправки. Попробуйте снова.",
    pdf_reading:"Читаем страницы PDF...", pdf_translating:"Переводим страницы...",
    pdf_done:"Перевод PDF готов!", pdf_page:"стр",
    ad_text:"📢 Место для рекламы · Контакт: @Ai_migrant_bot",
    pro_f2:"Перевод 50+ языков",
  },
  en: {
    translate_btn:"Translate", idle_text:"Translation appears here",
    loading:"Translating...", ocr_loading:"Reading image...",
    quick_phrases:"⚡ Quick phrases", chat_tab:"Chat", camera_tab:"Camera",
    history_title:"History", clear:"Clear", history_empty:"History is empty",
    history_empty_sub:"Translations are saved here", select_lang:"Select language",
    app_lang_title:"App language", mic_title:"Speak...",
    mic_stop:"✓ Done — Translate", cam_menu_title:"Photo translation 📷",
    cam_camera:"Camera", cam_camera_sub:"Take photo and translate",
    cam_gallery:"Gallery", cam_gallery_sub:"Choose from gallery",
    cam_live:"Live", cam_live_sub:"Real-time translation",
    close:"✕ Close", cam_translate:"📷 Translate",
    ocr_tag:"Read from photo", orig_text:"Original text:",
    conv_title:"💬 Conversation mode", conv_hint:"Press a button and speak",
    ai_chat_title:"🤖 AI Chat Partner", lang_label:"Language:", topic_label:"Topic:",
    voice_label:"Voice:", topic_free:"🎯 Free", topic_work:"💼 Work",
    topic_life:"🌱 Life", topic_love:"❤️ Love", topic_daily:"🛒 Daily",
    voice_female:"👩 Alice", voice_male:"👨 Alex",
    ai_welcome:"Hi! I'm your AI chat partner. I'll help you learn languages!",
    ai_placeholder:"Type or press microphone...",
    pro_sub:"Unlimited AI translation — via Telegram Stars",
    pro_f1:"Unlimited daily translations (free: 15/day)",
    pro_f2:"8 languages", pro_f3:"📷 Photo & Live camera translation",
    pro_f4:"🤖 AI chat partner — language learning",
    plan_1m:"1 month", plan_3m:"3 months", plan_12m:"12 months",
    plan_popular:"Popular", plan_best:"Best value",
    stars_info:"Telegram Stars — card, Google Pay, Apple Pay accepted.",
    pay_btn:"Pay with Stars", pro_note:"Cancel anytime",
    upgrade_btn:"⭐ Pro", limit_text:"Today: %d/15 translations",
    toast_copied:"Copied ✓", toast_limit:"Daily limit of 15 reached! Upgrade to Pro ⭐",
    toast_no_text:"No text found in image 🔍", toast_no_mic:"Your browser doesn't support speech recognition",
    toast_mic_denied:"Microphone access denied", toast_speak:"Reading 🔊",
    toast_auto_on:"Auto-read enabled 🔊", toast_auto_off:"Auto-read disabled",
    toast_cleared:"History cleared", toast_paid:"🎉 Pro activated! Unlimited translations!",
    toast_cancelled:"Payment cancelled", toast_failed:"Payment failed",
    toast_invoice_err:"Error creating invoice", toast_ocr_err:"Error reading image. Try again.",
    toast_translate_err:"Translation error. Try again.", toast_internet:"Check your internet connection",
    toast_cam_denied:"Camera access denied", toast_cam_nosup:"Live camera not supported",
    toast_ai_err:"AI chat error. Try again.", invoice_loading:"Creating invoice...",
    source_lang_title:"Source language", target_lang_title:"Target language",
    owner_toast:"👑 Admin — unlimited Pro!", pro_until_toast:"💎 Pro — until %s",
    lang_ru:"Rus", lang_en:"Eng", lang_tr:"Turk", lang_kk:"Kaz",
    lang_tg:"Taj", lang_ky:"Kyr", lang_hi:"Hindi", lang_uz:"Uzb",
    p_hello:"Hello", p_thanks:"Thank you", p_work:"Work time", p_salary:"Salary",
    p_help:"Help", p_hospital:"Hospital", p_sorry:"Excuse me", p_price:"Price",
    more_tab:"More", more_pdf:"PDF Translation", more_feedback:"Suggestions & Complaints",
    more_donate:"Donate", more_ai_sub:"Smart assistant", more_pro:"Pro subscription",
    more_pro_sub:"Unlimited translation", more_feedback_sub:"Share your opinion",
    more_donate_sub:"Support the project",
    cam_pdf:"PDF / Book", cam_pdf_sub:"Multi-page translation",
    fb_suggestion:"Suggestion", fb_complaint:"Complaint", fb_bug:"Bug", fb_praise:"Praise",
    fb_placeholder:"Write your feedback...", fb_send:"📤 Send",
    donate_title:"Make a donation", donate_sub:"Support our app's development",
    dc_copy:"Copy", dc_copied:"Copied ✓",
    toast_fb_sent:"Sent! Thank you ✓", toast_fb_err:"Send error. Try again.",
    pdf_reading:"Reading PDF pages...", pdf_translating:"Translating pages...",
    pdf_done:"PDF translation done!", pdf_page:"page",
    ad_text:"📢 Advertise here · Contact: @Ai_migrant_bot",
    pro_f2:"50+ languages translation",
  },
  tr: {
    translate_btn:"Çevir", idle_text:"Çeviri burada görünür",
    loading:"Çevriliyor...", ocr_loading:"Görüntü okunuyor...",
    quick_phrases:"⚡ Hızlı ifadeler", chat_tab:"Sohbet", camera_tab:"Kamera",
    history_title:"Geçmiş", clear:"Temizle", history_empty:"Geçmiş boş",
    history_empty_sub:"Çeviriler burada kaydedilir", select_lang:"Dil seç",
    app_lang_title:"Uygulama dili", mic_title:"Konuşun...",
    mic_stop:"✓ Hazır — Çevir", cam_menu_title:"Fotoğraf çevirisi 📷",
    cam_camera:"Kamera", cam_camera_sub:"Fotoğraf çekip çevir",
    cam_gallery:"Galeri", cam_gallery_sub:"Galeriden seç",
    cam_live:"Canlı", cam_live_sub:"Gerçek zamanlı çeviri",
    close:"✕ Kapat", cam_translate:"📷 Çevir",
    ocr_tag:"Fotoğraftan okundu", orig_text:"Orijinal metin:",
    conv_title:"💬 Konuşma modu", conv_hint:"Bir düğmeye basıp konuşun",
    ai_chat_title:"🤖 AI Sohbet Ortağı", lang_label:"Dil:", topic_label:"Konu:",
    voice_label:"Ses:", topic_free:"🎯 Serbest", topic_work:"💼 İş",
    topic_life:"🌱 Hayat", topic_love:"❤️ Aşk", topic_daily:"🛒 Günlük",
    voice_female:"👩 Ayşe", voice_male:"👨 Mehmet",
    ai_welcome:"Merhaba! Ben AI sohbet ortağınızım. Dil öğrenmenize yardım ederim!",
    ai_placeholder:"Yazın veya mikrofona basın...",
    pro_sub:"Sınırsız AI çevirisi — Telegram Stars ile",
    pro_f1:"Sınırsız günlük çeviri (ücretsiz: 15/gün)",
    pro_f2:"8 dil çevirisi", pro_f3:"📷 Fotoğraf & Canlı kamera",
    pro_f4:"🤖 AI sohbet ortağı — dil öğrenme",
    plan_1m:"1 ay", plan_3m:"3 ay", plan_12m:"12 ay",
    plan_popular:"Popüler", plan_best:"En iyi değer",
    stars_info:"Telegram Stars — kart, Google Pay, Apple Pay kabul edilir.",
    pay_btn:"Stars ile öde", pro_note:"İstediğiniz zaman iptal edin",
    upgrade_btn:"⭐ Pro", limit_text:"Bugün: %d/15 çeviri",
    toast_copied:"Kopyalandı ✓", toast_limit:"Günlük 15 limit doldu! Pro'ya geçin ⭐",
    toast_no_text:"Resimde metin bulunamadı 🔍", toast_no_mic:"Tarayıcınız ses tanımayı desteklemiyor",
    toast_mic_denied:"Mikrofon erişimi reddedildi", toast_speak:"Okunuyor 🔊",
    toast_auto_on:"Otomatik okuma açık 🔊", toast_auto_off:"Otomatik okuma kapalı",
    toast_cleared:"Geçmiş temizlendi", toast_paid:"🎉 Pro etkinleştirildi! Sınırsız çeviri!",
    toast_cancelled:"Ödeme iptal edildi", toast_failed:"Ödeme başarısız",
    toast_invoice_err:"Fatura oluşturma hatası", toast_ocr_err:"Görüntü okuma hatası. Tekrar deneyin.",
    toast_translate_err:"Çeviri hatası. Tekrar deneyin.", toast_internet:"İnternet bağlantısını kontrol edin",
    toast_cam_denied:"Kamera erişimi reddedildi", toast_cam_nosup:"Canlı kamera desteklenmiyor",
    toast_ai_err:"AI sohbet hatası. Tekrar deneyin.", invoice_loading:"Fatura oluşturuluyor...",
    source_lang_title:"Kaynak dil", target_lang_title:"Hedef dil",
    owner_toast:"👑 Yönetici — sınırsız Pro!", pro_until_toast:"💎 Pro — %s tarihine kadar",
    lang_ru:"Rus", lang_en:"İng", lang_tr:"Türk", lang_kk:"Kaz",
    lang_tg:"Tac", lang_ky:"Kır", lang_hi:"Hint", lang_uz:"Özb",
    p_hello:"Merhaba", p_thanks:"Teşekkür", p_work:"İş vakti", p_salary:"Maaş",
    p_help:"Yardım", p_hospital:"Hastane", p_sorry:"Özür", p_price:"Fiyat",
    more_tab:"Daha fazla", more_pdf:"PDF çeviri", more_feedback:"Öneriler & Şikayetler",
    more_donate:"Bağış", more_ai_sub:"Akıllı asistan", more_pro:"Pro abonelik",
    more_pro_sub:"Sınırsız çeviri", more_feedback_sub:"Görüşünüzü paylaşın",
    more_donate_sub:"Projeyi destekleyin",
    cam_pdf:"PDF / Kitap", cam_pdf_sub:"Çok sayfalı çeviri",
    fb_suggestion:"Öneri", fb_complaint:"Şikayet", fb_bug:"Hata", fb_praise:"Övgü",
    fb_placeholder:"Görüşünüzü yazın...", fb_send:"📤 Gönder",
    donate_title:"Bağış yapın", donate_sub:"Uygulamanın gelişimine katkıda bulunun",
    dc_copy:"Kopyala", dc_copied:"Kopyalandı ✓",
    toast_fb_sent:"Gönderildi! Teşekkürler ✓", toast_fb_err:"Gönderme hatası. Tekrar deneyin.",
    pdf_reading:"PDF sayfaları okunuyor...", pdf_translating:"Sayfalar çevriliyor...",
    pdf_done:"PDF çevirisi tamamlandı!", pdf_page:"sayfa",
    ad_text:"📢 Reklam yeri · İletişim: @Ai_migrant_bot",
    pro_f2:"50+ dil çevirisi",
  },
  kk: {
    translate_btn:"Аудару", idle_text:"Аударма осында пайда болады",
    loading:"Аударылуда...", ocr_loading:"Сурет оқылуда...",
    quick_phrases:"⚡ Жылдам сөздер", chat_tab:"Сөйлесу", camera_tab:"Камера",
    history_title:"Тарих", clear:"Тазалау", history_empty:"Тарих бос",
    history_empty_sub:"Аудармалар осында сақталады", select_lang:"Тіл таңдау",
    app_lang_title:"Қолданба тілі", mic_title:"Сөйлеңіз...",
    mic_stop:"✓ Дайын — Аудару", cam_menu_title:"Сурет аудармасы 📷",
    cam_camera:"Камера", cam_camera_sub:"Сурет түсіріп аудар",
    cam_gallery:"Галерея", cam_gallery_sub:"Галереядан таңда",
    cam_live:"Тікелей", cam_live_sub:"Нақты уақыт аудармасы",
    close:"✕ Жабу", cam_translate:"📷 Аудару",
    ocr_tag:"Суреттен оқылды", orig_text:"Түпнұсқа мәтін:",
    conv_title:"💬 Сөйлесу режимі", conv_hint:"Түймені басып сөйлеңіз",
    ai_chat_title:"🤖 AI Серіктес", lang_label:"Тіл:", topic_label:"Тақырып:",
    voice_label:"Дауыс:", topic_free:"🎯 Еркін", topic_work:"💼 Жұмыс",
    topic_life:"🌱 Өмір", topic_love:"❤️ Сүйіспеншілік", topic_daily:"🛒 Күнделікті",
    voice_female:"👩 Айгүл", voice_male:"👨 Нұрлан",
    ai_welcome:"Сәлем! Мен сіздің AI серіктесіңізмін. Тіл үйренуге көмектесемін!",
    ai_placeholder:"Жазыңыз немесе микрофон басыңыз...",
    pro_sub:"Шексіз AI аударма — Telegram Stars арқылы",
    pro_f1:"Шексіз күнделікті аударма (тегін: 15/күн)",
    pro_f2:"8 тіл аудармасы", pro_f3:"📷 Сурет & Тікелей камера",
    pro_f4:"🤖 AI серіктес — тіл үйрену",
    plan_1m:"1 ай", plan_3m:"3 ай", plan_12m:"12 ай",
    plan_popular:"Танымал", plan_best:"Үнемді",
    stars_info:"Telegram Stars — карта, Google Pay, Apple Pay қабылданады.",
    pay_btn:"Stars арқылы төлеу", pro_note:"Кез келген уақытта бас тарту",
    upgrade_btn:"⭐ Pro", limit_text:"Бүгін: %d/15 аударма",
    toast_copied:"Көшірілді ✓", toast_limit:"15 күнделікті лимит таусылды! Pro-ға өтіңіз ⭐",
    toast_no_text:"Суретте мәтін табылмады 🔍", toast_no_mic:"Браузер дауыс тануды қолдамайды",
    toast_mic_denied:"Микрофонға рұқсат берілмеді", toast_speak:"Оқылуда 🔊",
    toast_auto_on:"Автоматты оқу қосылды 🔊", toast_auto_off:"Автоматты оқу өшірілді",
    toast_cleared:"Тарих тазаланды", toast_paid:"🎉 Pro белсендірілді! Шексіз аударма!",
    toast_cancelled:"Төлем бас тартылды", toast_failed:"Төлем сәтсіз аяқталды",
    toast_invoice_err:"Шот жасау қатесі", toast_ocr_err:"Сурет оқу қатесі. Қайтадан үйреніңіз.",
    toast_translate_err:"Аударма қатесі. Қайтадан үйреніңіз.", toast_internet:"Интернет қосылымын тексеріңіз",
    toast_cam_denied:"Камераға рұқсат берілмеді", toast_cam_nosup:"Тікелей камера қолданылмайды",
    toast_ai_err:"AI сөйлесу қатесі. Қайтадан үйреніңіз.", invoice_loading:"Шот жасалуда...",
    source_lang_title:"Бастапқы тіл", target_lang_title:"Мақсатты тіл",
    owner_toast:"👑 Әкімші — шексіз Pro!", pro_until_toast:"💎 Pro — %s дейін",
    lang_ru:"Орыс", lang_en:"Ағыл", lang_tr:"Түрік", lang_kk:"Қаз",
    lang_tg:"Тәжік", lang_ky:"Қырғ", lang_hi:"Үнді", lang_uz:"Өзб",
    p_hello:"Сәлем", p_thanks:"Рахмет", p_work:"Жұмыс уақыты", p_salary:"Жалақы",
    p_help:"Көмек", p_hospital:"Аурухана", p_sorry:"Кешіріңіз", p_price:"Баға",
    more_tab:"Көбірек", more_pdf:"PDF аударма", more_feedback:"Ұсыныстар & Шағымдар",
    more_donate:"Демеу", more_ai_sub:"Ақылды көмекші", more_pro:"Pro жазылым",
    more_pro_sub:"Шексіз аударма", more_feedback_sub:"Пікіріңізді бөлісіңіз",
    more_donate_sub:"Жобаны қолдаңыз",
    cam_pdf:"PDF / Кітап", cam_pdf_sub:"Көп беттік аударма",
    fb_suggestion:"Ұсыныс", fb_complaint:"Шағым", fb_bug:"Қате", fb_praise:"Мақтау",
    fb_placeholder:"Пікіріңізді жазыңыз...", fb_send:"📤 Жіберу",
    donate_title:"Демеу жасаңыз", donate_sub:"Қолданбаның дамуына үлес қосыңыз",
    dc_copy:"Көшіру", dc_copied:"Көшірілді ✓",
    toast_fb_sent:"Жіберілді! Рахмет ✓", toast_fb_err:"Жіберу қатесі. Қайталаңыз.",
    pdf_reading:"PDF беттері оқылуда...", pdf_translating:"Беттер аударылуда...",
    pdf_done:"PDF аудармасы дайын!", pdf_page:"бет",
    ad_text:"📢 Жарнама орны · Байланыс: @Ai_migrant_bot",
    pro_f2:"50+ тіл аудармасы",
  },
  tg: {
    translate_btn:"Тарҷума кун", idle_text:"Тарҷума дар ин ҷо нишон дода мешавад",
    loading:"Тарҷума мешавад...", ocr_loading:"Расм хонда мешавад...",
    quick_phrases:"⚡ Иборахои зуд", chat_tab:"Сӯҳбат", camera_tab:"Камера",
    history_title:"Таърих", clear:"Тоза кунед", history_empty:"Таърих холист",
    history_empty_sub:"Тарҷумаҳо дар ин ҷо сохта мешаванд", select_lang:"Забон интихоб кунед",
    app_lang_title:"Забони барнома", mic_title:"Гӯед...",
    mic_stop:"✓ Тайёр — Тарҷума кун", cam_menu_title:"Тарҷумаи расм 📷",
    cam_camera:"Камера", cam_camera_sub:"Расм гирифта тарҷума кунед",
    cam_gallery:"Галерея", cam_gallery_sub:"Аз галерея интихоб кунед",
    cam_live:"Зинда", cam_live_sub:"Тарҷумаи вақти воқеӣ",
    close:"✕ Пӯшидан", cam_translate:"📷 Тарҷума кун",
    ocr_tag:"Аз расм хонда шуд", orig_text:"Матни аслӣ:",
    conv_title:"💬 Режими сӯҳбат", conv_hint:"Тугмаро пахш кунед ва гӯед",
    ai_chat_title:"🤖 AI Ҳамсӯҳбат", lang_label:"Забон:", topic_label:"Мавзӯ:",
    voice_label:"Овоз:", topic_free:"🎯 Озод", topic_work:"💼 Кор",
    topic_life:"🌱 Ҳаёт", topic_love:"❤️ Муҳаббат", topic_daily:"🛒 Ҳаррӯза",
    voice_female:"👩 Зарина", voice_male:"👨 Фирӯз",
    ai_welcome:"Салом! Ман AI ҳамсӯҳбати шумо ҳастам. Ба омӯхтани забон кумак мекунам!",
    ai_placeholder:"Нависед ё микрофонро пахш кунед...",
    pro_sub:"Тарҷумаи бепоёни AI — тавассути Telegram Stars",
    pro_f1:"Тарҷумаи бепоён (ройгон: 15/рӯз)",
    pro_f2:"8 забони тарҷума", pro_f3:"📷 Расм & Камераи зинда",
    pro_f4:"🤖 AI ҳамсӯҳбат — омӯзиши забон",
    plan_1m:"1 моҳ", plan_3m:"3 моҳ", plan_12m:"12 моҳ",
    plan_popular:"Маъмул", plan_best:"Иқтисодӣ",
    stars_info:"Telegram Stars — корт, Google Pay, Apple Pay қабул карда мешавад.",
    pay_btn:"Бо Stars пардохт кунед", pro_note:"Ҳар вақт бекор кардан мумкин",
    upgrade_btn:"⭐ Pro", limit_text:"Имрӯз: %d/15 тарҷума",
    toast_copied:"Нусхабардорӣ шуд ✓", toast_limit:"Лимити рӯзонаи 15 тамом шуд! Pro-ро фаъол кунед ⭐",
    toast_no_text:"Дар расм матн ёфт нашуд 🔍", toast_no_mic:"Браузери шумо шинохти нутқро дастгирӣ намекунад",
    toast_mic_denied:"Дастрасӣ ба микрофон рад шуд", toast_speak:"Хонда мешавад 🔊",
    toast_auto_on:"Хондани автоматӣ фаъол шуд 🔊", toast_auto_off:"Хондани автоматӣ хомӯш шуд",
    toast_cleared:"Таърих тоза шуд", toast_paid:"🎉 Pro фаъол шуд! Тарҷумаи бепоён!",
    toast_cancelled:"Пардохт бекор шуд", toast_failed:"Пардохт иҷро нашуд",
    toast_invoice_err:"Хатои сохтани ҳисобнома", toast_ocr_err:"Хатои хондани расм. Дубора кӯшиш кунед.",
    toast_translate_err:"Хатои тарҷума. Дубора кӯшиш кунед.", toast_internet:"Пайвасти интернетро санҷед",
    toast_cam_denied:"Дастрасӣ ба камера рад шуд", toast_cam_nosup:"Камераи зинда дастгирӣ намешавад",
    toast_ai_err:"Хатои сӯҳбати AI. Дубора кӯшиш кунед.", invoice_loading:"Ҳисобнома сохта мешавад...",
    source_lang_title:"Забони манба", target_lang_title:"Забони мақсад",
    owner_toast:"👑 Маъмур — Pro бепоён!", pro_until_toast:"💎 Pro — то %s",
    lang_ru:"Рус", lang_en:"Англ", lang_tr:"Турк", lang_kk:"Қаз",
    lang_tg:"Тоҷ", lang_ky:"Қирғ", lang_hi:"Ҳинд", lang_uz:"Ӯзб",
    p_hello:"Салом", p_thanks:"Ташаккур", p_work:"Вақти кор", p_salary:"Маош",
    p_help:"Ёрдам", p_hospital:"Беморхона", p_sorry:"Бубахшед", p_price:"Нарх",
    more_tab:"Бештар", more_pdf:"Тарҷумаи PDF", more_feedback:"Пешниҳодҳо & Шикоятҳо",
    more_donate:"Тӯҳфа", more_ai_sub:"Ёрдамчии зирак", more_pro:"Обунаи Pro",
    more_pro_sub:"Тарҷумаи бепоён", more_feedback_sub:"Фикри худро гӯед",
    more_donate_sub:"Лоиҳаро дастгирӣ кунед",
    cam_pdf:"PDF / Китоб", cam_pdf_sub:"Тарҷумаи бисёрсаҳифа",
    fb_suggestion:"Пешниҳод", fb_complaint:"Шикоят", fb_bug:"Хато", fb_praise:"Таъриф",
    fb_placeholder:"Фикри худро нависед...", fb_send:"📤 Фиристодан",
    donate_title:"Тӯҳфа диҳед", donate_sub:"Дар рушди барнома саҳм гузоред",
    dc_copy:"Нусха", dc_copied:"Нусхабардорӣ шуд ✓",
    toast_fb_sent:"Фиристода шуд! Ташаккур ✓", toast_fb_err:"Хатои фиристодан. Дубора кӯшиш кунед.",
    pdf_reading:"Саҳифаҳои PDF хонда мешаванд...", pdf_translating:"Саҳифаҳо тарҷума мешаванд...",
    pdf_done:"Тарҷумаи PDF тайёр!", pdf_page:"саҳ",
    ad_text:"📢 Ҷои реклама · Тамос: @Ai_migrant_bot",
    pro_f2:"50+ забони тарҷума",
  },
  ky: {
    translate_btn:"Которуу", idle_text:"Котормо бул жерде пайда болот",
    loading:"Которулуп жатат...", ocr_loading:"Сүрөт окулуп жатат...",
    quick_phrases:"⚡ Тез сүйлөмдөр", chat_tab:"Аңгеме", camera_tab:"Камера",
    history_title:"Тарых", clear:"Тазалоо", history_empty:"Тарых бош",
    history_empty_sub:"Котормолор бул жерде сакталат", select_lang:"Тил тандоо",
    app_lang_title:"Колдонмо тили", mic_title:"Сүйлөңүз...",
    mic_stop:"✓ Даяр — Которуу", cam_menu_title:"Сүрөт котормосу 📷",
    cam_camera:"Камера", cam_camera_sub:"Сүрөт тартып кот",
    cam_gallery:"Галерея", cam_gallery_sub:"Галереядан тандоо",
    cam_live:"Түздөн-түз", cam_live_sub:"Реалдуу убакыт котормосу",
    close:"✕ Жабуу", cam_translate:"📷 Которуу",
    ocr_tag:"Сүрөттөн окулду", orig_text:"Түп текст:",
    conv_title:"💬 Аңгеме режими", conv_hint:"Баскычты басып сүйлөңүз",
    ai_chat_title:"🤖 AI Сырдаш", lang_label:"Тил:", topic_label:"Теме:",
    voice_label:"Үн:", topic_free:"🎯 Эркин", topic_work:"💼 Иш",
    topic_life:"🌱 Жашоо", topic_love:"❤️ Сүйүү", topic_daily:"🛒 Күнүмдүк",
    voice_female:"👩 Айзат", voice_male:"👨 Бекзат",
    ai_welcome:"Саламатсызбы! Мен сиздин AI сырдашыңызмын. Тил үйрөнүүгө жардам берем!",
    ai_placeholder:"Жазыңыз же микрофон басыңыз...",
    pro_sub:"Чексиз AI котормо — Telegram Stars аркылуу",
    pro_f1:"Чексиз күнүмдүк котормо (бекер: 15/күн)",
    pro_f2:"8 тил котормосу", pro_f3:"📷 Сүрөт & Түздөн-түз камера",
    pro_f4:"🤖 AI сырдаш — тил үйрөнүү",
    plan_1m:"1 ай", plan_3m:"3 ай", plan_12m:"12 ай",
    plan_popular:"Популярдуу", plan_best:"Арзандуу",
    stars_info:"Telegram Stars — карта, Google Pay, Apple Pay кабыл алынат.",
    pay_btn:"Stars менен төлөө", pro_note:"Каалаган убакытта жокко чыгаруу",
    upgrade_btn:"⭐ Pro", limit_text:"Бүгүн: %d/15 котормо",
    toast_copied:"Көчүрүлдү ✓", toast_limit:"Күнүмдүк 15 лимит бүттү! Pro-го өтүңүз ⭐",
    toast_no_text:"Сүрөттө текст табылган жок 🔍", toast_no_mic:"Браузер үн таанууну колдобойт",
    toast_mic_denied:"Микрофонго уруксат берилген жок", toast_speak:"Окулуп жатат 🔊",
    toast_auto_on:"Авто окуу күйдүрүлдү 🔊", toast_auto_off:"Авто окуу өчүрүлдү",
    toast_cleared:"Тарых тазаланды", toast_paid:"🎉 Pro иштетилди! Чексиз котормо!",
    toast_cancelled:"Төлөм жокко чыгарылды", toast_failed:"Төлөм ишке ашкан жок",
    toast_invoice_err:"Эсеп-кысап жаратуу катасы", toast_ocr_err:"Сүрөт окуу катасы. Кайра аракет кылыңыз.",
    toast_translate_err:"Котормо катасы. Кайра аракет кылыңыз.", toast_internet:"Интернет туташуусун текшериңиз",
    toast_cam_denied:"Камерага уруксат берилген жок", toast_cam_nosup:"Түздөн-түз камера колдонулбайт",
    toast_ai_err:"AI аңгеме катасы. Кайра аракет кылыңыз.", invoice_loading:"Эсеп-кысап жаратылып жатат...",
    source_lang_title:"Баштапкы тил", target_lang_title:"Максат тили",
    owner_toast:"👑 Администратор — чексиз Pro!", pro_until_toast:"💎 Pro — %s чейин",
    lang_ru:"Орус", lang_en:"Агл", lang_tr:"Түрк", lang_kk:"Каз",
    lang_tg:"Тажик", lang_ky:"Кырг", lang_hi:"Инд", lang_uz:"Өзб",
    p_hello:"Саламатсызбы", p_thanks:"Рахмат", p_work:"Иш убактысы", p_salary:"Айлык",
    p_help:"Жардам", p_hospital:"Ооруканасы", p_sorry:"Кечиресиз", p_price:"Баасы",
    more_tab:"Дагы", more_pdf:"PDF которуу", more_feedback:"Сунуштар & Даттоолор",
    more_donate:"Жардам", more_ai_sub:"Акылдуу жардамчы", more_pro:"Pro жазылуу",
    more_pro_sub:"Чексиз которуу", more_feedback_sub:"Пикириңизди бөлүшүңүз",
    more_donate_sub:"Долбоорду колдогула",
    cam_pdf:"PDF / Китеп", cam_pdf_sub:"Көп барактуу которуу",
    fb_suggestion:"Сунуш", fb_complaint:"Даттоо", fb_bug:"Ката", fb_praise:"Мактоо",
    fb_placeholder:"Пикириңизди жазыңыз...", fb_send:"📤 Жөнөтүү",
    donate_title:"Жардам бериңиз", donate_sub:"Колдонмонун өнүгүшүнө салым кошуңуз",
    dc_copy:"Көчүрүү", dc_copied:"Көчүрүлдү ✓",
    toast_fb_sent:"Жөнөтүлдү! Рахмат ✓", toast_fb_err:"Жөнөтүү катасы. Кайра аракет кылыңыз.",
    pdf_reading:"PDF барактары окулуп жатат...", pdf_translating:"Барактар которулуп жатат...",
    pdf_done:"PDF которуу бүттү!", pdf_page:"бет",
    ad_text:"📢 Жарнама орду · Байланыш: @Ai_migrant_bot",
    pro_f2:"50+ тилде которуу",
  },
  hi: {
    translate_btn:"अनुवाद", idle_text:"अनुवाद यहाँ दिखेगा",
    loading:"अनुवाद हो रहा है...", ocr_loading:"छवि पढ़ी जा रही है...",
    quick_phrases:"⚡ त्वरित वाक्यांश", chat_tab:"बातचीत", camera_tab:"कैमरा",
    history_title:"इतिहास", clear:"साफ करें", history_empty:"इतिहास खाली है",
    history_empty_sub:"अनुवाद यहाँ सहेजे जाते हैं", select_lang:"भाषा चुनें",
    app_lang_title:"ऐप की भाषा", mic_title:"बोलिए...",
    mic_stop:"✓ तैयार — अनुवाद करें", cam_menu_title:"फोटो अनुवाद 📷",
    cam_camera:"कैमरा", cam_camera_sub:"फोटो लेकर अनुवाद करें",
    cam_gallery:"गैलरी", cam_gallery_sub:"गैलरी से चुनें",
    cam_live:"लाइव", cam_live_sub:"रीयल-टाइम अनुवाद",
    close:"✕ बंद करें", cam_translate:"📷 अनुवाद",
    ocr_tag:"फोटो से पढ़ा गया", orig_text:"मूल पाठ:",
    conv_title:"💬 बातचीत मोड", conv_hint:"बटन दबाएं और बोलें",
    ai_chat_title:"🤖 AI चैट पार्टनर", lang_label:"भाषा:", topic_label:"विषय:",
    voice_label:"आवाज़:", topic_free:"🎯 मुक्त", topic_work:"💼 काम",
    topic_life:"🌱 जीवन", topic_love:"❤️ प्यार", topic_daily:"🛒 दैनिक",
    voice_female:"👩 प्रिया", voice_male:"👨 राज",
    ai_welcome:"नमस्ते! मैं आपका AI चैट पार्टनर हूं। भाषा सीखने में मदद करूंगा!",
    ai_placeholder:"लिखें या माइक्रोफ़ोन दबाएं...",
    pro_sub:"असीमित AI अनुवाद — Telegram Stars के ज़रिए",
    pro_f1:"असीमित दैनिक अनुवाद (मुफ़्त: 15/दिन)",
    pro_f2:"8 भाषाओं में अनुवाद", pro_f3:"📷 फोटो और लाइव कैमरा",
    pro_f4:"🤖 AI चैट पार्टनर — भाषा सीखें",
    plan_1m:"1 महीना", plan_3m:"3 महीने", plan_12m:"12 महीने",
    plan_popular:"लोकप्रिय", plan_best:"बेस्ट वैल्यू",
    stars_info:"Telegram Stars — कार्ड, Google Pay, Apple Pay स्वीकार किया जाता है।",
    pay_btn:"Stars से भुगतान", pro_note:"कभी भी रद्द करें",
    upgrade_btn:"⭐ Pro", limit_text:"आज: %d/15 अनुवाद",
    toast_copied:"कॉपी किया ✓", toast_limit:"दैनिक 15 की सीमा समाप्त! Pro में अपग्रेड करें ⭐",
    toast_no_text:"छवि में कोई पाठ नहीं मिला 🔍", toast_no_mic:"आपका ब्राउज़र वाक् पहचान का समर्थन नहीं करता",
    toast_mic_denied:"माइक्रोफ़ोन पहुंच अस्वीकृत", toast_speak:"पढ़ा जा रहा है 🔊",
    toast_auto_on:"ऑटो-रीड चालू 🔊", toast_auto_off:"ऑटो-रीड बंद",
    toast_cleared:"इतिहास साफ़ हुआ", toast_paid:"🎉 Pro सक्रिय! असीमित अनुवाद!",
    toast_cancelled:"भुगतान रद्द", toast_failed:"भुगतान विफल",
    toast_invoice_err:"इनवॉइस बनाने में त्रुटि", toast_ocr_err:"छवि पढ़ने में त्रुटि। पुनः प्रयास करें।",
    toast_translate_err:"अनुवाद त्रुटि। पुनः प्रयास करें।", toast_internet:"अपना इंटरनेट कनेक्शन जांचें",
    toast_cam_denied:"कैमरा पहुंच अस्वीकृत", toast_cam_nosup:"लाइव कैमरा समर्थित नहीं",
    toast_ai_err:"AI चैट त्रुटि। पुनः प्रयास करें।", invoice_loading:"इनवॉइस बनाया जा रहा है...",
    source_lang_title:"स्रोत भाषा", target_lang_title:"लक्ष्य भाषा",
    owner_toast:"👑 व्यवस्थापक — असीमित Pro!", pro_until_toast:"💎 Pro — %s तक",
    lang_ru:"रूसी", lang_en:"अंग्रेज़ी", lang_tr:"तुर्की", lang_kk:"कज़ाख",
    lang_tg:"ताजिक", lang_ky:"किर्गिज़", lang_hi:"हिन्दी", lang_uz:"उज़्बेक",
    p_hello:"नमस्ते", p_thanks:"धन्यवाद", p_work:"काम का समय", p_salary:"वेतन",
    p_help:"मदद", p_hospital:"अस्पताल", p_sorry:"माफ़ कीजिए", p_price:"कीमत",
    more_tab:"और अधिक", more_pdf:"PDF अनुवाद", more_feedback:"सुझाव & शिकायतें",
    more_donate:"दान", more_ai_sub:"स्मार्ट सहायक", more_pro:"Pro सदस्यता",
    more_pro_sub:"असीमित अनुवाद", more_feedback_sub:"अपनी राय साझा करें",
    more_donate_sub:"परियोजना का समर्थन करें",
    cam_pdf:"PDF / पुस्तक", cam_pdf_sub:"बहु-पृष्ठ अनुवाद",
    fb_suggestion:"सुझाव", fb_complaint:"शिकायत", fb_bug:"बग", fb_praise:"प्रशंसा",
    fb_placeholder:"अपनी राय लिखें...", fb_send:"📤 भेजें",
    donate_title:"दान करें", donate_sub:"ऐप के विकास में योगदान करें",
    dc_copy:"कॉपी", dc_copied:"कॉपी किया ✓",
    toast_fb_sent:"भेजा गया! धन्यवाद ✓", toast_fb_err:"भेजने में त्रुटि। पुनः प्रयास करें।",
    pdf_reading:"PDF पृष्ठ पढ़े जा रहे हैं...", pdf_translating:"पृष्ठों का अनुवाद हो रहा है...",
    pdf_done:"PDF अनुवाद तैयार!", pdf_page:"पृष्ठ",
    ad_text:"📢 विज्ञापन यहाँ · संपर्क: @Ai_migrant_bot",
    pro_f2:"50+ भाषाओं में अनुवाद",
  },
  az: {
    translate_btn:"Tərcümə et", idle_text:"Tərcümə burada görünəcək",
    loading:"Tərcümə edilir...", ocr_loading:"Şəkil oxunur...",
    quick_phrases:"⚡ Sürətli ifadələr", chat_tab:"Söhbət", camera_tab:"Kamera",
    history_title:"Tarix", clear:"Təmizlə", history_empty:"Tarix boşdur",
    history_empty_sub:"Tərcümələr burada saxlanılır", select_lang:"Dil seçin",
    app_lang_title:"Tətbiq dili", mic_title:"Danışın...",
    mic_stop:"✓ Hazır — Tərcümə et", cam_menu_title:"Şəkil tərcüməsi 📷",
    cam_camera:"Kamera", cam_camera_sub:"Şəkil çəkib tərcümə et",
    cam_gallery:"Qalereya", cam_gallery_sub:"Qalereyadan seçin",
    cam_live:"Canlı", cam_live_sub:"Real vaxt tərcüməsi",
    close:"✕ Bağla", cam_translate:"📷 Tərcümə et",
    ocr_tag:"Şəkildən oxundu", orig_text:"Orijinal mətn:",
    conv_title:"💬 Söhbət rejimi", conv_hint:"Düyməni basıb danışın",
    ai_chat_title:"🤖 AI Söhbət Ortağı", lang_label:"Dil:", topic_label:"Mövzu:",
    voice_label:"Səs:", topic_free:"🎯 Sərbəst", topic_work:"💼 İş",
    topic_life:"🌱 Həyat", topic_love:"❤️ Sevgi", topic_daily:"🛒 Gündəlik",
    voice_female:"👩 Aynur", voice_male:"👨 Kamran",
    ai_welcome:"Salam! Mən sizin AI söhbət ortağınızam. Dil öyrənməyə kömək edəcəyəm!",
    ai_placeholder:"Yazın və ya mikrofona basın...",
    pro_sub:"Limitsiz AI tərcümə — Telegram Stars vasitəsilə",
    pro_f1:"Limitsiz gündəlik tərcümə (pulsuz: 15/gün)",
    pro_f2:"50+ dil tərcüməsi", pro_f3:"📷 Şəkil & Canlı kamera",
    pro_f4:"🤖 AI söhbət ortağı — dil öyrənmə",
    plan_1m:"1 ay", plan_3m:"3 ay", plan_12m:"12 ay",
    plan_popular:"Məşhur", plan_best:"Sərfəli",
    stars_info:"Telegram Stars — kart, Google Pay, Apple Pay qəbul edilir.",
    pay_btn:"Stars ilə ödəyin", pro_note:"İstənilən vaxt ləğv edin",
    upgrade_btn:"⭐ Pro", limit_text:"Bu gün: %d/15 tərcümə",
    toast_copied:"Kopyalandı ✓", toast_limit:"15 günlük limit bitdi! Pro-ya keçin ⭐",
    toast_no_text:"Şəkildə mətn tapılmadı 🔍", toast_no_mic:"Brauzeriniz nitq tanımağı dəstəkləmir",
    toast_mic_denied:"Mikrofona giriş rədd edildi", toast_speak:"Oxunur 🔊",
    toast_auto_on:"Avtomatik oxuma açıldı 🔊", toast_auto_off:"Avtomatik oxuma bağlandı",
    toast_cleared:"Tarix təmizləndi", toast_paid:"🎉 Pro aktivləşdi! Limitsiz tərcümə!",
    toast_cancelled:"Ödəniş ləğv edildi", toast_failed:"Ödəniş uğursuz oldu",
    toast_invoice_err:"Faktura yaratma xətası", toast_ocr_err:"Şəkil oxuma xətası. Yenidən cəhd edin.",
    toast_translate_err:"Tərcümə xətası. Yenidən cəhd edin.", toast_internet:"İnternet bağlantısını yoxlayın",
    toast_cam_denied:"Kameraya giriş rədd edildi", toast_cam_nosup:"Canlı kamera dəstəklənmir",
    toast_ai_err:"AI söhbət xətası. Yenidən cəhd edin.", invoice_loading:"Faktura yaradılır...",
    source_lang_title:"Mənbə dil", target_lang_title:"Hədəf dil",
    owner_toast:"👑 Admin — limitsiz Pro!", pro_until_toast:"💎 Pro — %s tarixinə kimi",
    lang_ru:"Rus", lang_en:"İng", lang_tr:"Türk", lang_kk:"Qaz",
    lang_tg:"Tac", lang_ky:"Qır", lang_hi:"Hind", lang_uz:"Özb",
    p_hello:"Salam", p_thanks:"Təşəkkür", p_work:"İş vaxtı", p_salary:"Maaş",
    p_help:"Kömək", p_hospital:"Xəstəxana", p_sorry:"Bağışlayın", p_price:"Qiymət",
    more_tab:"Daha çox", more_pdf:"PDF tərcümə", more_feedback:"Təkliflər & Şikayətlər",
    more_donate:"Bağış", more_ai_sub:"Ağıllı köməkçi", more_pro:"Pro abunə",
    more_pro_sub:"Limitsiz tərcümə", more_feedback_sub:"Rəyinizi bildirin",
    more_donate_sub:"Layihəni dəstəkləyin",
    cam_pdf:"PDF / Kitab", cam_pdf_sub:"Çox səhifəli tərcümə",
    fb_suggestion:"Təklif", fb_complaint:"Şikayət", fb_bug:"Xəta", fb_praise:"Tərifnamə",
    fb_placeholder:"Rəyinizi yazın...", fb_send:"📤 Göndər",
    donate_title:"Bağış edin", donate_sub:"Tətbiqin inkişafına töhfə verin",
    dc_copy:"Kopyala", dc_copied:"Kopyalandı ✓",
    toast_fb_sent:"Göndərildi! Təşəkkür ✓", toast_fb_err:"Göndərmə xətası. Yenidən cəhd edin.",
    pdf_reading:"PDF səhifələri oxunur...", pdf_translating:"Səhifələr tərcümə edilir...",
    pdf_done:"PDF tərcüməsi hazırdır!", pdf_page:"səh",
    ad_text:"📢 Reklam yeri · Əlaqə: @Ai_migrant_bot",
  },
  de: {
    translate_btn:"Übersetzen", idle_text:"Übersetzung erscheint hier",
    loading:"Wird übersetzt...", ocr_loading:"Bild wird gelesen...",
    quick_phrases:"⚡ Schnellphrasen", chat_tab:"Chat", camera_tab:"Kamera",
    history_title:"Verlauf", clear:"Löschen", history_empty:"Verlauf ist leer",
    history_empty_sub:"Übersetzungen werden hier gespeichert", select_lang:"Sprache wählen",
    app_lang_title:"App-Sprache", mic_title:"Sprechen Sie...",
    mic_stop:"✓ Fertig — Übersetzen", cam_menu_title:"Foto-Übersetzung 📷",
    cam_camera:"Kamera", cam_camera_sub:"Foto aufnehmen und übersetzen",
    cam_gallery:"Galerie", cam_gallery_sub:"Aus Galerie wählen",
    cam_live:"Live", cam_live_sub:"Echtzeit-Übersetzung",
    close:"✕ Schließen", cam_translate:"📷 Übersetzen",
    ocr_tag:"Aus Foto gelesen", orig_text:"Originaltext:",
    conv_title:"💬 Gesprächsmodus", conv_hint:"Taste drücken und sprechen",
    ai_chat_title:"🤖 AI Gesprächspartner", lang_label:"Sprache:", topic_label:"Thema:",
    voice_label:"Stimme:", topic_free:"🎯 Frei", topic_work:"💼 Arbeit",
    topic_life:"🌱 Leben", topic_love:"❤️ Liebe", topic_daily:"🛒 Alltag",
    voice_female:"👩 Anna", voice_male:"👨 Klaus",
    ai_welcome:"Hallo! Ich bin Ihr AI-Gesprächspartner. Ich helfe Ihnen beim Sprachenlernen!",
    ai_placeholder:"Schreiben oder Mikrofon drücken...",
    pro_sub:"Unbegrenzte KI-Übersetzung — über Telegram Stars",
    pro_f1:"Unbegrenzte tägliche Übersetzungen (kostenlos: 15/Tag)",
    pro_f2:"50+ Sprachen", pro_f3:"📷 Foto & Live-Kamera",
    pro_f4:"🤖 KI-Gesprächspartner — Sprachen lernen",
    plan_1m:"1 Monat", plan_3m:"3 Monate", plan_12m:"12 Monate",
    plan_popular:"Beliebt", plan_best:"Bester Wert",
    stars_info:"Telegram Stars — Karte, Google Pay, Apple Pay akzeptiert.",
    pay_btn:"Mit Stars bezahlen", pro_note:"Jederzeit kündigen",
    upgrade_btn:"⭐ Pro", limit_text:"Heute: %d/15 Übersetzungen",
    toast_copied:"Kopiert ✓", toast_limit:"Tageslimit von 15 erreicht! Auf Pro upgraden ⭐",
    toast_no_text:"Kein Text im Bild gefunden 🔍", toast_no_mic:"Ihr Browser unterstützt keine Spracherkennung",
    toast_mic_denied:"Mikrofonzugriff verweigert", toast_speak:"Wird gelesen 🔊",
    toast_auto_on:"Auto-Lesen aktiviert 🔊", toast_auto_off:"Auto-Lesen deaktiviert",
    toast_cleared:"Verlauf gelöscht", toast_paid:"🎉 Pro aktiviert! Unbegrenzte Übersetzungen!",
    toast_cancelled:"Zahlung abgebrochen", toast_failed:"Zahlung fehlgeschlagen",
    toast_invoice_err:"Fehler beim Erstellen der Rechnung", toast_ocr_err:"Fehler beim Lesen des Bildes. Erneut versuchen.",
    toast_translate_err:"Übersetzungsfehler. Erneut versuchen.", toast_internet:"Internetverbindung prüfen",
    toast_cam_denied:"Kamerazugriff verweigert", toast_cam_nosup:"Live-Kamera nicht unterstützt",
    toast_ai_err:"KI-Chat-Fehler. Erneut versuchen.", invoice_loading:"Rechnung wird erstellt...",
    source_lang_title:"Quellsprache", target_lang_title:"Zielsprache",
    owner_toast:"👑 Admin — unbegrenztes Pro!", pro_until_toast:"💎 Pro — bis %s",
    lang_ru:"Rus", lang_en:"Eng", lang_tr:"Tür", lang_kk:"Kas",
    lang_tg:"Tad", lang_ky:"Kir", lang_hi:"Hin", lang_uz:"Usb",
    p_hello:"Hallo", p_thanks:"Danke", p_work:"Arbeitszeit", p_salary:"Gehalt",
    p_help:"Hilfe", p_hospital:"Krankenhaus", p_sorry:"Entschuldigung", p_price:"Preis",
    more_tab:"Mehr", more_pdf:"PDF-Übersetzung", more_feedback:"Vorschläge & Beschwerden",
    more_donate:"Spenden", more_ai_sub:"Intelligenter Assistent", more_pro:"Pro-Abonnement",
    more_pro_sub:"Unbegrenzte Übersetzung", more_feedback_sub:"Teilen Sie Ihre Meinung",
    more_donate_sub:"Projekt unterstützen",
    cam_pdf:"PDF / Buch", cam_pdf_sub:"Mehrseitige Übersetzung",
    fb_suggestion:"Vorschlag", fb_complaint:"Beschwerde", fb_bug:"Fehler", fb_praise:"Lob",
    fb_placeholder:"Schreiben Sie Ihr Feedback...", fb_send:"📤 Senden",
    donate_title:"Spenden Sie", donate_sub:"Unterstützen Sie die Entwicklung der App",
    dc_copy:"Kopieren", dc_copied:"Kopiert ✓",
    toast_fb_sent:"Gesendet! Danke ✓", toast_fb_err:"Sendefehler. Erneut versuchen.",
    pdf_reading:"PDF-Seiten werden gelesen...", pdf_translating:"Seiten werden übersetzt...",
    pdf_done:"PDF-Übersetzung fertig!", pdf_page:"S.",
    ad_text:"📢 Werbeplatz · Kontakt: @Ai_migrant_bot",
  },
  fr: {
    translate_btn:"Traduire", idle_text:"La traduction apparaît ici",
    loading:"Traduction en cours...", ocr_loading:"Lecture de l'image...",
    quick_phrases:"⚡ Phrases rapides", chat_tab:"Discussion", camera_tab:"Caméra",
    history_title:"Historique", clear:"Effacer", history_empty:"Historique vide",
    history_empty_sub:"Les traductions sont enregistrées ici", select_lang:"Choisir la langue",
    app_lang_title:"Langue de l'app", mic_title:"Parlez...",
    mic_stop:"✓ Prêt — Traduire", cam_menu_title:"Traduction photo 📷",
    cam_camera:"Caméra", cam_camera_sub:"Prendre une photo et traduire",
    cam_gallery:"Galerie", cam_gallery_sub:"Choisir dans la galerie",
    cam_live:"Direct", cam_live_sub:"Traduction en temps réel",
    close:"✕ Fermer", cam_translate:"📷 Traduire",
    ocr_tag:"Lu depuis la photo", orig_text:"Texte original :",
    conv_title:"💬 Mode conversation", conv_hint:"Appuyez sur un bouton et parlez",
    ai_chat_title:"🤖 Partenaire IA", lang_label:"Langue :", topic_label:"Sujet :",
    voice_label:"Voix :", topic_free:"🎯 Libre", topic_work:"💼 Travail",
    topic_life:"🌱 Vie", topic_love:"❤️ Amour", topic_daily:"🛒 Quotidien",
    voice_female:"👩 Sophie", voice_male:"👨 Pierre",
    ai_welcome:"Bonjour ! Je suis votre partenaire IA. Je vous aiderai à apprendre les langues !",
    ai_placeholder:"Écrivez ou appuyez sur le micro...",
    pro_sub:"Traduction IA illimitée — via Telegram Stars",
    pro_f1:"Traductions quotidiennes illimitées (gratuit : 15/jour)",
    pro_f2:"50+ langues", pro_f3:"📷 Photo & Caméra en direct",
    pro_f4:"🤖 Partenaire IA — apprentissage des langues",
    plan_1m:"1 mois", plan_3m:"3 mois", plan_12m:"12 mois",
    plan_popular:"Populaire", plan_best:"Meilleur rapport",
    stars_info:"Telegram Stars — carte, Google Pay, Apple Pay acceptés.",
    pay_btn:"Payer avec Stars", pro_note:"Annulez à tout moment",
    upgrade_btn:"⭐ Pro", limit_text:"Aujourd'hui : %d/15 traductions",
    toast_copied:"Copié ✓", toast_limit:"Limite de 15 atteinte ! Passez à Pro ⭐",
    toast_no_text:"Aucun texte trouvé dans l'image 🔍", toast_no_mic:"Votre navigateur ne supporte pas la reconnaissance vocale",
    toast_mic_denied:"Accès au micro refusé", toast_speak:"Lecture en cours 🔊",
    toast_auto_on:"Lecture auto activée 🔊", toast_auto_off:"Lecture auto désactivée",
    toast_cleared:"Historique effacé", toast_paid:"🎉 Pro activé ! Traductions illimitées !",
    toast_cancelled:"Paiement annulé", toast_failed:"Paiement échoué",
    toast_invoice_err:"Erreur de création de facture", toast_ocr_err:"Erreur de lecture de l'image. Réessayez.",
    toast_translate_err:"Erreur de traduction. Réessayez.", toast_internet:"Vérifiez votre connexion internet",
    toast_cam_denied:"Accès à la caméra refusé", toast_cam_nosup:"Caméra en direct non supportée",
    toast_ai_err:"Erreur IA. Réessayez.", invoice_loading:"Création de la facture...",
    source_lang_title:"Langue source", target_lang_title:"Langue cible",
    owner_toast:"👑 Admin — Pro illimité !", pro_until_toast:"💎 Pro — jusqu'au %s",
    lang_ru:"Rus", lang_en:"Ang", lang_tr:"Tur", lang_kk:"Kaz",
    lang_tg:"Tad", lang_ky:"Kir", lang_hi:"Hin", lang_uz:"Ouz",
    p_hello:"Bonjour", p_thanks:"Merci", p_work:"Horaire de travail", p_salary:"Salaire",
    p_help:"Aide", p_hospital:"Hôpital", p_sorry:"Excusez-moi", p_price:"Prix",
    more_tab:"Plus", more_pdf:"Traduction PDF", more_feedback:"Suggestions & Plaintes",
    more_donate:"Don", more_ai_sub:"Assistant intelligent", more_pro:"Abonnement Pro",
    more_pro_sub:"Traduction illimitée", more_feedback_sub:"Partagez votre avis",
    more_donate_sub:"Soutenez le projet",
    cam_pdf:"PDF / Livre", cam_pdf_sub:"Traduction multi-pages",
    fb_suggestion:"Suggestion", fb_complaint:"Plainte", fb_bug:"Bug", fb_praise:"Éloge",
    fb_placeholder:"Écrivez votre avis...", fb_send:"📤 Envoyer",
    donate_title:"Faire un don", donate_sub:"Soutenez le développement de l'application",
    dc_copy:"Copier", dc_copied:"Copié ✓",
    toast_fb_sent:"Envoyé ! Merci ✓", toast_fb_err:"Erreur d'envoi. Réessayez.",
    pdf_reading:"Lecture des pages PDF...", pdf_translating:"Traduction des pages...",
    pdf_done:"Traduction PDF terminée !", pdf_page:"p.",
    ad_text:"📢 Espace pub · Contact : @Ai_migrant_bot",
  },
  id: {
    translate_btn:"Terjemahkan", idle_text:"Terjemahan muncul di sini",
    loading:"Sedang menerjemahkan...", ocr_loading:"Membaca gambar...",
    quick_phrases:"⚡ Frasa cepat", chat_tab:"Obrolan", camera_tab:"Kamera",
    history_title:"Riwayat", clear:"Hapus", history_empty:"Riwayat kosong",
    history_empty_sub:"Terjemahan disimpan di sini", select_lang:"Pilih bahasa",
    app_lang_title:"Bahasa app", mic_title:"Silakan bicara...",
    mic_stop:"✓ Selesai — Terjemahkan", cam_menu_title:"Terjemahan foto 📷",
    cam_camera:"Kamera", cam_camera_sub:"Foto dan terjemahkan",
    cam_gallery:"Galeri", cam_gallery_sub:"Pilih dari galeri",
    cam_live:"Langsung", cam_live_sub:"Terjemahan real-time",
    close:"✕ Tutup", cam_translate:"📷 Terjemahkan",
    ocr_tag:"Dibaca dari foto", orig_text:"Teks asli:",
    conv_title:"💬 Mode percakapan", conv_hint:"Tekan tombol dan bicara",
    ai_chat_title:"🤖 Mitra AI", lang_label:"Bahasa:", topic_label:"Topik:",
    voice_label:"Suara:", topic_free:"🎯 Bebas", topic_work:"💼 Kerja",
    topic_life:"🌱 Kehidupan", topic_love:"❤️ Cinta", topic_daily:"🛒 Sehari-hari",
    voice_female:"👩 Sari", voice_male:"👨 Budi",
    ai_welcome:"Halo! Saya mitra AI Anda. Saya akan membantu Anda belajar bahasa!",
    ai_placeholder:"Ketik atau tekan mikrofon...",
    pro_sub:"Terjemahan AI tak terbatas — via Telegram Stars",
    pro_f1:"Terjemahan harian tak terbatas (gratis: 15/hari)",
    pro_f2:"50+ bahasa terjemahan", pro_f3:"📷 Foto & Kamera langsung",
    pro_f4:"🤖 Mitra AI — belajar bahasa",
    plan_1m:"1 bulan", plan_3m:"3 bulan", plan_12m:"12 bulan",
    plan_popular:"Populer", plan_best:"Terbaik",
    stars_info:"Telegram Stars — kartu, Google Pay, Apple Pay diterima.",
    pay_btn:"Bayar dengan Stars", pro_note:"Batalkan kapan saja",
    upgrade_btn:"⭐ Pro", limit_text:"Hari ini: %d/15 terjemahan",
    toast_copied:"Disalin ✓", toast_limit:"Batas harian 15 tercapai! Upgrade ke Pro ⭐",
    toast_no_text:"Tidak ada teks di gambar 🔍", toast_no_mic:"Browser Anda tidak mendukung pengenalan suara",
    toast_mic_denied:"Akses mikrofon ditolak", toast_speak:"Sedang dibaca 🔊",
    toast_auto_on:"Baca otomatis aktif 🔊", toast_auto_off:"Baca otomatis nonaktif",
    toast_cleared:"Riwayat dihapus", toast_paid:"🎉 Pro aktif! Terjemahan tak terbatas!",
    toast_cancelled:"Pembayaran dibatalkan", toast_failed:"Pembayaran gagal",
    toast_invoice_err:"Kesalahan membuat tagihan", toast_ocr_err:"Kesalahan membaca gambar. Coba lagi.",
    toast_translate_err:"Kesalahan terjemahan. Coba lagi.", toast_internet:"Periksa koneksi internet Anda",
    toast_cam_denied:"Akses kamera ditolak", toast_cam_nosup:"Kamera langsung tidak didukung",
    toast_ai_err:"Kesalahan AI. Coba lagi.", invoice_loading:"Membuat tagihan...",
    source_lang_title:"Bahasa sumber", target_lang_title:"Bahasa target",
    owner_toast:"👑 Admin — Pro tak terbatas!", pro_until_toast:"💎 Pro — hingga %s",
    lang_ru:"Rusia", lang_en:"Ing", lang_tr:"Turk", lang_kk:"Kaz",
    lang_tg:"Tajik", lang_ky:"Kir", lang_hi:"Hind", lang_uz:"Uzb",
    p_hello:"Halo", p_thanks:"Terima kasih", p_work:"Jam kerja", p_salary:"Gaji",
    p_help:"Bantuan", p_hospital:"Rumah sakit", p_sorry:"Maaf", p_price:"Harga",
    more_tab:"Lainnya", more_pdf:"Terjemahan PDF", more_feedback:"Saran & Keluhan",
    more_donate:"Donasi", more_ai_sub:"Asisten cerdas", more_pro:"Langganan Pro",
    more_pro_sub:"Terjemahan tak terbatas", more_feedback_sub:"Bagikan pendapat Anda",
    more_donate_sub:"Dukung proyek ini",
    cam_pdf:"PDF / Buku", cam_pdf_sub:"Terjemahan multi-halaman",
    fb_suggestion:"Saran", fb_complaint:"Keluhan", fb_bug:"Bug", fb_praise:"Pujian",
    fb_placeholder:"Tulis pendapat Anda...", fb_send:"📤 Kirim",
    donate_title:"Berikan donasi", donate_sub:"Dukung pengembangan aplikasi kami",
    dc_copy:"Salin", dc_copied:"Disalin ✓",
    toast_fb_sent:"Terkirim! Terima kasih ✓", toast_fb_err:"Kesalahan pengiriman. Coba lagi.",
    pdf_reading:"Membaca halaman PDF...", pdf_translating:"Menerjemahkan halaman...",
    pdf_done:"Terjemahan PDF selesai!", pdf_page:"hal",
    ad_text:"📢 Iklan di sini · Hubungi: @Ai_migrant_bot",
  },
};

/* ── Quick phrases per source language ── */
const PHRASE_DATA = {
  uz: [
    {emoji:"👋", key:"p_hello", text:"Salom, qandaysiz?"},
    {emoji:"🙏", key:"p_thanks", text:"Katta rahmat"},
    {emoji:"⏰", key:"p_work",  text:"Ish qachon boshlanadi?"},
    {emoji:"💰", key:"p_salary",text:"Maosh qachon beriladi?"},
    {emoji:"🆘", key:"p_help",  text:"Menga yordam kerak"},
    {emoji:"🏥", key:"p_hospital",text:"Kasalxona qayerda?"},
    {emoji:"🤔", key:"p_sorry", text:"Kechirasiz, tushunmadim"},
    {emoji:"🏷️", key:"p_price", text:"Qancha turadi?"},
  ],
  ru: [
    {emoji:"👋", key:"p_hello", text:"Привет, как дела?"},
    {emoji:"🙏", key:"p_thanks", text:"Большое спасибо"},
    {emoji:"⏰", key:"p_work",  text:"Когда начинается работа?"},
    {emoji:"💰", key:"p_salary",text:"Когда дадут зарплату?"},
    {emoji:"🆘", key:"p_help",  text:"Мне нужна помощь"},
    {emoji:"🏥", key:"p_hospital",text:"Где больница?"},
    {emoji:"🤔", key:"p_sorry", text:"Извините, не понял"},
    {emoji:"🏷️", key:"p_price", text:"Сколько стоит?"},
  ],
  en: [
    {emoji:"👋", key:"p_hello", text:"Hello, how are you?"},
    {emoji:"🙏", key:"p_thanks", text:"Thank you very much"},
    {emoji:"⏰", key:"p_work",  text:"When does work start?"},
    {emoji:"💰", key:"p_salary",text:"When is payday?"},
    {emoji:"🆘", key:"p_help",  text:"I need help"},
    {emoji:"🏥", key:"p_hospital",text:"Where is the hospital?"},
    {emoji:"🤔", key:"p_sorry", text:"Sorry, I don't understand"},
    {emoji:"🏷️", key:"p_price", text:"How much does it cost?"},
  ],
  tr: [
    {emoji:"👋", key:"p_hello", text:"Merhaba, nasılsınız?"},
    {emoji:"🙏", key:"p_thanks", text:"Çok teşekkür ederim"},
    {emoji:"⏰", key:"p_work",  text:"İş ne zaman başlıyor?"},
    {emoji:"💰", key:"p_salary",text:"Maaş ne zaman verilecek?"},
    {emoji:"🆘", key:"p_help",  text:"Yardıma ihtiyacım var"},
    {emoji:"🏥", key:"p_hospital",text:"Hastane nerede?"},
    {emoji:"🤔", key:"p_sorry", text:"Özür dilerim, anlamadım"},
    {emoji:"🏷️", key:"p_price", text:"Ne kadar tutar?"},
  ],
  kk: [
    {emoji:"👋", key:"p_hello", text:"Сәлем, қалайсыз?"},
    {emoji:"🙏", key:"p_thanks", text:"Үлкен рахмет"},
    {emoji:"⏰", key:"p_work",  text:"Жұмыс қашан басталады?"},
    {emoji:"💰", key:"p_salary",text:"Жалақы қашан беріледі?"},
    {emoji:"🆘", key:"p_help",  text:"Маған көмек керек"},
    {emoji:"🏥", key:"p_hospital",text:"Аурухана қайда?"},
    {emoji:"🤔", key:"p_sorry", text:"Кешіріңіз, түсінбедім"},
    {emoji:"🏷️", key:"p_price", text:"Қанша тұрады?"},
  ],
  tg: [
    {emoji:"👋", key:"p_hello", text:"Салом, чӣ хелед?"},
    {emoji:"🙏", key:"p_thanks", text:"Хеле ташаккур"},
    {emoji:"⏰", key:"p_work",  text:"Кор кай вақт оғоз мешавад?"},
    {emoji:"💰", key:"p_salary",text:"Маош кай вақт дода мешавад?"},
    {emoji:"🆘", key:"p_help",  text:"Ба ман ёрдам лозим аст"},
    {emoji:"🏥", key:"p_hospital",text:"Беморхона дар куҷост?"},
    {emoji:"🤔", key:"p_sorry", text:"Бубахшед, нафаҳмидам"},
    {emoji:"🏷️", key:"p_price", text:"Нархаш чанд аст?"},
  ],
  ky: [
    {emoji:"👋", key:"p_hello", text:"Саламатсызбы, кандайсыз?"},
    {emoji:"🙏", key:"p_thanks", text:"Чоң рахмат"},
    {emoji:"⏰", key:"p_work",  text:"Иш качан башталат?"},
    {emoji:"💰", key:"p_salary",text:"Айлык качан берилет?"},
    {emoji:"🆘", key:"p_help",  text:"Мага жардам керек"},
    {emoji:"🏥", key:"p_hospital",text:"Ооруканасы кайда?"},
    {emoji:"🤔", key:"p_sorry", text:"Кечиресиз, түшүнгөн жокмун"},
    {emoji:"🏷️", key:"p_price", text:"Канча турат?"},
  ],
  hi: [
    {emoji:"👋", key:"p_hello", text:"नमस्ते, कैसे हैं आप?"},
    {emoji:"🙏", key:"p_thanks", text:"बहुत धन्यवाद"},
    {emoji:"⏰", key:"p_work",  text:"काम कब शुरू होता है?"},
    {emoji:"💰", key:"p_salary",text:"वेतन कब मिलेगा?"},
    {emoji:"🆘", key:"p_help",  text:"मुझे मदद चाहिए"},
    {emoji:"🏥", key:"p_hospital",text:"अस्पताल कहाँ है?"},
    {emoji:"🤔", key:"p_sorry", text:"माफ़ कीजिए, समझ नहीं आया"},
    {emoji:"🏷️", key:"p_price", text:"कितना खर्च होगा?"},
  ],
};

/* ── Language metadata — 53 til ── */
const LANGS = {
  // Markaziy Osiyo
  uz: { name: "O'zbek",      flag: "🇺🇿", speech: "uz-UZ" },
  ru: { name: "Русский",     flag: "🇷🇺", speech: "ru-RU" },
  kk: { name: "Қазақша",    flag: "🇰🇿", speech: "kk-KZ" },
  tg: { name: "Тоҷикӣ",    flag: "🇹🇯", speech: "tg-TJ" },
  ky: { name: "Кыргызча",   flag: "🇰🇬", speech: "ky-KG" },
  tk: { name: "Türkmençe",  flag: "🇹🇲", speech: "tk-TM" },
  az: { name: "Azərbaycan", flag: "🇦🇿", speech: "az-AZ" },
  ka: { name: "ქართული",    flag: "🇬🇪", speech: "ka-GE" },
  hy: { name: "Հայերեն",    flag: "🇦🇲", speech: "hy-AM" },
  mn: { name: "Монгол",      flag: "🇲🇳", speech: "mn-MN" },
  // Yevropa
  en: { name: "English",     flag: "🇬🇧", speech: "en-US" },
  de: { name: "Deutsch",     flag: "🇩🇪", speech: "de-DE" },
  fr: { name: "Français",    flag: "🇫🇷", speech: "fr-FR" },
  es: { name: "Español",     flag: "🇪🇸", speech: "es-ES" },
  it: { name: "Italiano",    flag: "🇮🇹", speech: "it-IT" },
  nl: { name: "Nederlands",  flag: "🇳🇱", speech: "nl-NL" },
  pl: { name: "Polski",      flag: "🇵🇱", speech: "pl-PL" },
  uk: { name: "Українська",  flag: "🇺🇦", speech: "uk-UA" },
  pt: { name: "Português",   flag: "🇧🇷", speech: "pt-BR" },
  ro: { name: "Română",      flag: "🇷🇴", speech: "ro-RO" },
  el: { name: "Ελληνικά",   flag: "🇬🇷", speech: "el-GR" },
  hu: { name: "Magyar",      flag: "🇭🇺", speech: "hu-HU" },
  sv: { name: "Svenska",     flag: "🇸🇪", speech: "sv-SE" },
  fi: { name: "Suomi",       flag: "🇫🇮", speech: "fi-FI" },
  da: { name: "Dansk",       flag: "🇩🇰", speech: "da-DK" },
  no: { name: "Norsk",       flag: "🇳🇴", speech: "nb-NO" },
  sk: { name: "Slovenčina",  flag: "🇸🇰", speech: "sk-SK" },
  bg: { name: "Български",   flag: "🇧🇬", speech: "bg-BG" },
  hr: { name: "Hrvatski",    flag: "🇭🇷", speech: "hr-HR" },
  // Osiyo-Tinch
  zh: { name: "中文",          flag: "🇨🇳", speech: "zh-CN" },
  ja: { name: "日本語",        flag: "🇯🇵", speech: "ja-JP" },
  ko: { name: "한국어",        flag: "🇰🇷", speech: "ko-KR" },
  tr: { name: "Türkçe",      flag: "🇹🇷", speech: "tr-TR" },
  id: { name: "Indonesia",   flag: "🇮🇩", speech: "id-ID" },
  ms: { name: "Melayu",      flag: "🇲🇾", speech: "ms-MY" },
  vi: { name: "Tiếng Việt",  flag: "🇻🇳", speech: "vi-VN" },
  th: { name: "ภาษาไทย",      flag: "🇹🇭", speech: "th-TH" },
  tl: { name: "Filipino",    flag: "🇵🇭", speech: "fil-PH" },
  km: { name: "ខ្មែរ",         flag: "🇰🇭", speech: "km-KH" },
  my: { name: "မြန်မာ",        flag: "🇲🇲", speech: "my-MM" },
  // Janubiy Osiyo
  hi: { name: "हिन्दी",       flag: "🇮🇳", speech: "hi-IN" },
  ur: { name: "اردو",         flag: "🇵🇰", speech: "ur-PK" },
  fa: { name: "فارسی",        flag: "🇮🇷", speech: "fa-IR" },
  bn: { name: "বাংলা",        flag: "🇧🇩", speech: "bn-BD" },
  ne: { name: "नेपाली",       flag: "🇳🇵", speech: "ne-NP" },
  si: { name: "සිංහල",       flag: "🇱🇰", speech: "si-LK" },
  // Boshqa
  ar: { name: "العربية",      flag: "🇸🇦", speech: "ar-SA" },
  he: { name: "עברית",        flag: "🇮🇱", speech: "he-IL" },
  sw: { name: "Kiswahili",   flag: "🇹🇿", speech: "sw-TZ" },
  am: { name: "አማርኛ",        flag: "🇪🇹", speech: "am-ET" },
  cs: { name: "Čeština",     flag: "🇨🇿", speech: "cs-CZ" },
  sr: { name: "Српски",      flag: "🇷🇸", speech: "sr-RS" },
};

const PLANS = {
  "1m":  { stars: 250,  usd: 5  },
  "3m":  { stars: 750,  usd: 15 },
  "12m": { stars: 1750, usd: 35 },
};

/* ── State ── */
const st = {
  appLang: localStorage.getItem("appLang") || "uz",
  srcLang: "uz", tgtLang: "ru",
  lastResult: "", busy: false, autoSpeak: false, selectedPlan: "12m",
  userStatus: null, langPickerFor: null,
  aiLang: "ru", aiTopic: "erkin", aiGender: "female", aiHistory: [], aiSpeaking: false,
  suLangA: "uz", suLangB: "ru",
  liveCamStream: null,
};

/* ── Utils ── */
const $ = id => document.getElementById(id);
function t(key, ...args) {
  let s = (I18N[st.appLang] ?? I18N.uz)[key] ?? (I18N.uz[key] ?? key);
  args.forEach(a => { s = s.replace(/%[ds]/, a); });
  return s;
}

/* ════════════════════════════════════════
   APPLY UI LANGUAGE
════════════════════════════════════════ */
function applyLang() {
  document.documentElement.lang = st.appLang;

  // data-i18n elements
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    const val = t(key);
    if (el.tagName === "INPUT" || el.tagName === "TEXTAREA") el.placeholder = val;
    else el.textContent = val;
  });

  // data-i18n-placeholder (textarea & input with placeholder-only override)
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    el.placeholder = t(el.getAttribute("data-i18n-placeholder"));
  });

  // Placeholder (textarea + ai input)
  const src = $("sourceInput");
  if (src) {
    const placeholders = {
      uz: "Matn kiriting...", ru: "Введите текст...", en: "Enter text...",
      tr: "Metin girin...", kk: "Мәтін енгізіңіз...", tg: "Матн ворид кунед...",
      ky: "Текст жазыңыз...", hi: "टेक्स्ट दर्ज करें...",
    };
    src.placeholder = placeholders[st.appLang] ?? placeholders.uz;
  }
  const aiInput = $("aiTextInput");
  if (aiInput) aiInput.placeholder = t("ai_placeholder");

  // AI welcome bubble
  const welcome = document.querySelector(".ai-bubble.ai-msg[data-i18n='ai_welcome']");
  if (welcome) welcome.textContent = t("ai_welcome");

  // Refresh dynamic UI
  refreshLangUI();
  renderPhrases();
  renderLimit();
}

/* ════════════════════════════════════════
   TOAST
════════════════════════════════════════ */
let _toastT;
function toast(msg, type = "info") {
  clearTimeout(_toastT);
  const el = $("toast");
  el.textContent = msg; el.className = `toast show ${type}`;
  _toastT = setTimeout(() => el.classList.remove("show"), 3200);
}

/* ════════════════════════════════════════
   SHEETS
════════════════════════════════════════ */
function openSheet(id)  { const o=$(id); o.classList.add("open"); o.setAttribute("aria-hidden","false"); }
function closeSheet(id) { const o=$(id); o.classList.remove("open"); o.setAttribute("aria-hidden","true"); }

function swipeDismiss(overlayId) {
  const ov=$(overlayId); if (!ov) return;
  const sh=ov.querySelector(".bottom-sheet"); if (!sh) return;
  let sy=0;
  sh.addEventListener("touchstart", e=>{sy=e.touches[0].clientY;},{passive:true});
  sh.addEventListener("touchend",   e=>{if(e.changedTouches[0].clientY-sy>80)closeSheet(overlayId);},{passive:true});
  ov.addEventListener("click", e=>{if(e.target===ov)closeSheet(overlayId);});
}
["historyOverlay","langOverlay","appLangOverlay","suhbatOverlay","aiChatOverlay","proOverlay","camMenuOverlay","moreOverlay","feedbackOverlay","donateOverlay"].forEach(swipeDismiss);

/* ════════════════════════════════════════
   APP LANG PICKER (🌐) — only 8 UI langs
════════════════════════════════════════ */
const UI_LANGS = ["uz","ru","en","tr","kk","tg","ky","hi","az","de","fr","id"];

$("uiLangBtn").onclick = () => {
  const grid = $("appLangGrid"); grid.innerHTML = "";
  UI_LANGS.forEach(code => {
    const lang = LANGS[code]; if (!lang) return;
    const btn = document.createElement("button");
    btn.className = "lang-option" + (code === st.appLang ? " selected" : "");
    btn.innerHTML = `<span class="lo-flag">${lang.flag}</span><span class="lo-name">${lang.name}</span>${code===st.appLang?`<span class="lo-check"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg></span>`:""}`;
    btn.onclick = () => {
      st.appLang = code;
      localStorage.setItem("appLang", code);
      if (code !== "uz") st.aiLang = code;
      document.querySelectorAll(".ai-lp").forEach(b => { b.classList.toggle("selected", b.dataset.lang === st.aiLang); });
      applyLang();
      closeSheet("appLangOverlay");
      tg?.HapticFeedback?.selectionChanged();
    };
    grid.appendChild(btn);
  });
  openSheet("appLangOverlay");
};

/* ════════════════════════════════════════
   USER STATUS
════════════════════════════════════════ */
async function loadUserStatus() {
  if (!TG_ID) return;
  try {
    const r = await fetch(`/api/me?tgId=${TG_ID}`);
    if (!r.ok) return;
    st.userStatus = await r.json();
    renderStatus(); renderLimit();
  } catch {}
}

function renderStatus() {
  const s = st.userStatus; if (!s) return;
  const badge = $("statusBadge"); badge.className = "status-badge";
  if (s.isOwner)      { badge.classList.add("is-owner"); $("statusIcon").textContent="👑"; $("statusText").textContent="Admin"; }
  else if (s.isPro)   { badge.classList.add("is-pro");   $("statusIcon").textContent="⭐"; $("statusText").textContent="Pro"; }
  else                { badge.classList.add("is-free");  $("statusIcon").textContent="🆓"; $("statusText").textContent=`${s.remaining??15}/15`; }
}

function renderLimit() {
  const s = st.userStatus;
  const bar = $("limitBar");
  if (!s || s.isPro || s.isOwner) { bar.style.display="none"; return; }
  bar.style.display="flex";
  const used = s.usedToday ?? 0;
  $("limitText").textContent = t("limit_text", used);
  bar.className = "limit-bar";
  if (used >= 15)      bar.classList.add("over");
  else if (used >= 10) bar.classList.add("warn");
}

function updateStatusAfterUse() {
  if (!st.userStatus || st.userStatus.isPro || st.userStatus.isOwner) return;
  st.userStatus.remaining  = Math.max(0, (st.userStatus.remaining ?? 1) - 1);
  st.userStatus.usedToday  = (st.userStatus.usedToday ?? 0) + 1;
  renderStatus(); renderLimit();
}

function isLimitReached() {
  const s = st.userStatus;
  return s && !s.isPro && !s.isOwner && (s.remaining ?? 15) <= 0;
}

/* ════════════════════════════════════════
   TRANSLATION LANG SWITCHER UI
════════════════════════════════════════ */
function refreshLangUI() {
  const src = LANGS[st.srcLang], tgt = LANGS[st.tgtLang];
  $("srcFlag").textContent = src.flag; $("srcLangName").textContent = src.name;
  $("tgtFlag").textContent = tgt.flag; $("tgtLangName").textContent = tgt.name;
  $("inputLangLabel").textContent  = src.name;
  $("outputLangLabel").textContent = tgt.name;
}

$("srcLangBtn").onclick = () => openLangPicker("src");
$("tgtLangBtn").onclick = () => openLangPicker("tgt");

function openLangPicker(side) {
  st.langPickerFor = side;
  const title = side === "src" ? t("source_lang_title") : t("target_lang_title");
  $("langSheetTitle").textContent = title;
  const grid = $("langGrid"); grid.innerHTML = "";
  const cur = side === "src" ? st.srcLang : st.tgtLang;
  Object.entries(LANGS).forEach(([code, lang]) => {
    const btn = document.createElement("button");
    btn.className = "lang-option" + (code === cur ? " selected" : "");
    btn.innerHTML = `<span class="lo-flag">${lang.flag}</span><span class="lo-name">${lang.name}</span>${code===cur?`<span class="lo-check"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg></span>`:""}`;
    btn.onclick = () => {
      if (side === "src") { if (code === st.tgtLang) st.tgtLang = st.srcLang; st.srcLang = code; }
      else                { if (code === st.srcLang) st.srcLang = st.tgtLang; st.tgtLang = code; }
      refreshLangUI(); renderPhrases(); closeSheet("langOverlay");
      tg?.HapticFeedback?.selectionChanged();
    };
    grid.appendChild(btn);
  });
  openSheet("langOverlay");
}

$("swapBtn").onclick = () => {
  [st.srcLang, st.tgtLang] = [st.tgtLang, st.srcLang];
  const prev = st.lastResult;
  if (prev) { $("sourceInput").value=prev; resize(); updateCounter(); resetOutput(); setTimeout(doTranslate,150); }
  const btn=$("swapBtn"); btn.classList.remove("spin"); void btn.offsetWidth; btn.classList.add("spin");
  refreshLangUI(); renderPhrases();
};

/* ════════════════════════════════════════
   QUICK PHRASES
════════════════════════════════════════ */
function renderPhrases() {
  const grid = $("phrasesGrid"); grid.innerHTML = "";
  const phrases = PHRASE_DATA[st.srcLang] ?? PHRASE_DATA.uz;
  phrases.forEach(ph => {
    const btn = document.createElement("button");
    btn.className = "phrase-card";
    btn.dataset.text = ph.text;
    const label = t(ph.key);
    btn.innerHTML = `<span class="pc-emoji">${ph.emoji}</span><span class="pc-text">${label}</span>`;
    btn.onclick = () => {
      $("sourceInput").value = ph.text; resize(); updateCounter();
      clearTimeout($("sourceInput")._t); doTranslate();
      tg?.HapticFeedback?.selectionChanged();
    };
    grid.appendChild(btn);
  });
}

/* ════════════════════════════════════════
   TEXTAREA
════════════════════════════════════════ */
const srcInput = $("sourceInput");
function resize() { srcInput.style.height="auto"; srcInput.style.height=Math.min(srcInput.scrollHeight,200)+"px"; }
function updateCounter() {
  const n=srcInput.value.length; $("charCount").textContent=n;
  $("charCount").classList.toggle("warn",n>3000); $("charCount").classList.toggle("over",n>=5000);
}
srcInput.addEventListener("input",()=>{
  resize(); updateCounter();
  if(!srcInput.value.trim()){resetOutput();return;}
  clearTimeout(srcInput._t); srcInput._t=setTimeout(()=>{ if(srcInput.value.trim())doTranslate(); },900);
});
srcInput.addEventListener("keydown",e=>{
  if((e.ctrlKey||e.metaKey)&&e.key==="Enter"){e.preventDefault();clearTimeout(srcInput._t);doTranslate();}
});
$("translateBtn").onclick = ()=>{clearTimeout(srcInput._t);doTranslate();};
$("clearBtn").onclick = ()=>{ srcInput.value=""; resize(); updateCounter(); resetOutput(); srcInput.focus(); };

/* ════════════════════════════════════════
   OUTPUT STATES
════════════════════════════════════════ */
function showIdle()   { $("idleState").style.display=""; $("loadingState").classList.remove("on"); $("resultBlock").classList.remove("on"); }
function showLoading(key="loading") { $("loadingLabel").textContent=t(key); $("idleState").style.display="none"; $("loadingState").classList.add("on"); $("resultBlock").classList.remove("on"); }
function showResult(text,isOcr=false,ocrSrc="") {
  $("idleState").style.display="none"; $("loadingState").classList.remove("on"); $("resultBlock").classList.add("on");
  st.lastResult=text;
  $("ocrTag").style.display    = isOcr?"":"none";
  $("ocrSource").style.display = (isOcr&&ocrSrc)?"":"none";
  if (isOcr&&ocrSrc) { $("ocrSourceText").textContent=ocrSrc; $("ocr-src-label").textContent=t("orig_text"); }
  typewriter($("resultText"),text);
  if (st.autoSpeak) speakText(text,st.tgtLang);
}
function resetOutput() { st.lastResult=""; $("ocrTag").style.display="none"; $("ocrSource").style.display="none"; showIdle(); }

function typewriter(el,text) {
  el.textContent="";
  const cur=document.createElement("span"); cur.className="cursor"; el.appendChild(cur);
  const speed=Math.max(8,Math.min(28,800/text.length));
  let i=0;
  (function next(){if(i<text.length){el.insertBefore(document.createTextNode(text[i++]),cur);setTimeout(next,speed);}else cur.remove();})();
}

/* ════════════════════════════════════════
   TTS
════════════════════════════════════════ */
function speakText(text,lang,gender="female") {
  if(!("speechSynthesis" in window)||!text)return;
  window.speechSynthesis.cancel();
  const u=new SpeechSynthesisUtterance(text);
  u.lang=LANGS[lang]?.speech??"ru-RU"; u.rate=0.9;
  const voices=window.speechSynthesis.getVoices();
  const lc=u.lang.slice(0,2);
  const match=voices.filter(v=>v.lang.startsWith(lc));
  if(match.length){
    const pref=gender==="female"
      ?match.filter(v=>v.name.match(/female|woman|girl|Alena|Alisa|Alice|Anna|Milena|Ayşe|Zarina/i))
      :match.filter(v=>v.name.match(/male|man|boy|Dmitri|Yuri|Anton|Maxim|Mehmet/i));
    u.voice=pref[0]??match[0]??null;
  }
  window.speechSynthesis.speak(u);
}

$("autoSpeakBtn").onclick = ()=>{
  st.autoSpeak=!st.autoSpeak;
  $("autoSpeakBtn").classList.toggle("active",st.autoSpeak);
  toast(st.autoSpeak?t("toast_auto_on"):t("toast_auto_off"),"info");
};
$("speakBtn").onclick = ()=>{ if(!st.lastResult)return; speakText(st.lastResult,st.tgtLang); toast(t("toast_speak"),"info"); };
$("copyBtn").onclick = async()=>{
  if(!st.lastResult)return;
  try{await navigator.clipboard.writeText(st.lastResult);}
  catch{const ta=Object.assign(document.createElement("textarea"),{value:st.lastResult});Object.assign(ta.style,{position:"fixed",opacity:"0"});document.body.appendChild(ta);ta.select();document.execCommand("copy");ta.remove();}
  $("copyBtn").classList.add("active"); toast(t("toast_copied"),"ok");
  tg?.HapticFeedback?.notificationOccurred("success");
  setTimeout(()=>$("copyBtn").classList.remove("active"),1800);
};

/* ════════════════════════════════════════
   TRANSLATE
════════════════════════════════════════ */
async function doTranslate() {
  const text=srcInput.value.trim(); if(!text||st.busy)return;
  if(isLimitReached()){openSheet("proOverlay");toast(t("toast_limit"),"err");return;}
  st.busy=true; $("translateBtn").disabled=true; showLoading("loading");
  try{
    const r=await fetch("/api/translate",{method:"POST",headers:{"Content-Type":"application/json"},
      body:JSON.stringify({text,sourceLang:st.srcLang,targetLang:st.tgtLang,tgId:TG_ID,firstName:TG_USER?.first_name,username:TG_USER?.username})});
    if(r.status===402){showIdle();openSheet("proOverlay");toast(t("toast_limit"),"err");await loadUserStatus();return;}
    if(!r.ok){const e=await r.json().catch(()=>{});throw new Error(e?.error??`${r.status}`);}
    const data=await r.json();
    showResult(data.translated); tg?.HapticFeedback?.impactOccurred("light");
    updateStatusAfterUse(); loadHistory();
  }catch(err){
    showIdle();
    const msg=err.message?.includes("fetch")?t("toast_internet"):(err.message??t("toast_translate_err"));
    toast("❌ "+msg,"err");
  }finally{st.busy=false;$("translateBtn").disabled=false;}
}

/* ════════════════════════════════════════
   MICROPHONE — Continuous
════════════════════════════════════════ */
const SpeechRecognition=window.SpeechRecognition||window.webkitSpeechRecognition;
let _recognition=null; let _micFinal="";

function startMic(){
  if(!SpeechRecognition){toast(t("toast_no_mic"),"err");return;}
  if(isLimitReached()){openSheet("proOverlay");toast(t("toast_limit"),"err");return;}
  const lang=LANGS[st.srcLang];
  _micFinal=""; $("micInterim").textContent="";
  $("micHintLang").textContent=`${lang.flag} ${lang.name}`;
  $("micOverlay").classList.add("show"); $("micBtn").classList.add("recording");
  tg?.HapticFeedback?.impactOccurred("medium");

  _recognition=new SpeechRecognition();
  _recognition.lang=lang.speech; _recognition.continuous=true; _recognition.interimResults=true;
  _recognition.onresult=e=>{
    let interim="";
    for(let i=e.resultIndex;i<e.results.length;i++){
      const r=e.results[i];
      if(r.isFinal) _micFinal+=r[0].transcript+" ";
      else          interim+=r[0].transcript;
    }
    $("micInterim").textContent=(_micFinal+interim).trim();
  };
  _recognition.onerror=e=>{
    if(e.error==="not-allowed")toast(t("toast_mic_denied"),"err");
  };
  _recognition.onend=()=>{
    if($("micOverlay").classList.contains("show")&&_recognition){try{_recognition.start();}catch{}}
  };
  try{_recognition.start();}catch{stopMicAndTranslate(false);toast(t("toast_no_mic"),"err");}
}

function stopMicAndTranslate(doIt=true){
  if(_recognition){_recognition.onend=null;_recognition.stop();_recognition=null;}
  $("micOverlay").classList.remove("show"); $("micBtn").classList.remove("recording");
  const text=_micFinal.trim()||$("micInterim").textContent.trim();
  if(doIt&&text){srcInput.value=text;resize();updateCounter();doTranslate();}
  _micFinal=""; $("micInterim").textContent="";
}

$("micBtn").onclick=startMic;
$("micStopBtn").onclick=()=>stopMicAndTranslate(true);

/* ════════════════════════════════════════
   CAMERA / GALLERY / LIVE
════════════════════════════════════════ */
$("camMenuBtn").onclick    =()=>openSheet("camMenuOverlay");
$("camCameraBtn").onclick  =()=>{closeSheet("camMenuOverlay");$("cameraInput").click();};
$("camGalleryBtn").onclick =()=>{closeSheet("camMenuOverlay");$("galleryInput").click();};
$("camLiveBtn").onclick    =()=>{closeSheet("camMenuOverlay");startLiveCam();};

async function handleImageFile(file){
  if(!file)return;
  if(isLimitReached()){openSheet("proOverlay");toast(t("toast_limit"),"err");return;}
  $("camMenuBtn").classList.add("active"); showLoading("ocr_loading"); closeSheet("camMenuOverlay");
  try{
    const base64=await fileToBase64(file); const mimeType=file.type||"image/jpeg";
    const r=await fetch("/api/ocr",{method:"POST",headers:{"Content-Type":"application/json"},
      body:JSON.stringify({imageBase64:base64,mimeType,targetLang:st.tgtLang,sourceLang:st.srcLang,tgId:TG_ID,firstName:TG_USER?.first_name,username:TG_USER?.username})});
    if(r.status===402){showIdle();openSheet("proOverlay");toast(t("toast_limit"),"err");await loadUserStatus();return;}
    if(!r.ok)throw new Error(`OCR ${r.status}`);
    const data=await r.json();
    if(!data.extracted){showIdle();toast(t("toast_no_text"),"info");return;}
    srcInput.value=data.extracted; resize(); updateCounter();
    showResult(data.translated,true,data.extracted);
    tg?.HapticFeedback?.notificationOccurred("success");
    updateStatusAfterUse(); loadHistory();
  }catch(err){showIdle();toast(t("toast_ocr_err"),"err");}
  finally{$("camMenuBtn").classList.remove("active");$("cameraInput").value="";$("galleryInput").value="";}
}

$("cameraInput").addEventListener("change",()=>handleImageFile($("cameraInput").files?.[0]));
$("galleryInput").addEventListener("change",()=>handleImageFile($("galleryInput").files?.[0]));
function fileToBase64(file){return new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(r.result.split(",")[1]);r.onerror=rej;r.readAsDataURL(file);});}

async function startLiveCam(){
  if(!navigator.mediaDevices?.getUserMedia){toast(t("toast_cam_nosup"),"err");return;}
  try{
    const stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:"environment"}});
    st.liveCamStream=stream;
    $("liveCamVideo").srcObject=stream;
    $("liveCamOverlay").classList.add("show");
    $("liveCamResult").style.display="none";
  }catch{toast(t("toast_cam_denied"),"err");}
}
function stopLiveCam(){st.liveCamStream?.getTracks().forEach(t=>t.stop());st.liveCamStream=null;$("liveCamOverlay").classList.remove("show");}
$("closeLiveCam").onclick=stopLiveCam;
$("captureLiveCam").onclick=async()=>{
  if(isLimitReached()){toast(t("toast_limit"),"err");return;}
  const video=$("liveCamVideo"); const canvas=$("snapCanvas");
  canvas.width=video.videoWidth; canvas.height=video.videoHeight;
  canvas.getContext("2d").drawImage(video,0,0);
  const base64=canvas.toDataURL("image/jpeg",0.85).split(",")[1];
  $("captureLiveCam").textContent="⏳..."; $("captureLiveCam").disabled=true;
  try{
    const r=await fetch("/api/ocr",{method:"POST",headers:{"Content-Type":"application/json"},
      body:JSON.stringify({imageBase64:base64,mimeType:"image/jpeg",targetLang:st.tgtLang,sourceLang:st.srcLang,tgId:TG_ID})});
    const data=await r.json();
    $("liveCamResult").style.display="";
    $("liveCamSrc").textContent=data.extracted?`📝 ${data.extracted.slice(0,100)}`:"";
    $("liveCamTgt").textContent=data.translated??"";
    if(data.translated)speakText(data.translated,st.tgtLang);
    updateStatusAfterUse();
  }catch(err){toast(t("toast_ocr_err"),"err");}
  finally{$("captureLiveCam").textContent=t("cam_translate");$("captureLiveCam").disabled=false;}
};

/* ════════════════════════════════════════
   HISTORY
════════════════════════════════════════ */
async function loadHistory(){
  try{const r=await fetch("/api/history");const{history}=await r.json();renderHistory(history??[]);}catch{}
}
function renderHistory(items){
  const body=$("historyBody");const empty=$("historyEmpty");
  Array.from(body.children).forEach(c=>{if(c!==empty)c.remove();});
  if(!items.length){empty.style.display="";return;} empty.style.display="none";
  items.forEach(item=>{
    const src=LANGS[item.sourceLang]??{flag:"🌐",name:item.sourceLang};
    const tgt=LANGS[item.targetLang]??{flag:"🌐",name:item.targetLang};
    const el=document.createElement("div"); el.className="hist-item";
    el.innerHTML=`<div class="hist-langs">${src.flag} ${src.name} → ${tgt.flag} ${tgt.name}</div><div class="hist-src">${esc(item.sourceText)}</div><div class="hist-tgt">${esc(item.translatedText)}</div><div class="hist-time">${rel(item.timestamp)}</div>`;
    el.onclick=()=>{ st.srcLang=item.sourceLang; st.tgtLang=item.targetLang; refreshLangUI(); renderPhrases(); srcInput.value=item.sourceText; resize(); updateCounter(); showResult(item.translatedText); closeSheet("historyOverlay"); };
    body.appendChild(el);
  });
}
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");}
function rel(iso){try{const d=(Date.now()-new Date(iso))/1000;if(d<60)return"●";if(d<3600)return`${~~(d/60)}m`;if(d<86400)return`${~~(d/3600)}h`;return new Date(iso).toLocaleDateString();}catch{return"";}}
$("historyBtn").onclick=()=>{loadHistory();openSheet("historyOverlay");};
$("clearHistoryBtn").onclick=async()=>{try{await fetch("/api/history",{method:"DELETE"});renderHistory([]);toast(t("toast_cleared"),"ok");}catch{}};

/* ════════════════════════════════════════
   STATUS BADGE
════════════════════════════════════════ */
$("statusBadge").onclick=()=>{
  const s=st.userStatus;
  if(s?.isOwner){toast(t("owner_toast"),"ok");return;}
  if(s?.isPro){toast(t("pro_until_toast",new Date(s.proUntil).toLocaleDateString()),"ok");return;}
  openSheet("proOverlay");
};
$("limitUpgradeBtn").onclick=()=>openSheet("proOverlay");

/* ════════════════════════════════════════
   SUHBAT (2-person conversation)
════════════════════════════════════════ */
$("suhbatBtn").onclick=()=>{refreshSuhbatUI();openSheet("suhbatOverlay");};
$("suhbatAiBtn").onclick=()=>{closeSheet("suhbatOverlay");openSheet("aiChatOverlay");};

function refreshSuhbatUI(){
  const a=LANGS[st.suLangA],b=LANGS[st.suLangB];
  $("suFlagA").textContent=a.flag; $("suNameA").textContent=a.name;
  $("suFlagB").textContent=b.flag; $("suNameB").textContent=b.name;
  $("suNameABtn").textContent=a.name; $("suNameBBtn").textContent=b.name;
}

// Suhbat lang pickers — reuse translation picker but with su context
$("suLangABtn").onclick=()=>openLangPickerSu("A");
$("suLangBBtn").onclick=()=>openLangPickerSu("B");

function openLangPickerSu(side){
  const cur=side==="A"?st.suLangA:st.suLangB;
  $("langSheetTitle").textContent=side==="A"?t("source_lang_title"):t("target_lang_title");
  const grid=$("langGrid"); grid.innerHTML="";
  Object.entries(LANGS).forEach(([code,lang])=>{
    const btn=document.createElement("button");
    btn.className="lang-option"+(code===cur?" selected":"");
    btn.innerHTML=`<span class="lo-flag">${lang.flag}</span><span class="lo-name">${lang.name}</span>`;
    btn.onclick=()=>{
      if(side==="A")st.suLangA=code; else st.suLangB=code;
      refreshSuhbatUI(); closeSheet("langOverlay");
    };
    grid.appendChild(btn);
  });
  openSheet("langOverlay");
}

let _suRec=null;
function startSuMic(side){
  if(!SpeechRecognition){toast(t("toast_no_mic"),"err");return;}
  if(isLimitReached()){openSheet("proOverlay");toast(t("toast_limit"),"err");return;}
  const srcLang=side==="A"?st.suLangA:st.suLangB;
  const tgtLang=side==="A"?st.suLangB:st.suLangA;
  const btnA=$("suMicA"),btnB=$("suMicB");
  btnA.classList.toggle("recording",side==="A"); btnB.classList.toggle("recording",side==="B");
  _suRec=new SpeechRecognition();
  _suRec.lang=LANGS[srcLang].speech; _suRec.continuous=true; _suRec.interimResults=false;
  _suRec.onresult=async e=>{
    _suRec.onend=null;_suRec.stop();_suRec=null;
    btnA.classList.remove("recording");btnB.classList.remove("recording");
    const text=Array.from(e.results).map(r=>r[0].transcript).join(" ").trim();
    if(text) await addSuhbatBubble(text,srcLang,tgtLang,side);
  };
  _suRec.onerror=()=>{_suRec=null;btnA.classList.remove("recording");btnB.classList.remove("recording");};
  try{_suRec.start();}catch{toast(t("toast_no_mic"),"err");}
}

async function addSuhbatBubble(text,srcLang,tgtLang,side){
  const bubbles=$("suhbatBubbles");
  const empty=bubbles.querySelector(".su-empty"); if(empty)empty.remove();
  const el=document.createElement("div"); el.className=`su-bubble side-${side.toLowerCase()}`;
  el.innerHTML=`<div class="su-bubble-orig">${esc(text)}</div><div class="su-bubble-tgt" style="color:var(--text3)">...</div>`;
  bubbles.appendChild(el); bubbles.scrollTop=bubbles.scrollHeight;
  try{
    const r=await fetch("/api/translate",{method:"POST",headers:{"Content-Type":"application/json"},
      body:JSON.stringify({text,sourceLang:srcLang,targetLang:tgtLang,tgId:TG_ID})});
    const data=await r.json(); const tr=data.translated??"";
    el.querySelector(".su-bubble-tgt").textContent=tr; el.querySelector(".su-bubble-tgt").style.color="";
    speakText(tr,tgtLang); updateStatusAfterUse();
  }catch{el.querySelector(".su-bubble-tgt").textContent="❌";}
  bubbles.scrollTop=bubbles.scrollHeight;
}

$("suMicA").onclick=()=>startSuMic("A");
$("suMicB").onclick=()=>startSuMic("B");

/* ════════════════════════════════════════
   AI CHAT
════════════════════════════════════════ */
$("closeAiChat").onclick=()=>closeSheet("aiChatOverlay");

document.querySelectorAll(".ai-lp").forEach(btn=>{
  btn.onclick=()=>{document.querySelectorAll(".ai-lp").forEach(b=>b.classList.remove("selected"));btn.classList.add("selected");st.aiLang=btn.dataset.lang;};
});
document.querySelectorAll(".ai-tp").forEach(btn=>{
  btn.onclick=()=>{document.querySelectorAll(".ai-tp").forEach(b=>b.classList.remove("selected"));btn.classList.add("selected");st.aiTopic=btn.dataset.topic;};
});
document.querySelectorAll(".ai-vp").forEach(btn=>{
  btn.onclick=()=>{document.querySelectorAll(".ai-vp").forEach(b=>b.classList.remove("selected"));btn.classList.add("selected");st.aiGender=btn.dataset.gender;};
});

const aiMessages=$("aiMessages");
const aiTextInput=$("aiTextInput");

function addAiUserMsg(text){
  const div=document.createElement("div"); div.className="ai-bubble user-msg"; div.textContent=text;
  aiMessages.appendChild(div); aiMessages.scrollTop=aiMessages.scrollHeight;
}
function addAiTyping(){
  const row=document.createElement("div"); row.className="ai-row"; row.id="aiTypingRow";
  row.innerHTML=`<div class="ai-avatar">🤖</div><div class="ai-typing"><span></span><span></span><span></span></div>`;
  aiMessages.appendChild(row); aiMessages.scrollTop=aiMessages.scrollHeight;
}
function removeAiTyping(){$("aiTypingRow")?.remove();}
function addAiMsg(text){
  const row=document.createElement("div"); row.className="ai-row";
  const bubble=document.createElement("div"); bubble.className="ai-bubble ai-msg";
  const avatar=document.createElement("div"); avatar.className="ai-avatar"; avatar.textContent="🤖";
  row.appendChild(avatar); row.appendChild(bubble); aiMessages.appendChild(row);
  typewriter(bubble,text); aiMessages.scrollTop=aiMessages.scrollHeight;
  speakText(text,st.aiLang,st.aiGender);
}

async function sendAiMessage(text){
  if(!text?.trim()||st.aiSpeaking)return;
  st.aiSpeaking=true; $("aiSendBtn").disabled=true;
  addAiUserMsg(text); st.aiHistory.push({role:"user",text}); aiTextInput.value=""; addAiTyping();
  try{
    const r=await fetch("/api/ai-chat",{method:"POST",headers:{"Content-Type":"application/json"},
      body:JSON.stringify({message:text,targetLang:st.aiLang,topic:st.aiTopic,history:st.aiHistory.slice(-10),voiceGender:st.aiGender})});
    if(!r.ok)throw new Error(`${r.status}`);
    const data=await r.json();
    removeAiTyping(); addAiMsg(data.reply);
    st.aiHistory.push({role:"assistant",text:data.reply});
    if(st.aiHistory.length>30)st.aiHistory.splice(0,2);
  }catch{removeAiTyping();toast(t("toast_ai_err"),"err");}
  finally{st.aiSpeaking=false;$("aiSendBtn").disabled=false;}
}

$("aiSendBtn").onclick=()=>sendAiMessage(aiTextInput.value.trim());
aiTextInput.addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();sendAiMessage(aiTextInput.value.trim());}});

let _aiRec=null;
$("aiMicBtn").onclick=()=>{
  if(!SpeechRecognition){toast(t("toast_no_mic"),"err");return;}
  if(_aiRec){_aiRec.stop();_aiRec=null;$("aiMicBtn").classList.remove("recording");return;}
  _aiRec=new SpeechRecognition();
  _aiRec.lang=LANGS[st.appLang]?.speech??"uz-UZ";
  _aiRec.continuous=true; _aiRec.interimResults=false;
  $("aiMicBtn").classList.add("recording");
  _aiRec.onresult=e=>{
    _aiRec.onend=null;_aiRec.stop();_aiRec=null;
    $("aiMicBtn").classList.remove("recording");
    const text=Array.from(e.results).map(r=>r[0].transcript).join(" ").trim();
    if(text)sendAiMessage(text);
  };
  _aiRec.onerror=()=>{_aiRec=null;$("aiMicBtn").classList.remove("recording");};
  _aiRec.start();
};

/* ════════════════════════════════════════
   PRO / PAYMENT
════════════════════════════════════════ */
function updatePlanCta(){
  const p=PLANS[st.selectedPlan];
  $("proCtaText").textContent=`${p.stars} ⭐ ${t("pay_btn")} (~$${p.usd})`;
}
[$("plan1m"),$("plan3m"),$("plan12m")].forEach(btn=>{
  btn.onclick=()=>{
    st.selectedPlan=btn.dataset.plan;
    [$("plan1m"),$("plan3m"),$("plan12m")].forEach(b=>b.classList.remove("selected"));
    btn.classList.add("selected"); updatePlanCta();
  };
});

$("proCta").onclick=async()=>{
  if(!TG_ID){toast(t("toast_cam_nosup"),"err");return;}
  $("proCta").disabled=true; $("proCtaText").textContent=t("invoice_loading");
  try{
    const r=await fetch("/api/invoice",{method:"POST",headers:{"Content-Type":"application/json"},
      body:JSON.stringify({tgId:TG_ID,plan:st.selectedPlan,firstName:TG_USER?.first_name,username:TG_USER?.username})});
    if(!r.ok)throw new Error("Invoice");
    const{invoiceLink}=await r.json();
    tg.openInvoice(invoiceLink,async(status)=>{
      if(status==="paid"){closeSheet("proOverlay");toast(t("toast_paid"),"ok");tg?.HapticFeedback?.notificationOccurred("success");await loadUserStatus();}
      else if(status==="cancelled")toast(t("toast_cancelled"),"info");
      else toast(t("toast_failed"),"err");
    });
  }catch{toast(t("toast_invoice_err"),"err");}
  finally{$("proCta").disabled=false;updatePlanCta();}
};

/* ════════════════════════════════════════
   DARK / LIGHT MODE
════════════════════════════════════════ */
function initTheme() {
  const saved = localStorage.getItem("theme") || "dark";
  if (saved === "light") {
    document.documentElement.classList.add("light");
    $("themeToggleBtn").textContent = "☀️";
  } else {
    document.documentElement.classList.remove("light");
    $("themeToggleBtn").textContent = "🌙";
  }
}

$("themeToggleBtn").onclick = () => {
  const isLight = document.documentElement.classList.toggle("light");
  $("themeToggleBtn").textContent = isLight ? "☀️" : "🌙";
  localStorage.setItem("theme", isLight ? "light" : "dark");
  tg?.HapticFeedback?.selectionChanged();
};

/* ════════════════════════════════════════
   MORE SHEET
════════════════════════════════════════ */
$("moreBtn").onclick = () => openSheet("moreOverlay");
$("morePdfBtn").onclick   = () => { closeSheet("moreOverlay"); $("pdfInput").click(); };
$("moreFeedbackBtn").onclick = () => { closeSheet("moreOverlay"); openFeedbackSheet(); };
$("moreDonateBtn").onclick   = () => { closeSheet("moreOverlay"); openDonateSheet(); };
$("moreAiBtn").onclick       = () => { closeSheet("moreOverlay"); openSheet("aiChatOverlay"); };
$("moreProBtn").onclick      = () => { closeSheet("moreOverlay"); openSheet("proOverlay"); };

// Also wire camPdfBtn in camera menu
$("camPdfBtn").onclick = () => { closeSheet("camMenuOverlay"); $("pdfInput").click(); };

/* ════════════════════════════════════════
   PDF TRANSLATION
════════════════════════════════════════ */
$("pdfInput").addEventListener("change", () => {
  const file = $("pdfInput").files?.[0];
  if (file) handlePdfFile(file);
  $("pdfInput").value = "";
});

async function handlePdfFile(file) {
  if (!window.pdfjsLib) { toast("PDF.js yuklanmadi. Sahifani yangilang.", "err"); return; }
  if (isLimitReached()) { openSheet("proOverlay"); toast(t("toast_limit"), "err"); return; }

  window.pdfjsLib.GlobalWorkerOptions.workerSrc =
    "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";

  const prog = $("pdfProgress");
  prog.classList.add("show");
  $("pdfProgText").textContent = t("pdf_reading");
  $("pdfProgFill").style.width = "0%";
  $("pdfProgPct").textContent = "0%";

  try {
    const arrayBuffer = await file.arrayBuffer();
    const pdf = await window.pdfjsLib.getDocument({ data: arrayBuffer }).promise;
    const totalPages = pdf.numPages;
    const pages = [];

    // Extract text from each page
    for (let i = 1; i <= totalPages; i++) {
      const page = await pdf.getPage(i);
      const content = await page.getTextContent();
      const pageText = content.items.map(item => item.str).join(" ").trim();
      if (pageText) pages.push({ num: i, text: pageText });
      const pct = Math.round((i / totalPages) * 50);
      $("pdfProgFill").style.width = pct + "%";
      $("pdfProgPct").textContent = pct + "%";
    }

    if (!pages.length) { toast(t("toast_no_text"), "info"); prog.classList.remove("show"); return; }

    // Translate all pages (combined for efficiency, split by page marker)
    $("pdfProgText").textContent = t("pdf_translating");
    const combined = pages.map(p => `=== ${t("pdf_page")} ${p.num} ===\n${p.text}`).join("\n\n");

    // Translate in chunks (Gemini has 8192 token output limit)
    const CHUNK = 3; // pages per request
    const translations = [];
    for (let i = 0; i < pages.length; i += CHUNK) {
      const chunk = pages.slice(i, i + CHUNK);
      const chunkText = chunk.map(p => `=== ${t("pdf_page")} ${p.num} ===\n${p.text}`).join("\n\n");
      const r = await fetch("/api/translate", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: chunkText, sourceLang: st.srcLang, targetLang: st.tgtLang, tgId: TG_ID })
      });
      if (r.status === 402) { openSheet("proOverlay"); toast(t("toast_limit"), "err"); break; }
      const data = await r.json();
      translations.push(data.translated ?? "");
      const pct = 50 + Math.round(((i + CHUNK) / pages.length) * 50);
      $("pdfProgFill").style.width = Math.min(pct, 100) + "%";
      $("pdfProgPct").textContent = Math.min(pct, 100) + "%";
    }

    // Show result
    const fullTranslation = translations.join("\n\n");
    showResult(fullTranslation);
    $("pdfProgFill").style.width = "100%";
    $("pdfProgPct").textContent = "100%";
    toast(`✅ ${t("pdf_done")} (${totalPages} ${t("pdf_page")})`, "ok");
    tg?.HapticFeedback?.notificationOccurred("success");
    updateStatusAfterUse();

  } catch (err) {
    toast(t("toast_translate_err"), "err");
  } finally {
    setTimeout(() => prog.classList.remove("show"), 3000);
  }
}

/* ════════════════════════════════════════
   FEEDBACK
════════════════════════════════════════ */
let _fbCategory = "suggestion";

function openFeedbackSheet() {
  // Reset
  document.querySelectorAll(".fb-cat").forEach(b => b.classList.remove("selected"));
  const first = document.querySelector(".fb-cat[data-cat='suggestion']");
  if (first) first.classList.add("selected");
  _fbCategory = "suggestion";
  $("fbTextarea").value = "";
  $("fbTextarea").placeholder = t("fb_placeholder");
  $("fbSendBtn").textContent = t("fb_send");
  openSheet("feedbackOverlay");
}

document.querySelectorAll(".fb-cat").forEach(btn => {
  btn.onclick = () => {
    document.querySelectorAll(".fb-cat").forEach(b => b.classList.remove("selected"));
    btn.classList.add("selected");
    _fbCategory = btn.dataset.cat;
  };
});

$("feedbackCloseBtn").onclick = () => closeSheet("feedbackOverlay");

$("fbSendBtn").onclick = async () => {
  const text = $("fbTextarea").value.trim();
  if (!text) { toast("✏️ Matn kiriting", "err"); return; }
  $("fbSendBtn").disabled = true;
  $("fbSendBtn").textContent = "⏳...";
  try {
    const r = await fetch("/api/feedback", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ tgId: TG_ID, firstName: TG_USER?.first_name, username: TG_USER?.username, category: _fbCategory, text })
    });
    if (!r.ok) throw new Error();
    toast(t("toast_fb_sent"), "ok");
    closeSheet("feedbackOverlay");
    tg?.HapticFeedback?.notificationOccurred("success");
  } catch {
    toast(t("toast_fb_err"), "err");
  } finally {
    $("fbSendBtn").disabled = false;
    $("fbSendBtn").textContent = t("fb_send");
  }
};

/* ════════════════════════════════════════
   DONATE
════════════════════════════════════════ */
// ── Karta raqamlarini bu yerda o'zgartiring ──
const DONATION_CARDS = [
  { bank: "TBC Humo",        number: "9860 3566 2507 9856", icon: "🏦", color: "rgba(34,197,94,.15)" },
  { bank: "Uzum Visa",       number: "4916 9903 0939 2535", icon: "💳", color: "rgba(79,142,247,.15)" },
  { bank: "T-Bank Platinum", number: "2200 7021 8671 2530", icon: "🇷🇺", color: "rgba(239,68,68,.12)" },
];

function openDonateSheet() {
  const container = $("donateCardsContainer");
  container.innerHTML = "";
  DONATION_CARDS.forEach(card => {
    const el = document.createElement("div");
    el.className = "donate-card";
    el.style.background = card.color;
    el.innerHTML = `
      <div class="dc-icon">${card.icon}</div>
      <div class="dc-info">
        <div class="dc-bank">${card.bank}</div>
        <div class="dc-num">${card.number}</div>
      </div>
      <button class="dc-copy" data-num="${card.number}">${t("dc_copy")}</button>
    `;
    const copyBtn = el.querySelector(".dc-copy");
    copyBtn.onclick = async () => {
      const num = card.number.replace(/\s/g, "");
      try { await navigator.clipboard.writeText(num); } catch {
        const ta = Object.assign(document.createElement("textarea"), { value: num });
        Object.assign(ta.style, { position: "fixed", opacity: "0" });
        document.body.appendChild(ta); ta.select(); document.execCommand("copy"); ta.remove();
      }
      copyBtn.textContent = t("dc_copied");
      copyBtn.classList.add("ok");
      tg?.HapticFeedback?.notificationOccurred("success");
      setTimeout(() => { copyBtn.textContent = t("dc_copy"); copyBtn.classList.remove("ok"); }, 2000);
    };
    container.appendChild(el);
  });
  openSheet("donateOverlay");
}

/* ════════════════════════════════════════
   INIT
════════════════════════════════════════ */
async function init(){
  initTheme();

  // If user's app lang was saved, check if it maps to a valid default src lang
  if (["ru","en","tr","kk","tg","ky","hi"].includes(st.appLang)) {
    st.srcLang = st.appLang;
    st.tgtLang = "ru";
    if (st.appLang === "ru") { st.srcLang = "uz"; st.tgtLang = "ru"; }
  }

  applyLang();
  updatePlanCta();
  refreshSuhbatUI();
  showIdle();
  updateCounter();
  await loadUserStatus();
  loadHistory();
  if ("speechSynthesis" in window) { window.speechSynthesis.getVoices(); window.speechSynthesis.onvoiceschanged = () => {}; }
}

init();
