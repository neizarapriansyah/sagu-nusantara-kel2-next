# Sagu Nusantara — Next.js + SQLite

Versi aplikasi penuh Sagu Nusantara yang menyimpan konten website, hasil kuis, aktivitas, dan data dashboard admin secara lokal menggunakan SQLite (`better-sqlite3`). Cocok untuk demonstrasi lokal tanpa layanan database eksternal.

## Menjalankan

Butuh Node.js 20 atau lebih baru.

```bash
npm install
Copy-Item .env.example .env
npm run dev
```

Buka http://localhost:3000. Database akan dibuat otomatis di `storage/sagu.db` dan langsung diisi data awal saat aplikasi pertama kali dibuka. Untuk build produksi jalankan `npm run build`, kemudian `npm start`.

## Dashboard admin

- Login: `/admin/login`
- Akun awal: `admin` / `sagu123`
- Ganti kredensial dan `SESSION_SECRET` melalui `.env`, terutama sebelum deploy.

## Catatan

- Jangan commit `.env` dan folder `storage/`; keduanya telah dikecualikan oleh `.gitignore`.
- SQLite sesuai untuk penggunaan lokal/demonstrasi. Untuk deployment Vercel dengan database bersama, gunakan folder `../next-postgre`.
