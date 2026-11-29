# Sagu Nusantara — Design Project

Versi **frontend statis** Sagu Nusantara berbasis Next.js App Router dan TypeScript. Proyek ini memakai data lokal dan tidak memiliki database, API, autentikasi, atau dashboard admin.

## Menjalankan proyek

Butuh Node.js 20 atau lebih baru.

```bash
npm install
npm run dev
```

Buka http://localhost:3000. Untuk memeriksa build produksi, jalankan `npm run build` lalu `npm start`.

## Struktur penting

- `app/` — layout, halaman utama, dan CSS global.
- `components/` — section dan komponen antarmuka publik.
- `data/defaultData.ts` — konten contoh.
- `public/assets/` — gambar dan ikon desain.
