╔══════════════════════════════════════════════════════════╗
║       MATEMATIK VIKTORINA BOTI — SOZLASH QO'LLANMASI    ║
╚══════════════════════════════════════════════════════════╝

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  1-QADAM: .env FAYLINI SOZLANG
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  .env.example faylini ko'chiring va .env deb nomlang,
  keyin ichidagi qiymatlarni to'ldiring:

  BOT_TOKEN=    ← @BotFather dan olingan token
  TEACHERID=    ← O'qituvchi Telegram ID (@userinfobot dan)
  MONGO_URI=    ← MongoDB manzili (lokal yoki Atlas)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  2-QADAM: O'RNATING
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  npm install

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  3-QADAM: ISHGA TUSHIRING
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Development:   npm run start:dev
  Production:    npm run build && npm run start:prod

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  BOT IMKONIYATLARI
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  /start          — Ro'yxatdan o'tish
  /amallar        — Kontakt / Joylashuv tugmalari
  /quiz           — Viktorinani boshlash

  VIKTORINA:
  ✅ 10 ta savol (qo'shish, ayirish, ko'paytirish)
  ✅ Har savoldan keyin to'g'ri/noto'g'ri natija
  ✅ Progress bar ko'rsatiladi
  ✅ Oxirida: to'g'ri soni, foiz, yulduzcha baho
  ✅ "Yana o'ynash" tugmasi — cheksiz raundlar

  O'QITUVCHI-O'QUVCHI:
  ✅ O'quvchi yozgan matn o'qituvchiga boradi
  ✅ O'qituvchi reply qilsa, o'quvchiga qaytadi
  ✅ Voice, audio, video_note, contact, location qo'llab-quvvatlanadi

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  LOYIHA STRUKTURASI
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  src/
  ├── main.ts
  ├── app.module.ts
  └── bot/
      ├── bot.module.ts
      ├── bot.service.ts       ← Asosiy mantiq shu yerda
      └── entites/
          └── bot.entity.ts
