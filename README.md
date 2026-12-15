This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Mode maintenance

Dari **Admin → Pengaturan**, ubah **Mode maintenance** lalu pilih **Simpan perubahan**. Di `npm run dev`, status tersimpan dalam `.maintenance.local` yang diabaikan Git. `EXHIBITION_MAINTENANCE=false` menentukan default saat belum ada status tersimpan. Default tanpa konfigurasi adalah maintenance aktif.

Untuk Vercel, sambungkan [Global Config](https://vercel.com/docs/global-config/using-global-config) ke project dan mulai item boolean `exhibitionMaintenance` dengan nilai `true`. Vercel menyediakan `GLOBAL_CONFIG` saat project terhubung. Instalasi dengan `EDGE_CONFIG` juga didukung. Tambahkan `MAINTENANCE_VERCEL_TOKEN` sebagai secret server dengan izin memperbarui Global Config. Tambahkan `MAINTENANCE_VERCEL_TEAM_ID` jika resource ada di Vercel team. Gunakan store terpisah untuk preview dan production. Deploy sekali setelah konfigurasi tersambung. Perubahan berikutnya dari admin berlaku setelah status tersebar di Vercel.

## Konfigurasi rilis pameran

- Hubungkan preview ke backend Go memakai `NEXT_PUBLIC_API_URL`. Uji pengunjung, media, dan login dari origin yang sudah diizinkan oleh API.
- Gunakan `EXHIBITION_CSP_REPORT_ONLY=true` di preview untuk melihat pelanggaran kebijakan di console sebelum menerapkan enforcement.
- Setelah review privasi dan Vercel Web Analytics diaktifkan di project, set `NEXT_PUBLIC_EXHIBITION_ANALYTICS=true` pada build. Komponen analitik hanya dipasang pada halaman publik dan menyaring query string.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
