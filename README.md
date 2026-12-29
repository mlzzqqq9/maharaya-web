# MahaRaya — Website Parcel Lebaran 2027

Source code website statis Astro + Tailwind CSS untuk https://maharaya.web.id. Termasuk 6 halaman utama, 11 detail produk, 3 artikel awal, foto katalog baru, PDF asli, SEO dan JSON-LD.

## Jalankan
Node.js 20.19+ atau 22.12+ (Node 24 berhasil digunakan saat pembuatan). Buka folder ini sebagai project:
```sh
npm ci
npm run dev
```
Buka URL localhost yang ditampilkan. Untuk produksi:
```sh
npm run check
npm run build
npm run test:site
npm run preview
```
Hasil build: dist/. Upload folder dist ke hosting statis yang mendukung clean URLs (folder index.html). Atur DNS domain maharaya.web.id sesuai instruksi hosting, aktifkan HTTPS, redirect www dan HTTP ke domain canonical, lalu submit sitemap-index.xml ke Search Console. Domain belum dihubungkan atau dipublikasikan dalam pekerjaan ini.

## Files pengelolaan
- PRD.md: persyaratan produk dan cakupan.
- DESIGN.md: design system dan aturan visual.
- agent.md / AGENTS.md: aturan agen pengembang.
- skill.md: workflow pemeliharaan.
- src/data/products.ts: 11 set, harga, isi, kategori, page source.
- src/data/faq.ts: FAQ dan JSON-LD.
- src/data/site.ts: domain, WhatsApp, identitas lokal, schema bisnis.
- src/data/articles.ts: artikel awal.
- public/images/: foto baru WebP 768×768 dari referensi PDF, logo asli.
- public/katalog-lebaran-2027.pdf: PDF sumber asli.
- public/robots.txt, llms.txt; sitemap dihasilkan saat build; JSON-LD pada HTML.

## Batasan yang harus divalidasi sebelum publikasi
- Tidak ada alamat jalan, koordinat, jam buka, jumlah minimum, masa early bird, stok, SLA, atau kebijakan harga bulk yang diberikan. Tidak dibuat-buat.
- Foto diregenerasi; periksa detail visual (logo custom, motif, warna, jumlah item, ukuran), cocokkan dengan sampel sebelum go-live. Beberapa foto dapat memuat contoh branding pelanggan dari PDF, bukan klaim endorsement.
- Harga Rp50.000 atau sembako tidak tercantum di katalog; FAQ menyatakan ini.
- Semua harga adalah harga katalog, bukan konfirmasi stok/penawaran. Tidak ada checkout, akun, database, admin CRUD atau tracking analytics.
- SEO/AEO/GEO mendukung keterbacaan dan struktur, bukan jaminan peringkat. Validasi volume keyword dan Search Console setelah domain aktif.
