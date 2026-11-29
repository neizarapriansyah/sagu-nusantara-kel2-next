# Sagu Nusantara — Next.js + PostgreSQL + Vercel

Versi produksi Sagu Nusantara. Aplikasi menggunakan Next.js, Prisma ORM, dan PostgreSQL/Prisma Postgres sehingga dapat dideploy ke Vercel dengan database yang dipakai bersama.

## Menjalankan lokal

Butuh Node.js 20 atau lebih baru serta database PostgreSQL.

```bash
npm install
Copy-Item .env.example .env
# isi DATABASE_URL dan DIRECT_URL pada .env
npm run db:deploy
npm run dev
```

Buka http://localhost:3000. Untuk data contoh, jalankan `npm run db:seed`. Perintah tersebut menghapus isi data aplikasi sebelum mengisi ulang, jadi jangan gunakan pada database bersama tanpa persetujuan kelompok.

## Deploy ke Vercel

1. Import repository ke Vercel dan set **Root Directory** menjadi `next-postgre`.
2. Tambahkan `DATABASE_URL`, `DIRECT_URL`, `ADMIN_USERNAME`, `ADMIN_PASSWORD`, dan `SESSION_SECRET` di Environment Variables.
3. Jalankan `npm run db:deploy` dari komputer lokal atau pipeline sekali untuk menerapkan migrasi.
4. Deploy. Script `postinstall` akan menghasilkan Prisma Client otomatis.

## Dashboard admin

- Login: `/admin/login`
- Nilai awal akun: `admin` / `sagu123`; ganti melalui environment variables.
- Upload gambar disimpan pada filesystem aplikasi. Untuk production Vercel, gunakan layanan penyimpanan eksternal jika upload harus persisten antardeployment.

Jangan commit `.env`, `generated/`, `storage/`, `node_modules`, atau `.next`.
