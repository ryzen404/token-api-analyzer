# Token API Analyzer

Dashboard web untuk analisis pemakaian token API key AI model. Project ini membantu developer memperkirakan penggunaan input/output token, biaya USD, konversi IDR, dan estimasi cost per request sebelum menjalankan workload AI di production.

## Deskripsi

Token API Analyzer dibuat untuk memantau dan mensimulasikan biaya API key AI model secara cepat. Web ini cocok untuk pengguna AI agent, bot Telegram AI, aplikasi chatbot, workflow automation, atau service yang memakai LLM API.

Project menyediakan preset contoh seperti **Xiaomi MiMo V2 Pro / Hunter Alpha**, serta preset model hemat dan premium. Harga tetap bisa diubah manual sesuai provider yang dipakai.

Semua kalkulasi berjalan di sisi client. API key tidak dikirim ke server.

## Fitur

- Dashboard analisis token API key
- Preset contoh Xiaomi MiMo V2 Pro / Hunter Alpha
- Preset budget model dan premium agent model
- Kalkulator jumlah request
- Kalkulator input token per request
- Kalkulator output token per request
- Harga input/output USD per 1 juta token
- Estimasi total token
- Estimasi biaya USD
- Estimasi biaya IDR
- Estimasi rata-rata biaya per request
- Simulasi monitor API key dengan masking
- Tampilan dark glassmorphism
- Responsive untuk desktop dan mobile
- Client-side only, tidak menyimpan API key
- Siap deploy ke Vercel

## Tech Stack

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- Lucide React Icons

## Struktur Project

```txt
token-api-analyzer/
├─ app/
│  ├─ globals.css
│  ├─ layout.tsx
│  └─ page.tsx
├─ components/
├─ lib/
├─ package.json
├─ next.config.js
├─ tailwind.config.ts
├─ postcss.config.js
└─ tsconfig.json
```

## Jalankan Lokal

```bash
npm install
npm run dev
```

Buka:

```txt
http://localhost:3000
```

## Build Production

```bash
npm run build
npm run start
```

## Deploy ke Vercel

1. Push project ini ke GitHub.
2. Buka Vercel.
3. Klik **Add New Project**.
4. Import repository ini.
5. Framework: **Next.js**.
6. Build command: `npm run build`.
7. Output directory: default Next.js, tidak perlu diubah.
8. Klik **Deploy**.

## Catatan Keamanan

- Jangan masukkan API key asli ke field publik jika website dipakai bersama.
- Project ini hanya melakukan kalkulasi client-side.
- Tidak ada backend yang menerima atau menyimpan API key.
- Untuk dashboard production, tambahkan authentication dan server-side usage tracking.

## Use Case

- Simulasi biaya sebelum menjalankan AI agent
- Estimasi budget API key LLM
- Dashboard admin untuk pemakaian token
- Demo pricing AI model
- Perbandingan provider AI berdasarkan input/output token

## License

MIT
