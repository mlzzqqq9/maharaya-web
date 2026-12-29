export type ProductFAQ = {
  q: string;
  a: string;
};

export type ProductDetailContent = {
  slug: string;
  summaryAnswer: string;
  seoDescription: string;
  recommendedRecipients: string[];
  recipientPurpose: ('Karyawan' | 'Klien' | 'Direksi' | 'Mitra' | 'Ibadah' | 'Keluarga')[];
  personalizationNote: string;
  shippingNote: string;
  faqs: ProductFAQ[];
  relatedSlugs: string[];
};

export const productContentMap: Record<string, ProductDetailContent> = {
  'botanical-glass-treats': {
    slug: 'botanical-glass-treats',
    summaryAnswer:
      'Botanical Glass & Treats adalah parcel Lebaran berisi gelas, matcha, dan cookies dalam softbox dengan tutup mika dan sleeve. Pilihan ini dapat dipertimbangkan untuk apresiasi karyawan, keluarga, atau relasi bisnis. Harga early bird Rp89.000 dan season Rp99.000 per set; ketersediaan dan masa berlaku harga dikonfirmasi sebelum pemesanan.',
    seoDescription:
      'Parcel Lebaran berkonsep ringkas berisi gelas, matcha, dan cookies dalam softbox dengan tutup mika serta sleeve, pilihan bingkisan apresiasi yang praktis untuk kebutuhan personal maupun perusahaan.',
    recommendedRecipients: ['Karyawan', 'Relasi bisnis', 'Keluarga'],
    recipientPurpose: ['Karyawan', 'Klien', 'Keluarga'],
    personalizationNote:
      'Opsi penambahan kartu ucapan atau penyesuaian sleeve mengikuti konfirmasi jumlah pesanan dan kelayakan produksi.',
    shippingNote:
      'Karena berisi gelas, kebutuhan pengemasan tambahan untuk pengiriman luar kota Malang dikonfirmasi bersama admin sebelum pemesanan.',
    faqs: [
      {
        q: 'Apa isi Botanical Glass & Treats?',
        a: 'Berdasarkan katalog MahaRaya 2027, setiap set Botanical Glass & Treats berisi gelas, matcha, dan cookies.'
      },
      {
        q: 'Apakah harga Rp89.000 tersedia untuk Botanical Glass & Treats?',
        a: 'Rp89.000 adalah harga early bird pada katalog, sedangkan harga season adalah Rp99.000 per set. Masa berlaku harga early bird dan ketersediaan stok perlu dikonfirmasi kepada admin.'
      },
      {
        q: 'Apa jenis kemasan Botanical Glass & Treats?',
        a: 'Paket ini dikemas menggunakan softbox dengan tutup mika dan sleeve.'
      },
      {
        q: 'Apakah Botanical Glass & Treats bisa dipesan dengan logo perusahaan?',
        a: 'Kebutuhan personalisasi seperti kartu ucapan atau penyesuaian sleeve dapat dikonsultasikan dengan admin sesuai jumlah pesanan dan jadwal produksi.'
      }
    ],
    relatedSlugs: ['jasmine-mug-cookies', 'samica-ceramic-duo', 'eid-everyday-totebag']
  },
  'jasmine-mug-cookies': {
    slug: 'jasmine-mug-cookies',
    summaryAnswer:
      'Jasmine Mug & Cookies adalah bingkisan Lebaran berisi mug, jasmine tea, dan cookies dalam kemasan softbox dengan tutup mika dan sleeve. Harga early bird tercatat Rp99.000 dan season Rp119.000 per set, dengan masa berlaku dan stok mengikuti konfirmasi admin.',
    seoDescription:
      'Bingkisan Lebaran untuk menikmati jasmine tea dan cookies dengan mug, cocok dipertimbangkan bagi penerima yang menyukai sajian sederhana dan fungsional untuk karyawan maupun pelanggan.',
    recommendedRecipients: ['Karyawan', 'Pelanggan', 'Relasi'],
    recipientPurpose: ['Karyawan', 'Klien', 'Keluarga'],
    personalizationNote:
      'Kartu ucapan perusahaan dan penyesuaian tampilan luar dapat didiskusikan berdasarkan kuantitas dan tenggat waktu pengadaan.',
    shippingNote:
      'Mengandung mug keramik; pengiriman antar kota memerlukan konfirmasi pengemasan pelindung tambahan.',
    faqs: [
      {
        q: 'Apa saja isi set Jasmine Mug & Cookies?',
        a: 'Set ini terdiri dari mug, jasmine tea, dan cookies dalam softbox dengan tutup mika dan sleeve.'
      },
      {
        q: 'Berapa harga Jasmine Mug & Cookies per set?',
        a: 'Harga season adalah Rp119.000 per set, dan tercantum harga early bird Rp99.000 per set yang masa berlakunya dikonfirmasi melalui admin.'
      },
      {
        q: 'Untuk siapa Jasmine Mug & Cookies paling relevan diberikan?',
        a: 'Set ini sering dipertimbangkan untuk apresiasi karyawan, pelanggan, maupun bingkisan keluarga dengan anggaran sekitar seratus ribu rupiah.'
      },
      {
        q: 'Bagaimana keamanan pengiriman untuk set berisi mug?',
        a: 'Pengemasan pengiriman dan kelayakan rute luar Malang dikonfirmasi terlebih dahulu kepada admin sebelum pemesanan difinalkan.'
      }
    ],
    relatedSlugs: ['botanical-glass-treats', 'samica-ceramic-duo', 'jasmine-celebration']
  },
  'samica-ceramic-duo': {
    slug: 'samica-ceramic-duo',
    summaryAnswer:
      'Samica Ceramic Duo adalah parcel Lebaran set keramik berisi dua cangkir dan satu saucer dalam hardbox top bottom full print dengan skat. Harga early bird Rp129.000 dan season Rp149.000 per set.',
    seoDescription:
      'Parcel Lebaran set keramik berisi dua cangkir dan satu saucer dalam hardbox top bottom full print dengan skat, relevan untuk hadiah praktis bernuansa elegan bagi klien dan mitra bisnis.',
    recommendedRecipients: ['Klien', 'Mitra bisnis', 'Karyawan'],
    recipientPurpose: ['Klien', 'Mitra', 'Karyawan'],
    personalizationNote:
      'Hardbox top bottom full print dan skat memungkinkan konsultasi kartu ucapan atau branding sesuai ketentuan jumlah minimal produksi.',
    shippingNote:
      'Berisi set keramik dengan skat pelindung di dalam hardbox; konfirmasi metode pengiriman dan packing luar kota diperlukan.',
    faqs: [
      {
        q: 'Berapa jumlah cangkir dan saucer dalam Samica Ceramic Duo?',
        a: 'Setiap set Samica Ceramic Duo berisi 2 cangkir dan 1 saucer.'
      },
      {
        q: 'Seperti apa kemasan Samica Ceramic Duo?',
        a: 'Set ini dikemas dalam hardbox top bottom full print yang sudah dilengkapi skat di bagian dalam.'
      },
      {
        q: 'Apakah harga early bird Rp129.000 masih berlaku?',
        a: 'Harga early bird Rp129.000 dan season Rp149.000 tercantum pada katalog 2027. Masa berlaku early bird dikonfirmasi oleh admin saat pengajuan penawaran.'
      },
      {
        q: 'Apakah Samica Ceramic Duo cocok untuk bingkisan klien dan mitra?',
        a: 'Ya, kombinasi set keramik dan kemasan hardbox menjadikannya pilihan yang rapi untuk klien, mitra kerja, maupun apresiasi tim.'
      }
    ],
    relatedSlugs: ['jasmine-mug-cookies', 'royal-tea-collection', 'botanical-glass-treats']
  },
  'eid-everyday-totebag': {
    slug: 'eid-everyday-totebag',
    summaryAnswer:
      'Eid Everyday Totebag adalah pilihan souvenir Lebaran fungsional berupa totebag berukuran 40 × 12 × 35 cm dengan harga katalog Rp79.000 per set. Cocok untuk pengadaan massal karyawan, peserta acara, maupun komunitas.',
    seoDescription:
      'Pilihan souvenir Lebaran fungsional berupa totebag berukuran 40 × 12 × 35 cm yang dapat digunakan kembali, praktis untuk distribusi massal karyawan maupun peserta acara.',
    recommendedRecipients: ['Karyawan', 'Peserta acara', 'Komunitas'],
    recipientPurpose: ['Karyawan', 'Keluarga'],
    personalizationNote:
      'Opsi penambahan label, kartu ucapan, atau penyesuaian desain untuk kebutuhan acara perusahaan dikonfirmasi terlebih dahulu.',
    shippingNote:
      'Produk berbahan tas kain relatif ringkas untuk pengiriman massal maupun distribusi multi-alamat; ongkos kirim dikonfirmasi admin.',
    faqs: [
      {
        q: 'Berapa ukuran Eid Everyday Totebag?',
        a: 'Ukuran totebag yang tercantum pada katalog MahaRaya 2027 adalah 40 × 12 × 35 cm.'
      },
      {
        q: 'Berapa harga Eid Everyday Totebag?',
        a: 'Harga resmi katalog untuk Eid Everyday Totebag adalah Rp79.000 per set. Set ini tidak memiliki harga early bird terpisah.'
      },
      {
        q: 'Apakah Eid Everyday Totebag berisi makanan atau minuman?',
        a: 'Berdasarkan katalog, set ini berisi totebag berukuran 40 × 12 × 35 cm tanpa isian makanan atau minuman.'
      },
      {
        q: 'Apakah cocok untuk pengiriman jarak jauh ke berbagai kota?',
        a: 'Karena tidak mengandung barang pecah belah atau makanan basah, totebag lebih ringkas dikoordinasikan untuk pengiriman antar kota setelah konfirmasi admin.'
      }
    ],
    relatedSlugs: ['botanical-glass-treats', 'jasmine-mug-cookies', 'the-reverence-set']
  },
  'signature-home-treats': {
    slug: 'signature-home-treats',
    summaryAnswer:
      'Signature Home & Treats adalah parcel Lebaran kategori Signature seharga Rp345.000 per set yang memadukan tote bag, diffuser, spray, tea, cookies, dan homeware.',
    seoDescription:
      'Parcel Lebaran premium yang memadukan tote bag, wewangian ruang berupa diffuser dan spray, sajian tea dan cookies, serta homeware untuk bingkisan rumah, klien, dan keluarga.',
    recommendedRecipients: ['Klien', 'Keluarga', 'Mitra bisnis'],
    recipientPurpose: ['Klien', 'Mitra', 'Keluarga'],
    personalizationNote:
      'Konsultasikan kartu ucapan perusahaan atau penyesuaian kemasan dengan admin sesuai jumlah pesanan.',
    shippingNote:
      'Mengandung item cair/wewangian dan homeware; kelayakan ekspedisi ke kota tujuan perlu dikonfirmasi sebelum pemesanan.',
    faqs: [
      {
        q: 'Apa saja isi dalam Signature Home & Treats?',
        a: 'Isi set meliputi tote bag, diffuser, spray, tea, cookies, dan homeware sesuai keterangan katalog 2027.'
      },
      {
        q: 'Berapa harga Signature Home & Treats?',
        a: 'Harga katalog Signature Home & Treats adalah Rp345.000 per set.'
      },
      {
        q: 'Untuk siapa Signature Home & Treats direkomendasikan?',
        a: 'Set ini dirancang untuk klien prioritas, mitra bisnis, maupun bingkisan keluarga yang menginginkan kombinasi sajian dan perlengkapan rumah.'
      }
    ],
    relatedSlugs: ['jasmine-celebration', 'royal-tea-collection', 'botanical-matcha-ritual']
  },
  'jasmine-celebration': {
    slug: 'jasmine-celebration',
    summaryAnswer:
      'Jasmine Celebration adalah parcel Lebaran sajian dalam kemasan tabung seharga Rp252.000 per set, berisi sirup Marjan, cookies, kurma, dan wafer untuk momen silaturahmi.',
    seoDescription:
      'Parcel Lebaran sajian dalam kemasan tabung berisi sirup Marjan, cookies, kurma, dan wafer untuk momen silaturahmi bersama mitra, pelanggan, dan keluarga.',
    recommendedRecipients: ['Mitra bisnis', 'Pelanggan', 'Keluarga'],
    recipientPurpose: ['Mitra', 'Klien', 'Keluarga'],
    personalizationNote:
      'Kemasan tabung dapat dilengkapi kartu ucapan resmi perusahaan sesuai konfirmasi.',
    shippingNote:
      'Mengandung sirup kemasan botol dalam tabung; pastikan konfirmasi metode pengiriman yang aman dengan admin.',
    faqs: [
      {
        q: 'Apa isi paket Jasmine Celebration?',
        a: 'Jasmine Celebration berisi sirup Marjan, cookies, kurma, dan wafer.'
      },
      {
        q: 'Bagaimana bentuk kemasan Jasmine Celebration?',
        a: 'Paket ini menggunakan kemasan tabung khas seri Signature MahaRaya.'
      },
      {
        q: 'Berapa harga Jasmine Celebration per set?',
        a: 'Harga katalog Jasmine Celebration adalah Rp252.000 per set.'
      },
      {
        q: 'Apakah cocok untuk pengadaan mitra dan pelanggan?',
        a: 'Ya, isian sajian hari raya yang lengkap dalam kemasan tabung menjadikannya pilihan populer untuk mitra usaha dan pelanggan.'
      }
    ],
    relatedSlugs: ['signature-home-treats', 'samica-ceramic-duo', 'royal-tea-collection']
  },
  'royal-tea-collection': {
    slug: 'royal-tea-collection',
    summaryAnswer:
      'Royal Tea Collection adalah parcel Lebaran kategori Signature seharga Rp585.000 per set berisi 6 cangkir dan 6 saucer dalam kemasan hardbox dengan opsi custom logo sesuai konfirmasi.',
    seoDescription:
      'Set enam cangkir dan enam saucer dalam hardbox, pilihan parcel Lebaran berkelas untuk kebutuhan gifting direksi, tamu kehormatan, atau relasi strategis perusahaan.',
    recommendedRecipients: ['Direksi', 'VIP', 'Relasi strategis'],
    recipientPurpose: ['Direksi', 'Klien', 'Mitra'],
    personalizationNote:
      'Tersedia opsi custom logo pada item atau hardbox sesuai konfirmasi minimum order, desain, dan jadwal produksi.',
    shippingNote:
      'Set keramik 12 buah memerlukan pengemasan pelindung ekstra untuk pengiriman jarak jauh; konfirmasikan alamat tujuan dengan admin.',
    faqs: [
      {
        q: 'Berapa jumlah cangkir dan saucer pada Royal Tea Collection?',
        a: 'Setiap set Royal Tea Collection berisi 6 cangkir dan 6 saucer.'
      },
      {
        q: 'Apakah Royal Tea Collection mendukung custom logo?',
        a: 'Ya, katalog mencantumkan opsi custom logo dan hardbox yang spesifikasi final serta ketentuannya perlu dikonfirmasi kepada admin.'
      },
      {
        q: 'Berapa harga Royal Tea Collection?',
        a: 'Harga katalog Royal Tea Collection adalah Rp585.000 per set.'
      },
      {
        q: 'Siapa target penerima yang sesuai untuk Royal Tea Collection?',
        a: 'Koleksi ini sesuai untuk jajaran direksi, pejabat instansi, tamu VIP, dan relasi bisnis strategis.'
      }
    ],
    relatedSlugs: ['botanical-matcha-ritual', 'signature-home-treats', 'samica-ceramic-duo']
  },
  'botanical-matcha-ritual': {
    slug: 'botanical-matcha-ritual',
    summaryAnswer:
      'Botanical Matcha Ritual adalah set parcel Lebaran bertema matcha dan teh seharga Rp689.000 per set, berisi alat seduh, matcha, jasmine tea, dan cookies.',
    seoDescription:
      'Set parcel Lebaran bertema matcha dan teh yang menggabungkan peralatan seduh dan sajian pilihan dalam satu koleksi premium untuk penerima VIP dan relasi spesial.',
    recommendedRecipients: ['VIP', 'Direksi', 'Relasi spesial'],
    recipientPurpose: ['Direksi', 'Klien', 'Mitra'],
    personalizationNote:
      'Kartu ucapan dan penyesuaian tampilan pengadaan perusahaan dikonfirmasi sebelum produksi dimulai.',
    shippingNote:
      'Mengandung peralatan seduh; koordinasikan kebutuhan packing kayu/pelindung bila dikirim ke luar kota Malang.',
    faqs: [
      {
        q: 'Apa saja isi Botanical Matcha Ritual?',
        a: 'Set ini berisi alat seduh, matcha, jasmine tea, dan cookies.'
      },
      {
        q: 'Berapa harga Botanical Matcha Ritual?',
        a: 'Harga resmi katalog untuk Botanical Matcha Ritual adalah Rp689.000 per set.'
      },
      {
        q: 'Untuk kebutuhan apa Botanical Matcha Ritual paling tepat dipilih?',
        a: 'Sebagai koleksi premium dengan harga tertinggi di katalog 2027, set ini cocok untuk hadiah VIP, pimpinan perusahaan, atau relasi khusus.'
      }
    ],
    relatedSlugs: ['royal-tea-collection', 'signature-home-treats', 'jasmine-celebration']
  },
  'sacred-harmony': {
    slug: 'sacred-harmony',
    summaryAnswer:
      'Sacred Harmony adalah parcel Lebaran ibadah seharga Rp400.000 per set berisi 2 sajadah turkey bordir ukuran 47 × 100 cm, pouch, dan rumbai (tassel) dalam hardbox double door dan gift card.',
    seoDescription:
      'Parcel Lebaran ibadah berupa sepasang sajadah turkey bordir dengan pouch dan rumbai, dikemas dalam hardbox double door beserta gift card untuk bingkisan pasangan maupun mitra.',
    recommendedRecipients: ['Pasangan', 'Mitra', 'Keluarga'],
    recipientPurpose: ['Ibadah', 'Mitra', 'Keluarga'],
    personalizationNote:
      'Motif dan posisi bordir mengikuti stok yang tersedia; opsi custom bordir perlu dikonfirmasi lebih awal.',
    shippingNote:
      'Kemasan hardbox double door dikemas rapi; konfirmasi ongkos kirim berdasarkan volume kotak dan jumlah set.',
    faqs: [
      {
        q: 'Apa isi dan ukuran sajadah pada Sacred Harmony?',
        a: 'Sacred Harmony berisi 2 sajadah turkey bordir berukuran 47 × 100 cm, pouch, dan rumbai (tassel).'
      },
      {
        q: 'Apa jenis kemasan Sacred Harmony?',
        a: 'Paket ini menggunakan hardbox double door dan sudah dilengkapi gift card.'
      },
      {
        q: 'Apakah motif dan posisi bordir bisa dipilih atau dicustom?',
        a: 'Motif dan posisi bordir mengikuti stok yang tersedia, sedangkan opsi custom bordir dapat dikonsultasikan kepada admin.'
      },
      {
        q: 'Berapa harga Sacred Harmony?',
        a: 'Harga katalog Sacred Harmony adalah Rp400.000 per set.'
      }
    ],
    relatedSlugs: ['the-reverence-set', 'serene-eid-duo', 'signature-home-treats']
  },
  'the-reverence-set': {
    slug: 'the-reverence-set',
    summaryAnswer:
      'The Reverence Set adalah bingkisan ibadah seharga Rp250.000 per set berisi 2 sajadah couple berbahan silky/satin tebal 3 mm dan pouch printing dalam hardbox top bottom full print.',
    seoDescription:
      'Bingkisan sajadah couple dengan material silky atau satin ketebalan 3 mm dan pouch printing dalam hardbox top bottom full print, sesuai untuk hadiah ibadah relasi maupun keluarga.',
    recommendedRecipients: ['Relasi', 'Keluarga', 'Karyawan'],
    recipientPurpose: ['Ibadah', 'Klien', 'Keluarga'],
    personalizationNote:
      'Motif dan penempatan logo mengikuti stok yang tersedia atau hasil konfirmasi pengadaan.',
    shippingNote:
      'Tidak mengandung makanan atau barang pecah belah, sehingga relatif aman untuk pengiriman antar kota setelah konfirmasi tarif.',
    faqs: [
      {
        q: 'Apa bahan dan ketebalan sajadah pada The Reverence Set?',
        a: 'The Reverence Set menggunakan bahan silky/satin dengan ketebalan 3 mm dan dilengkapi pouch sajadah dengan printing.'
      },
      {
        q: 'Bagaimana kemasan The Reverence Set?',
        a: 'Set ini dikemas dalam hardbox top bottom full print dengan desain eksklusif.'
      },
      {
        q: 'Berapa harga The Reverence Set?',
        a: 'Harga katalog The Reverence Set adalah Rp250.000 per set.'
      },
      {
        q: 'Apakah motif dan logo pada gambar selalu sama persis?',
        a: 'Berdasarkan catatan katalog, motif dan penempatan logo mengikuti stok yang tersedia; konfirmasi dengan admin sebelum memesan.'
      }
    ],
    relatedSlugs: ['sacred-harmony', 'serene-eid-duo', 'jasmine-celebration']
  },
  'serene-eid-duo': {
    slug: 'serene-eid-duo',
    summaryAnswer:
      'Serene Eid Duo adalah parcel Lebaran ibadah seharga Rp450.000 per set berisi sarung Fine Lightweight Rayon (210 × 115 cm), mukena Fine Silky Weave dengan finishing laser-cut, dan pouch mukena dalam box packaging dan gift card.',
    seoDescription:
      'Parcel Lebaran ibadah berisi sarung Fine Lightweight Rayon dan mukena Fine Silky Weave dengan finishing laser-cut serta pouch mukena dalam box packaging dan gift card.',
    recommendedRecipients: ['Keluarga', 'Relasi bisnis', 'Direksi'],
    recipientPurpose: ['Ibadah', 'Direksi', 'Keluarga'],
    personalizationNote:
      'Sudah termasuk gift card; penyesuaian ucapan perusahaan dapat didiskusikan dengan admin.',
    shippingNote:
      'Produk tekstil ibadah dalam box packaging aman untuk koordinasi pengiriman luar kota dengan konfirmasi ongkir.',
    faqs: [
      {
        q: 'Apa material dan ukuran pada Serene Eid Duo?',
        a: 'Set ini berisi sarung Fine Lightweight Rayon berukuran 210 × 115 cm, mukena Fine Silky Weave dengan finishing laser-cut, dan pouch mukena.'
      },
      {
        q: 'Apakah Serene Eid Duo sudah termasuk box dan gift card?',
        a: 'Ya, kemasan terdiri dari box packaging dan gift card.'
      },
      {
        q: 'Berapa harga Serene Eid Duo?',
        a: 'Harga katalog Serene Eid Duo adalah Rp450.000 per set.'
      }
    ],
    relatedSlugs: ['sacred-harmony', 'the-reverence-set', 'royal-tea-collection']
  }
};
