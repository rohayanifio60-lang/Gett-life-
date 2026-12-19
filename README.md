# Gett Life – Massage & Cleaning Service

Website resmi **Gett Life – Massage & Cleaning**, dikelola oleh **PT Manason Jaya Mandiri** dan didirikan oleh **Doni Manason**.

- **Aplikasi Google Play**: [Gett Life - Massage & Cleaning](https://play.google.com/store/apps/details?id=net.gettlife.app)
- **Situs Resmi**: [www.gettlife.net](https://www.gettlife.net)
- **Telepon & WhatsApp**: [+62 813 2967 403](https://wa.me/628132967403)

## Fitur Utama

- **Dwibahasa (Indonesia & Inggris)**: Tombol pengalih bahasa (`ID · EN`) pada navigasi atas yang otomatis tersimpan di `localStorage` dan menyinkronkan atribut `<html lang>` serta metadata halaman.
- **Katalog Layanan & Kalkulator Estimasi**: Pilihan tab **Gett Massage** dan **Gett Cleaning** lengkap dengan rincian cakupan kerja serta simulasi tarif awal transparan dalam Rupiah.
- **Alur Pemesanan & Standar SOP**: Penjelasan 4 langkah pemesanan di aplikasi serta keunggulan layanan dan mitra terkurasi.
- **Program Kemitraan 1 Kota 1 Vendor**: Informasi peluang kolaborasi eksklusif bagi mitra pengelola wilayah maupun pendaftaran terapis dan cleaner.
- **Direktori & Halaman Artikel Wellness**: Kumpulan artikel edukasi kesehatan, pijat tradisional, refleksologi, aromaterapi, dan berita industri dengan pencarian, filter kategori, navigasi artikel terkait, serta injeksi metadata dari server.
- **Testimoni & FAQ Interaktif**: Cerita pengalaman pelanggan dan akordeon tanya jawab seputar layanan, peralatan, tarif, dan kemitraan.
- **Formulir Kontak & Kemitraan**: Formulir tervalidasi dwibahasa (`POST /api/inquiries`) yang mengembalikan nomor referensi pesan.
- **Navigasi Praktis**: Menggunakan logo resmi Gett Life, navigasi responsif seluler, dan satu tombol gulir ke atas saat halaman digulir.
- **Dukungan Sitemap & Robots**: Endpoint dinamis `/sitemap.xml` dan `/robots.txt` tertaut rapi di bagian bawah footer.

## Teknologi

- **Frontend**: React 19, TypeScript, Vite 8, Tailwind CSS v4, Lucide Icons
- **Backend**: Express 4 dengan `vite.middlewares` untuk pengembangan serta injeksi metadata/JSON-LD sisi server
- **Pengujian**: Node.js built-in test runner (`node:test`) melalui `tsx`

## Struktur Proyek

```text
.
├── index.html                  # Template HTML utama & metadata dasar
├── metadata.json               # Nama dan deskripsi aplikasi
├── server.ts                   # Server Express (API, sitemap.xml, robots.txt, injeksi metadata)
├── public/assets/aistudio/     # Aset logo resmi dan pratinjau aplikasi Play Store
└── src/
    ├── App.tsx                 # Routing SPA, state bahasa (ID/EN), sinkronisasi SEO
    ├── index.css               # Konfigurasi gaya Tailwind CSS v4
    ├── types.ts                # Tipe data TypeScript bersama
    ├── components/             # Komponen halaman & UI modular
    ├── data/
    │   ├── articles.ts         # Penggabungan & utilitas query artikel
    │   ├── articlesPart1-3.ts  # Kumpulan konten artikel massage & wellness
    │   ├── services.ts         # Kontak resmi, katalog layanan, testimoni, FAQ
    │   └── translations.ts     # Kamus terjemahan antarmuka ID/EN
    └── utils/
        ├── pricing.ts          # Perhitungan estimasi harga & filter artikel
        ├── seo.ts              # Generator JSON-LD, sitemap.xml, robots.txt
        ├── validation.ts       # Validasi formulir dwibahasa (ID/EN)
        └── core.test.ts        # Unit test logika inti
```

## Variabel Lingkungan

Salin `.env.example` menjadi `.env` bila menjalankan di lingkungan produksi sendiri:

```env
APP_URL="https://www.gettlife.net"
PORT=3000
```

## Menjalankan Proyek

1. Pasang dependensi:
   ```bash
   npm install
   ```
2. Jalankan server pengembangan (port `3000`):
   ```bash
   npm run dev
   ```
3. Jalankan pemeriksaan TypeScript:
   ```bash
   npm run lint
   ```
4. Jalankan unit test:
   ```bash
   npx tsx --test src/utils/core.test.ts
   ```
5. Bangun untuk produksi:
   ```bash
   npm run build
   ```
6. Jalankan server produksi:
   ```bash
   NODE_ENV=production npm start
   ```

## Endpoint Server

| Method | Path | Deskripsi |
| --- | --- | --- |
| `GET` | `/sitemap.xml` | Peta situs XML dinamis untuk seluruh halaman dan artikel |
| `GET` | `/robots.txt` | Aturan perayapan dan referensi sitemap dinamis |
| `GET` | `/api/articles` | Daftar seluruh artikel beserta jumlah total |
| `GET` | `/api/articles/:slug` | Detail satu artikel berdasarkan slug |
| `POST` | `/api/inquiries` | Pengiriman formulir pesan & kemitraan tervalidasi |

## Lisensi & Kepemilikan

© **PT Manason Jaya Mandiri** · Pendiri: **Doni Manason**. Hak cipta dilindungi.
