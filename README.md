# Sagu Nusantara — Repository Kelompok 02

Repository ini dibagi menjadi tiga aplikasi Next.js mandiri sesuai kebutuhan tugas. Struktur ini **aman untuk di-push ke satu repository GitHub**: setiap folder memiliki `package.json`, dependensi, dan instruksi menjalankan sendiri. Saat deploy ke Vercel, impor folder proyek yang sesuai sebagai *Root Directory*.

## Isi repository

| Folder | Kebutuhan tugas | Teknologi | Cara menjalankan |
| --- | --- | --- | --- |
| `next-design` | Design project | Next.js + TypeScript + data lokal | `cd next-design`, `npm install`, `npm run dev` |
| `next-sqlite` | Project dengan SQLite | Next.js + SQLite (`better-sqlite3`) | `cd next-sqlite`, `npm install`, `npm run dev` |
| `next-postgre` | Project Vercel + PostgreSQL | Next.js + Prisma + PostgreSQL | `cd next-postgre`, `npm install`, atur `.env`, `npm run dev` |

Gunakan Node.js **20 atau lebih baru**. Setiap aplikasi memakai http://localhost:3000; hentikan aplikasi sebelumnya atau gunakan port lain, misalnya `npm run dev -- -p 3001`.

## Konfigurasi database

### `next-sqlite`

Salin `.env.example` menjadi `.env`. Nilai default `DATABASE_URL="file:./storage/sagu.db"` cukup untuk pengembangan lokal. Database dan data awal dibuat otomatis saat aplikasi dibuka pertama kali.

### `next-postgre`

Salin `.env.example` menjadi `.env`, lalu isi `DATABASE_URL` (pooled) dan `DIRECT_URL` (direct) dari PostgreSQL/Prisma Postgres. Jalankan `npm run db:deploy` untuk menerapkan migrasi. Bila perlu mengisi ulang data contoh, gunakan `npm run db:seed`—perintah ini menghapus konten database terlebih dahulu.

Untuk Vercel, masukkan variabel dari `.env` ke **Project Settings → Environment Variables**, lalu set Root Directory ke `next-postgre`.

## Catatan GitHub

Jangan commit `.env`, `node_modules`, `.next`, database SQLite pada `storage/`, atau hasil Prisma di `generated/`; semuanya tercakup `.gitignore`. Commit `package-lock.json` yang tersedia agar instalasi konsisten.
