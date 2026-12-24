# AUREN

Loyiha nomi — auren-laptops-demo. Statik namuna, sayt tili o‘zbekcha. Server tomoni va haqiqiy to‘lov tizimi ulanmagan.

## Ishga tushirish va sinash

Shu papkadan `python3 -m http.server 3388 --bind 127.0.0.1` buyrug‘ini bajaring. Brauzerda http://127.0.0.1:3388/ manzilini oching. Kirish filmi, katalog, qidiruv, taqqoslash, savat, sinov buyurtmasi va 3D modelni tekshiring.

## Manba fayllari

- `shop.js` faylida mahsulotlar va xizmatlar, `design.css` faylida uslublar mavjud.
- 3D modelni o‘zgartirganda `npm install --no-save three@0.188.0 esbuild@0.28.2 @napi-rs/canvas@1.2.1` va `npx esbuild source/model.js --bundle --minify --outfile=laptop.js` buyruqlarini ishlating.
- Film manbasi `source/film.cjs`. DejaVu Sans, FFmpeg va yuqoridagi paketlar bilan `node source/film.cjs | ffmpeg -y -f rawvideo -pix_fmt rgba -s 1600x900 -r 30 -i - -an -c:v libx264 -crf 17 -pix_fmt yuv420p -movflags +faststart assets/auren.mp4` buyrug‘i orqali yaratiladi.
- Mustaqil HTML nusxa uchun `node source/pack.cjs` ni bajaring. AUREN.html bir daraja yuqoridagi papkada yaratiladi.

## Joylash

1. Statik hosting uchun index.html, design.css, icons.js, shop.js, laptop.js, assets va licenses papkalarini birga joylang. Saytni ko‘rsatish uchun build shart emas.
2. Vercel so‘ralganda alohida loyiha sifatida `npx vercel link --yes --project auren-laptops-demo --token "$VERCEL_TOKEN"` bilan bog‘lang. Loyiha nomini tekshiring. Tokenni repozitoriyga yozmang.
3. Production joylash so‘ralganda `npx vercel deploy --prod --yes --token "$VERCEL_TOKEN"` buyrug‘ini bajaring. Natijadagi URL va mobil ko‘rinishni tekshiring.

## GitHub Pages

SARVEX kanali uchun ochiq namuna — https://sarvarsvr.github.io/Sarvarsvr/auren-laptops-demo/
GitHub — Sarvarsvr/Sarvarsvr repozitoriysining main tarmog‘ida faqat auren-laptops-demo/ papkasini yangilang. Asosiy index.html va qars-fastfood-demo/ boshqa loyihalarga tegishli. GitHub Pages avtomatik joylagach, ochiq manzilni, filmni va sinov buyurtmasini tekshiring.
