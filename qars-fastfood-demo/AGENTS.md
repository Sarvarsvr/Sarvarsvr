# QARS

Loyiha nomi — qars-fastfood-demo. Bu statik namuna. SARVEX bot va Evernest bilan bog‘lanmagan.

Mahalliy sinov uchun shu papkada `python3 -m http.server 3000` buyrug‘ini bajaring yoki index.html faylini brauzerda oching. Shriftlar va rasmlar lokal. Barcha 27 ta mahsulot, savat va sinov formasini tekshiring.

## Joylash tartibi

1. Faqat QARS uchun ajratilgan loyiha va qars papkasidan foydalaning. Yig‘ish buyrug‘i kerak emas. Statik saytning asosiy fayli index.html.
2. Vercel so‘ralganda `npx vercel link --yes --project qars-fastfood-demo --token "$VERCEL_TOKEN"` bilan maqsadni bog‘lang va loyiha nomini tekshiring.
3. Production joylash so‘ralganda shu papkada `npx vercel deploy --prod --yes --token "$VERCEL_TOKEN"` buyrug‘ini bajaring. Tokenni loyiha fayllariga yozmang.
4. Natijadagi URL, menyu, rasmlar va sinov buyurtmasini tekshiring.

## GitHub Pages

Kanal uchun asosiy sayt — https://sarvarsvr.github.io/Sarvarsvr/qars-fastfood-demo/
GitHub loyihasi — Sarvarsvr/Sarvarsvr. Faqat qars-fastfood-demo/ papkasini yangilang. Repozitoriy ildizidagi index.html boshqa loyiha. GitHub Pages main tarmog‘idan avtomatik joylaydi. Joylangandan keyin mobil rasmlar va sayt havolasini tekshiring.
