# ZEROONEFOUR (`zer014` / `@014zone`) Storefront

Website katalog dan pemesanan streetwear resmi **ZEROONEFOUR**. Siap langsung di-deploy ke **Vercel** sebagai aplikasi static Vite + React tanpa perlu mengatur environment variable tambahan.

## Menjalankan di Lokal

```bash
npm install
npm run dev
```

Build produksi:

```bash
npm run build
npm run preview
```

## Deploy ke Vercel

### Opsi 1: Lewat GitHub (Paling Mudah)
1. Push / ekspor proyek ini ke repositori GitHub.
2. Buka [vercel.com](https://vercel.com) → **Add New Project** → pilih repositori tersebut.
3. Pengaturan build sudah otomatis terbaca dari `vercel.json`:
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Klik **Deploy**.

### Opsi 2: Lewat Vercel CLI
```bash
npx vercel --prod
```

## Catatan Payment Gateway
Saat ini pembayaran aktif menggunakan **QRIS `014zone` (`NMID: ID1026591050830`)**, **Shopee by Request**, dan **Transfer Bank Manual**. Saat siap menghubungkan Midtrans / Xendit, Anda bisa menambahkan endpoint Serverless Functions di folder `/api/` Vercel.
