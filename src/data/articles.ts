export type ArticleSection = {
  h: string;
  p: string;
};

export type Article = {
  slug: string;
  title: string;
  desc: string;
  date: string;
  image: string;
  topic: string;
  summary: string[];
  relatedProductSlugs: string[];
  sources: string[];
  sections: ArticleSection[];
};

export const articles: Article[] = [
  {
    slug: 'parcel-lebaran-untuk-perusahaan',
    title: 'Panduan Memilih Parcel Lebaran untuk Perusahaan',
    desc: 'Cara menentukan anggaran, isi, kemasan, dan personalisasi untuk bingkisan perusahaan.',
    date: '2026-12-29',
    image: '/images/royal-tea-collection.webp',
    topic: 'Pengadaan Corporate',
    summary: [
      'Bedakan kebutuhan paket untuk karyawan (adil dan fungsional) dengan relasi strategis atau direksi (presentasi dan personalisasi).',
      'Hitung total anggaran secara utuh: harga katalog per set, potensi biaya personalisasi, kemasan tambahan, dan pengiriman.',
      'Katalog MahaRaya 2027 mencakup pilihan dari Rp79.000 hingga Rp689.000 per set, seperti Botanical Glass & Treats, Jasmine Celebration, Royal Tea Collection, dan Serene Eid Duo.',
      'Siapkan brief pengadaan berisi jumlah, anggaran per penerima, tanggal dibutuhkan, kota tujuan, dan file logo sebelum meminta penawaran resmi.'
    ],
    relatedProductSlugs: [
      'botanical-glass-treats',
      'jasmine-celebration',
      'royal-tea-collection',
      'serene-eid-duo'
    ],
    sources: [
      'Katalog Lebaran Hampers Collection 2027 MahaRaya (spesifikasi set, kategori, dan harga resmi)',
      'Ketentuan pengadaan dan estimasi produksi MahaRaya Malang'
    ],
    sections: [
      {
        h: 'Mulai dari penerima dan tujuan',
        p: 'Parcel untuk karyawan perlu terasa adil dan berguna, sementara hadiah bagi mitra strategis dapat mengutamakan presentasi dan personalisasi. Buat daftar penerima dan tentukan apakah seluruh penerima menerima paket yang sama.'
      },
      {
        h: 'Tentukan anggaran yang utuh',
        p: 'Hitung harga set, biaya personalisasi jika ada, kemasan tambahan, dan pengiriman. Harga katalog merupakan titik awal, bukan penawaran final untuk jumlah tertentu. Mintalah penawaran tertulis agar procurement dapat membandingkan spesifikasi yang sama.'
      },
      {
        h: 'Pilih isi sesuai karakter penerima',
        p: 'Set tea dan homeware cocok untuk relasi bisnis; untuk bingkisan ibadah, pertimbangkan sajadah atau set sarung dan mukena. Royal Tea Collection, Sacred Harmony, dan Serene Eid Duo merupakan pilihan katalog MahaRaya.'
      },
      {
        h: 'Siapkan brief pengadaan',
        p: 'Sampaikan jumlah, anggaran, tanggal dibutuhkan, lokasi tujuan serta file logo sebelum meminta penawaran. Pastikan sampel, desain, dan jadwal produksi disetujui sebelum melakukan pemesanan.'
      }
    ]
  },
  {
    slug: 'parcel-lebaran-100-ribu',
    title: 'Pilihan Parcel Lebaran Sekitar Rp100 Ribu',
    desc: 'Membandingkan isi paket katalog yang mendekati anggaran Rp100.000 tanpa mengabaikan kualitas.',
    date: '2026-12-29',
    image: '/images/botanical-glass-treats.webp',
    topic: 'Inspirasi berdasarkan Anggaran',
    summary: [
      'Eid Everyday Totebag tersedia di Rp79.000 per set untuk kebutuhan fungsional dan distribusi ringkas.',
      'Botanical Glass & Treats tercatat Rp99.000 (season) dan Rp89.000 (early bird, masa berlaku dikonfirmasi admin).',
      'Jasmine Mug & Cookies tercatat Rp119.000 (season) dan Rp99.000 (early bird, masa berlaku dikonfirmasi admin).',
      'Anggaran sekitar Rp100.000 per set belum termasuk personalisasi logo atau ongkos kirim ke alamat tujuan.'
    ],
    relatedProductSlugs: [
      'eid-everyday-totebag',
      'botanical-glass-treats',
      'jasmine-mug-cookies'
    ],
    sources: [
      'Katalog Lebaran Hampers Collection 2027 MahaRaya (halaman 4, 5, dan 7)'
    ],
    sections: [
      {
        h: 'Perhatikan dua jenis harga katalog',
        p: 'Botanical Glass & Treats memiliki harga early bird Rp89.000 dan season Rp99.000, sedangkan Jasmine Mug & Cookies memiliki harga early bird Rp99.000 dan season Rp119.000. Masa berlaku early bird perlu dikonfirmasi.'
      },
      {
        h: 'Bandingkan manfaat isi paket',
        p: 'Gelas, matcha, dan cookies dapat diberikan kepada penerima yang menyukai sajian ringan. Mug, jasmine tea, dan cookies merupakan pilihan untuk menikmati waktu santai. Totebag Rp79.000 cocok bagi penerima yang menyukai barang fungsional.'
      },
      {
        h: 'Kemasan dan biaya lain',
        p: 'Kedua set sajian memakai softbox dengan tutup mika dan sleeve. Tanyakan biaya custom logo dan pengiriman, terutama jika pesanan dikirim ke beberapa alamat.'
      },
      {
        h: 'Cek kembali anggaran akhir',
        p: 'Anggaran Rp100.000 per orang belum tentu mencakup pengiriman atau personalisasi. Sampaikan jumlah dan kebutuhan ke admin sebelum memilih.'
      }
    ]
  },
  {
    slug: 'parcel-lebaran-ibadah',
    title: 'Parcel Lebaran Ibadah yang Berkesan dan Fungsional',
    desc: 'Inspirasi bingkisan sajadah couple, sarung, dan mukena untuk keluarga maupun relasi.',
    date: '2026-12-29',
    image: '/images/serene-eid-duo.webp',
    topic: 'Bingkisan Ibadah',
    summary: [
      'Tiga set kategori Ibadah di katalog 2027: The Reverence Set (Rp250.000), Sacred Harmony (Rp400.000), dan Serene Eid Duo (Rp450.000).',
      'Sacred Harmony berisi 2 sajadah turkey bordir 47 × 100 cm, pouch, dan tassel dalam hardbox double door.',
      'The Reverence Set memakai bahan silky/satin tebal 3 mm dengan pouch printing, sedangkan Serene Eid Duo memadukan sarung rayon dan mukena laser-cut.',
      'Motif dan posisi bordir atau logo pada set sajadah mengikuti stok yang tersedia dan perlu dikonfirmasi.'
    ],
    relatedProductSlugs: [
      'sacred-harmony',
      'the-reverence-set',
      'serene-eid-duo'
    ],
    sources: [
      'Katalog Lebaran Hampers Collection 2027 MahaRaya (halaman 13, 15, dan 16)'
    ],
    sections: [
      {
        h: 'Pilih berdasarkan kebutuhan ibadah',
        p: 'Bingkisan ibadah mengutamakan kenyamanan dan penggunaan jangka panjang. Sacred Harmony berisi dua sajadah turkey bordir berukuran 47 × 100 cm, pouch, dan rumbai, dengan hardbox double door.'
      },
      {
        h: 'Kenali material dan ukuran',
        p: 'The Reverence Set menggunakan bahan silky atau satin dengan ketebalan 3 mm dan pouch printing. Serene Eid Duo memadukan sarung Fine Lightweight Rayon 210 × 115 cm dan mukena Fine Silky Weave dengan finishing laser-cut.'
      },
      {
        h: 'Konfirmasi motif dan personalisasi',
        p: 'Motif serta posisi bordir bisa mengikuti stok, jadi pastikan warna dan desain sebelum memesan. Jangan menjadikan foto sebagai satu-satunya acuan material maupun ukuran.'
      },
      {
        h: 'Sesuaikan dengan penerima',
        p: 'Sajadah couple cocok sebagai bingkisan pasangan, sementara set sarung dan mukena menghadirkan pilihan untuk keluarga atau relasi. Sertakan kartu ucapan yang relevan dengan hubungan penerima.'
      }
    ]
  }
];
