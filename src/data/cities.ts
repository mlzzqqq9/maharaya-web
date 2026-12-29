export type CityFAQ = {
  q: string;
  a: string;
};

export type CityPage = {
  slug: string;
  name: string;
  label: string;
  regionLabel: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  angleTitle: string;
  angleBody: string;
  featuredSlugs: string[];
  guideCorporate: string;
  guidePersonal: string;
  deliveryFocus: string;
  faqs: CityFAQ[];
};

export const cities: CityPage[] = [
  {
    slug: 'parcel-lebaran-jakarta',
    name: 'Jakarta',
    label: 'Jakarta',
    regionLabel: 'DKI Jakarta',
    title: 'Parcel Lebaran Jakarta untuk Perusahaan & Direksi | MahaRaya',
    description:
      'Konsultasikan pengadaan parcel Lebaran tujuan Jakarta dari MahaRaya Malang. Pilih set premium untuk direksi, klien, dan divisi kantor beserta simulasi harga.',
    h1: 'Parcel Lebaran Jakarta untuk Perusahaan dan Keluarga',
    intro:
      'MahaRaya melayani konsultasi pengadaan parcel Lebaran dengan tujuan pengiriman Jakarta dari workshop kami di Malang. Perusahaan dan keluarga di Jakarta dapat memilih 11 set katalog resmi, membandingkan anggaran per penerima, serta mengoordinasikan dokumen penawaran dan daftar alamat penerima.',
    angleTitle: 'Pengadaan kantor, banyak divisi, dan apresiasi direksi',
    angleBody:
      'Kebutuhan parcel Lebaran di Jakarta umumnya melibatkan pembagian anggaran antar divisi—mulai dari paket apresiasi tim hingga bingkisan eksklusif untuk direksi dan klien prioritas. Tim kami membantu menyusun opsi set yang serasi beserta kebutuhan kartu ucapan dan dokumen penawaran resmi.',
    featuredSlugs: ['royal-tea-collection', 'botanical-matcha-ritual', 'signature-home-treats', 'samica-ceramic-duo'],
    guideCorporate:
      'Untuk kantor dengan beberapa divisi atau alamat di Jabodetabek, siapkan daftar penerima per klaster paket, kebutuhan logo/kartu ucapan, serta tanggal target serah terima agar jadwal produksi dan pengemasan dapat dikonfirmasi sejak awal.',
    guidePersonal:
      'Untuk bingkisan keluarga atau kolega di Jakarta, tentukan jenis set yang diinginkan dan konfirmasikan kelayakan pengiriman—terutama untuk produk keramik atau kaca—kepada admin sebelum pemesanan.',
    deliveryFocus:
      'Pengiriman ke Jakarta dikoordinasikan dari Malang. Karena beberapa set berisi keramik, gelas, atau botol sirup, kelayakan ekspedisi, pengemasan pelindung, dan ongkos kirim dikonfirmasi sebelum jadwal dikunci.',
    faqs: [
      {
        q: 'Apakah MahaRaya memiliki toko atau cabang di Jakarta?',
        a: 'Tidak. MahaRaya berbasis dan memproduksi pesanan dari workshop di Vila Gunung Buring, Malang, Jawa Timur. Pengadaan untuk tujuan Jakarta dikonsultasikan dan dikoordinasikan melalui admin.'
      },
      {
        q: 'Paket apa yang sering dipertimbangkan untuk direksi atau klien di Jakarta?',
        a: 'Royal Tea Collection (Rp585.000), Botanical Matcha Ritual (Rp689.000), dan Signature Home & Treats (Rp345.000) merupakan opsi Signature yang relevan untuk jajaran manajemen dan relasi strategis.'
      },
      {
        q: 'Bagaimana jika perusahaan di Jakarta membutuhkan pembagian paket per divisi?',
        a: 'Anda dapat mengombinasikan beberapa set katalog—misalnya Essential untuk staf dan Signature atau Ibadah untuk manajemen—dalam satu pengajuan penawaran resmi dengan rincian daftar penerima.'
      },
      {
        q: 'Berapa lama estimasi produksi untuk pengiriman ke Jakarta?',
        a: 'Estimasi produksi normal adalah 7–14 hari dan opsi rush 3–7 hari sesuai konfirmasi stok serta kapasitas. Waktu produksi tersebut terpisah dari waktu perjalanan pengiriman menuju Jakarta.'
      }
    ]
  },
  {
    slug: 'parcel-lebaran-surabaya',
    name: 'Surabaya',
    label: 'Surabaya',
    regionLabel: 'Jawa Timur',
    title: 'Parcel Lebaran Surabaya untuk Perusahaan | MahaRaya',
    description:
      'Konsultasikan parcel Lebaran tujuan Surabaya dari MahaRaya Malang. Pilih paket untuk karyawan dan mitra, hitung kebutuhan per set, dan minta penawaran corporate.',
    h1: 'Parcel Lebaran Surabaya untuk Perusahaan dan Keluarga',
    intro:
      'MahaRaya menyediakan pilihan parcel Lebaran untuk pengadaan dengan tujuan Surabaya dari basis operasional di Malang. Pilih set untuk apresiasi karyawan dan relasi bisnis, tentukan anggaran per penerima, lalu konsultasikan jumlah, personalisasi, serta lokasi pengiriman untuk memperoleh penawaran resmi.',
    angleTitle: 'Parcel karyawan dan mitra perusahaan di Jawa Timur',
    angleBody:
      'Sebagai pusat bisnis Jawa Timur, kebutuhan pengadaan di Surabaya kerap memadukan bingkisan karyawan dalam jumlah terukur dengan paket silaturahmi untuk mitra usaha. Kedekatan wilayah Malang–Surabaya memudahkan koordinasi jadwal serah terima setelah produksi selesai.',
    featuredSlugs: ['botanical-glass-treats', 'jasmine-celebration', 'serene-eid-duo', 'samica-ceramic-duo'],
    guideCorporate:
      'Tentukan jumlah set per kategori penerima, konfirmasikan apakah membutuhkan kartu ucapan perusahaan atau penyesuaian kemasan, lalu kirimkan alamat titik serah terima di Surabaya untuk penghitungan estimasi biaya pengiriman.',
    guidePersonal:
      'Pembeli personal di Surabaya dapat memilih mulai dari Eid Everyday Totebag (Rp79.000), Botanical Glass & Treats, hingga seri Ibadah seperti Serene Eid Duo sesuai anggaran.',
    deliveryFocus:
      'Koordinasi pengiriman Malang–Surabaya tetap memerlukan konfirmasi jumlah koli, alamat penerima, PIC di lokasi, serta batas tanggal penerimaan sebelum produksi dijadwalkan.',
    faqs: [
      {
        q: 'Apakah MahaRaya berlokasi di Surabaya?',
        a: 'Basis operasional dan workshop MahaRaya berada di Vila Gunung Buring, Malang, Jawa Timur 65111, dan melayani konsultasi pengadaan untuk tujuan Surabaya.'
      },
      {
        q: 'Paket apa yang sesuai untuk karyawan dan mitra perusahaan di Surabaya?',
        a: 'Botanical Glass & Treats (season Rp99.000) cocok untuk apresiasi karyawan, sementara Jasmine Celebration (Rp252.000) dan Serene Eid Duo (Rp450.000) banyak dipertimbangkan untuk mitra dan relasi.'
      },
      {
        q: 'Bisakah pesanan dikirim ke beberapa alamat kantor di Surabaya?',
        a: 'Pengiriman ke satu titik maupun beberapa alamat dapat dikonsultasikan dengan admin dengan melampirkan daftar alamat, PIC penerima, dan jumlah set per lokasi.'
      },
      {
        q: 'Apakah harga kalkulator sudah termasuk ongkos kirim ke Surabaya?',
        a: 'Belum. Kalkulator hanya menghitung estimasi harga produk sesuai katalog. Biaya pengiriman dan personalisasi dikonfirmasi terpisah oleh admin.'
      }
    ]
  },
  {
    slug: 'parcel-lebaran-bandung',
    name: 'Bandung',
    label: 'Bandung',
    regionLabel: 'Jawa Barat',
    title: 'Parcel Lebaran Bandung yang Modern & Estetik | MahaRaya',
    description:
      'Pilihan parcel Lebaran untuk tujuan Bandung dari MahaRaya Malang. Bingkisan matcha, teh, homeware, dan personalisasi kartu ucapan untuk bisnis maupun personal.',
    h1: 'Parcel Lebaran Bandung untuk Perusahaan dan Keluarga',
    intro:
      'MahaRaya menghadirkan 11 koleksi parcel Lebaran untuk pengadaan dengan tujuan Bandung dari workshop kami di Malang. Dengan desain kemasan yang rapi serta variasi set teh, matcha, homeware, dan perlengkapan ibadah, Anda dapat menyusun bingkisan yang relevan bagi tim maupun relasi bisnis di Bandung.',
    angleTitle: 'Bingkisan kreatif dan apresiasi bisnis bernuansa modern',
    angleBody:
      'Banyak perusahaan dan studio kreatif di Bandung mencari bingkisan Lebaran yang terasa modern sekaligus fungsional—bukan sekadar paket standar. Koleksi bertema matcha, mug teh, dan wewangian ruang menghadirkan pengalaman pemberian yang berkesan.',
    featuredSlugs: ['botanical-matcha-ritual', 'jasmine-mug-cookies', 'signature-home-treats', 'botanical-glass-treats'],
    guideCorporate:
      'Untuk perusahaan di Bandung, diskusikan opsi personalisasi kartu ucapan atau elemen kemasan sejak awal agar penyesuaian desain tidak menghambat jadwal produksi.',
    guidePersonal:
      'Jika mengirim hadiah personal ke keluarga atau rekan di Bandung, pertimbangkan karakter penerima—apakah lebih menyukai sajian matcha/teh atau perlengkapan rumah dan ibadah.',
    deliveryFocus:
      'Untuk pengiriman dari Malang ke Bandung, set yang mengandung kaca, keramik, atau botol memerlukan konfirmasi pengemasan pengaman dan metode ekspedisi bersama admin.',
    faqs: [
      {
        q: 'Apakah tersedia outlet MahaRaya di Bandung?',
        a: 'MahaRaya beroperasi dari workshop di Malang, Jawa Timur, tanpa cabang di Bandung. Seluruh konsultasi dan pemesanan tujuan Bandung ditangani tim admin Malang.'
      },
      {
        q: 'Koleksi apa yang cocok untuk penerima muda atau perusahaan kreatif di Bandung?',
        a: 'Botanical Matcha Ritual (Rp689.000), Jasmine Mug & Cookies (season Rp119.000), dan Signature Home & Treats (Rp345.000) menawarkan konsep teh, matcha, dan homeware yang modern.'
      },
      {
        q: 'Apakah bisa memesan dengan kartu ucapan khusus perusahaan?',
        a: 'Opsi kartu ucapan dan personalisasi lainnya dapat dikonsultasikan sesuai set yang dipilih, jumlah pesanan, dan jadwal produksi.'
      },
      {
        q: 'Bagaimana memastikan keamanan barang pecah belah saat dikirim ke Bandung?',
        a: 'Admin akan mengonfirmasi kelayakan pengiriman setiap SKU, opsi pengemasan tambahan, serta estimasi biaya sebelum pesanan dikonfirmasi.'
      }
    ]
  },
  {
    slug: 'parcel-lebaran-yogyakarta',
    name: 'Yogyakarta',
    label: 'Yogyakarta',
    regionLabel: 'DI Yogyakarta',
    title: 'Parcel Lebaran Yogyakarta untuk Institusi & Ibadah | MahaRaya',
    description:
      'Pengadaan parcel Lebaran tujuan Yogyakarta dari MahaRaya Malang. Pilihan bingkisan ibadah, totebag acara, dan paket institusi dengan simulasi anggaran.',
    h1: 'Parcel Lebaran Yogyakarta untuk Institusi dan Keluarga',
    intro:
      'MahaRaya melayani konsultasi pengadaan parcel Lebaran tujuan Yogyakarta dari basis produksi di Malang. Koleksi kami mencakup souvenir fungsional hingga bingkisan perlengkapan ibadah yang sesuai untuk kebutuhan institusi, kampus, komunitas, maupun keluarga di Yogyakarta.',
    angleTitle: 'Pengadaan institusi, kampus, dan bingkisan ibadah',
    angleBody:
      'Permintaan di Yogyakarta sering kali berfokus pada kepatutan anggaran institusi, kegunaan jangka panjang bagi penerima, serta nilai silaturahmi melalui perlengkapan ibadah seperti sajadah couple maupun set sarung dan mukena.',
    featuredSlugs: ['eid-everyday-totebag', 'sacred-harmony', 'the-reverence-set', 'serene-eid-duo'],
    guideCorporate:
      'Untuk instansi pendidikan, lembaga, atau panitia acara di Yogyakarta, siapkan estimasi jumlah peserta, batas anggaran per set, serta syarat dokumen administrasi agar tim kami dapat menyusun penawaran resmi yang sesuai.',
    guidePersonal:
      'Keluarga di Yogyakarta yang mencari hadiah silaturahmi bermakna dapat memilih seri Ibadah dengan kemasan hardbox maupun box packaging yang sudah dilengkapi gift card.',
    deliveryFocus:
      'Produk tekstil seperti Eid Everyday Totebag, Sacred Harmony, The Reverence Set, dan Serene Eid Duo relatif mudah dikoordinasikan untuk pengiriman menuju Yogyakarta setelah konfirmasi tarif.',
    faqs: [
      {
        q: 'Apakah MahaRaya menerima pengadaan untuk institusi atau kampus di Yogyakarta?',
        a: 'Ya, MahaRaya melayani konsultasi pengadaan untuk instansi, lembaga, dan perusahaan dengan pengiriman tujuan Yogyakarta dari workshop kami di Malang.'
      },
      {
        q: 'Paket apa yang paling efisien untuk anggaran acara atau panitia?',
        a: 'Eid Everyday Totebag seharga Rp79.000 per set adalah pilihan katalog paling ekonomis dan fungsional untuk jumlah penerima besar.'
      },
      {
        q: 'Apa perbedaan Sacred Harmony dan The Reverence Set?',
        a: 'Sacred Harmony (Rp400.000) berisi 2 sajadah turkey bordir 47 × 100 cm dengan hardbox double door, sedangkan The Reverence Set (Rp250.000) menggunakan bahan silky/satin 3 mm dan pouch printing dalam hardbox top bottom.'
      },
      {
        q: 'Apakah rincian dokumen pengadaan tersedia untuk instansi?',
        a: 'MahaRaya memiliki legalitas perusahaan lengkap; rincian dokumen administrasi yang dibutuhkan instansi dikonfirmasi langsung melalui admin saat proses pengadaan.'
      }
    ]
  },
  {
    slug: 'parcel-lebaran-semarang',
    name: 'Semarang',
    label: 'Semarang',
    regionLabel: 'Jawa Tengah',
    title: 'Parcel Lebaran Semarang untuk Perusahaan & Mitra | MahaRaya',
    description:
      'Konsultasikan parcel Lebaran tujuan Semarang dari MahaRaya Malang. Pilihan paket sajian, keramik, dan homeware untuk pelanggan dan mitra bisnis.',
    h1: 'Parcel Lebaran Semarang untuk Perusahaan dan Keluarga',
    intro:
      'MahaRaya menyediakan layanan konsultasi pengadaan parcel Lebaran untuk tujuan pengiriman Semarang dari workshop kami di Malang. Anda dapat memilih paket berdasarkan profil penerima—mulai dari pelanggan, mitra bisnis, hingga keluarga—dengan transparansi harga katalog.',
    angleTitle: 'Pengadaan perusahaan dan apresiasi pelanggan yang terukur',
    angleBody:
      'Perusahaan dan distributor di Semarang umumnya membutuhkan variasi paket yang jelas antara bingkisan pelanggan reguler dan mitra bisnis utama. Dengan 11 set katalog, penentuan paket per segmen penerima menjadi lebih mudah dan konsisten.',
    featuredSlugs: ['jasmine-celebration', 'samica-ceramic-duo', 'signature-home-treats', 'botanical-glass-treats'],
    guideCorporate:
      'Kelompokkan daftar penerima di Semarang menurut tingkat relasi atau anggaran per set, lalu gunakan kalkulator untuk melihat simulasi total sebelum meminta penawaran tertulis.',
    guidePersonal:
      'Untuk keluarga dan kerabat di Semarang, paket sajian seperti Jasmine Celebration atau set keramik Samica Ceramic Duo menawarkan presentasi rapi tanpa perlu mengemas ulang.',
    deliveryFocus:
      'Koordinasi pengiriman Malang–Semarang mencakup penentuan jumlah koli, pengecekan keamanan set berisi sirup atau keramik, serta konfirmasi alamat dan PIC penerima.',
    faqs: [
      {
        q: 'Apakah MahaRaya mengirim parcel Lebaran ke Semarang?',
        a: 'Pengadaan untuk tujuan pengiriman Semarang dikonsultasikan dari basis kami di Malang. Kelayakan pengiriman tiap set dan estimasi ongkos kirim dikonfirmasi admin.'
      },
      {
        q: 'Paket apa yang relevan untuk pelanggan dan mitra di Semarang?',
        a: 'Samica Ceramic Duo (season Rp149.000), Jasmine Celebration (Rp252.000), dan Signature Home & Treats (Rp345.000) menawarkan kombinasi sajian dan homeware yang sesuai.'
      },
      {
        q: 'Bisakah saya menggabungkan beberapa jenis paket dalam satu pesanan perusahaan?',
        a: 'Bisa. Anda dapat menentukan kombinasi beberapa set katalog sesuai segmen penerima dan mengajukannya dalam satu brief penawaran resmi.'
      },
      {
        q: 'Berapa lama waktu persiapan pesanan sebelum dikirim ke Semarang?',
        a: 'Estimasi produksi normal adalah 7–14 hari dan opsi cepat 3–7 hari bila kapasitas serta stok memungkinkan, belum termasuk durasi perjalanan pengiriman.'
      }
    ]
  },
  {
    slug: 'parcel-lebaran-malang',
    name: 'Malang',
    label: 'Malang',
    regionLabel: 'Jawa Timur',
    title: 'Parcel Lebaran Malang – Konsultasi & Workshop | MahaRaya',
    description:
      'MahaRaya berbasis di Malang dengan workshop di Vila Gunung Buring. Konsultasikan 11 koleksi parcel Lebaran untuk perusahaan, instansi, dan keluarga.',
    h1: 'Parcel Lebaran Malang dari Workshop MahaRaya',
    intro:
      'MahaRaya berbasis di Malang dengan workshop di Vila Gunung Buring. Untuk kebutuhan parcel Lebaran perusahaan atau pribadi di Malang Raya dan sekitarnya, konsultasikan set, anggaran, jumlah, dan jadwal melalui admin. Informasi kunjungan, pengambilan barang, serta alamat lengkap dikonfirmasi sebelum datang.',
    angleTitle: 'Konsultasi lokal Malang dan koordinasi workshop langsung',
    angleBody:
      'Sebagai kota basis operasional MahaRaya, pemesan di Malang memiliki keleluasaan lebih untuk berkonsultasi mengenai seluruh 11 koleksi—mulai dari Essential, Signature, hingga Ibadah—termasuk menjadwalkan peninjauan sampel atau pengambilan pesanan sesuai janji temu.',
    featuredSlugs: ['botanical-glass-treats', 'jasmine-mug-cookies', 'samica-ceramic-duo', 'sacred-harmony', 'serene-eid-duo', 'royal-tea-collection'],
    guideCorporate:
      'Perusahaan dan instansi di Malang dapat menjadwalkan konsultasi langsung pada jam layanan 08.00–17.00 WIB (hari operasional dikonfirmasi admin) untuk membahas spesifikasi, personalisasi, dan jadwal pengambilan atau pengantaran lokal.',
    guidePersonal:
      'Pembeli personal di Malang dapat memilih langsung dari 11 koleksi katalog mulai Rp79.000 hingga Rp689.000 dan mengonfirmasi ketersediaan stok serta opsi pengambilan di workshop.',
    deliveryFocus:
      'Pengambilan barang di workshop Vila Gunung Buring atau pengantaran area Malang dilakukan berdasarkan janji temu dan kesepakatan jadwal bersama admin.',
    faqs: [
      {
        q: 'Di mana lokasi workshop MahaRaya di Malang?',
        a: 'Workshop MahaRaya berlokasi di Vila Gunung Buring, Malang (wilayah kode pos yang diberikan 65111). Untuk kunjungan atau pengambilan barang, hubungi admin terlebih dahulu guna konfirmasi alamat detail dan jadwal.'
      },
      {
        q: 'Jam berapa layanan konsultasi MahaRaya Malang buka?',
        a: 'Jam layanan MahaRaya adalah 08.00–17.00 WIB, dengan hari operasional dikonfirmasi melalui admin WhatsApp +62 821-3108-7971.'
      },
      {
        q: 'Apakah semua 11 koleksi katalog bisa dipesan di Malang?',
        a: 'Seluruh 11 koleksi Essential, Signature, dan Ibadah tersedia untuk dikonsultasikan di Malang, menyesuaikan ketersediaan stok dan jadwal produksi.'
      },
      {
        q: 'Apakah bisa meninjau sampel produk sebelum pemesanan perusahaan?',
        a: 'Peninjauan produk atau kunjungan ke workshop di Vila Gunung Buring dapat dikoordinasikan dengan membuat janji terlebih dahulu bersama admin.'
      }
    ]
  },
  {
    slug: 'parcel-lebaran-denpasar',
    name: 'Denpasar (Bali)',
    label: 'Denpasar (Bali)',
    regionLabel: 'Bali',
    title: 'Parcel Lebaran Denpasar Bali untuk Relasi Bisnis | MahaRaya',
    description:
      'Konsultasikan parcel Lebaran tujuan Denpasar dan Bali dari MahaRaya Malang. Pilihan bingkisan universal, teh, totebag, hingga set keramik premium.',
    h1: 'Parcel Lebaran Denpasar (Bali) untuk Perusahaan dan Keluarga',
    intro:
      'MahaRaya melayani konsultasi pengadaan parcel Lebaran tujuan Denpasar dan area Bali dari workshop kami di Malang. Dengan pilihan set yang fleksibel—mulai dari totebag fungsional hingga set teh dan keramik—perusahaan dapat memberikan bingkisan yang berkesan bagi kolega maupun mitra lintas latar belakang.',
    angleTitle: 'Bingkisan untuk relasi kerja dan penerima beragam',
    angleBody:
      'Di lingkungan kerja Bali yang multikultural, memilih bingkisan yang bersifat universal seperti set teh, cookies, totebag, atau tea set keramik membantu perusahaan menjaga kehangatan silaturahmi Idulfitri dengan tetap relevan bagi semua penerima.',
    featuredSlugs: ['eid-everyday-totebag', 'botanical-glass-treats', 'royal-tea-collection', 'signature-home-treats'],
    guideCorporate:
      'Tentukan daftar penerima di Denpasar atau area Bali lainnya beserta pilihan set yang sesuai. Konfirmasikan kebutuhan packing pelindung dan jadwal pengiriman antarpulau lebih awal.',
    guidePersonal:
      'Untuk keluarga atau kerabat di Denpasar, Anda dapat memilih paket sajian maupun bingkisan ibadah sesuai kebutuhan penerima.',
    deliveryFocus:
      'Pengiriman dari Malang menuju Denpasar/Bali memerlukan perhatian khusus pada pengemasan set pecah belah serta estimasi waktu ekspedisi yang dikonfirmasi admin.',
    faqs: [
      {
        q: 'Apakah MahaRaya memiliki toko di Denpasar atau Bali?',
        a: 'Tidak. MahaRaya berbasis di Malang, Jawa Timur, dan melayani konsultasi pengiriman parcel Lebaran menuju Denpasar dan Bali.'
      },
      {
        q: 'Paket apa yang bersifat universal untuk relasi bisnis di Bali?',
        a: 'Eid Everyday Totebag (Rp79.000), Botanical Glass & Treats (season Rp99.000), dan Royal Tea Collection (Rp585.000) cocok untuk berbagai latar belakang penerima.'
      },
      {
        q: 'Apakah semua produk bisa dikirim ke Denpasar?',
        a: 'Kelayakan pengiriman tiap SKU—terutama yang mengandung kaca, keramik, atau cairan diffuser—dikonfirmasi oleh admin sebelum pemesanan disetujui.'
      },
      {
        q: 'Kapan sebaiknya memesan untuk pengiriman ke Denpasar?',
        a: 'Mengingat estimasi produksi normal 7–14 hari belum termasuk waktu perjalanan pengiriman ke Bali, konsultasikan jadwal lebih awal agar tiba tepat waktu.'
      }
    ]
  },
  {
    slug: 'parcel-lebaran-makassar',
    name: 'Makassar',
    label: 'Makassar',
    regionLabel: 'Sulawesi Selatan',
    title: 'Parcel Lebaran Makassar untuk Pengadaan Kantor | MahaRaya',
    description:
      'Konsultasikan pengadaan parcel Lebaran tujuan Makassar dari MahaRaya Malang. Pilihan paket aman untuk pengiriman jarak jauh dan multi-alamat.',
    h1: 'Parcel Lebaran Makassar untuk Perusahaan dan Keluarga',
    intro:
      'MahaRaya melayani konsultasi pengadaan parcel Lebaran untuk tujuan Makassar dari workshop kami di Malang. Bagi perusahaan maupun keluarga yang membutuhkan pengiriman antar pulau, pemilihan isi paket dan koordinasi daftar alamat menjadi langkah penting sebelum pemesanan.',
    angleTitle: 'Pengadaan kantor dengan tujuan pengiriman multi-alamat',
    angleBody:
      'Pengiriman dari Jawa Timur menuju Makassar menuntut pemilihan paket yang tahan perjalanan serta koordinasi pengemasan yang teliti. Paket berbahan tekstil atau kemasan rapi membantu meminimalkan risiko selama transit.',
    featuredSlugs: ['jasmine-mug-cookies', 'the-reverence-set', 'serene-eid-duo', 'eid-everyday-totebag'],
    guideCorporate:
      'Siapkan daftar alamat tujuan di Makassar beserta jumlah set dan PIC masing-masing lokasi. Konsultasikan opsi SKU yang paling aman untuk pengiriman jarak jauh.',
    guidePersonal:
      'Untuk kiriman keluarga di Makassar, seri Ibadah seperti The Reverence Set dan Serene Eid Duo menjadi pilihan yang praktis dan tahan dalam perjalanan.',
    deliveryFocus:
      'Semua pengiriman menuju Makassar memerlukan konfirmasi daftar alamat, kelayakan kemasan SKU, opsi packing tambahan, serta ongkos kirim dari admin.',
    faqs: [
      {
        q: 'Apakah MahaRaya berlokasi di Makassar?',
        a: 'MahaRaya berbasis di Malang, Jawa Timur, dan tidak memiliki cabang di Makassar. Pengiriman ke Makassar dikoordinasikan dari workshop Malang.'
      },
      {
        q: 'Paket apa yang lebih aman dipertimbangkan untuk pengiriman ke Makassar?',
        a: 'Paket non-pecah belah seperti The Reverence Set (Rp250.000), Serene Eid Duo (Rp450.000), dan Eid Everyday Totebag (Rp79.000) relatif lebih ringkas untuk pengiriman jarak jauh.'
      },
      {
        q: 'Bagaimana jika ingin mengirim set keramik atau mug ke Makassar?',
        a: 'Kelayakan pengiriman dan kebutuhan pengemasan pelindung ekstra untuk set keramik/gelas harus dikonfirmasi kepada admin sebelum pemesanan.'
      },
      {
        q: 'Apakah tersedia estimasi hari tiba di Makassar?',
        a: 'Estimasi 7–14 hari (normal) atau 3–7 hari (rush) adalah waktu produksi di workshop Malang, bukan waktu tiba di Makassar. Jadwal pengiriman dikonfirmasi terpisah.'
      }
    ]
  },
  {
    slug: 'parcel-lebaran-balikpapan',
    name: 'Balikpapan',
    label: 'Balikpapan',
    regionLabel: 'Kalimantan Timur',
    title: 'Parcel Lebaran Balikpapan untuk Perusahaan & Relasi | MahaRaya',
    description:
      'Konsultasikan pengadaan parcel Lebaran tujuan Balikpapan dari MahaRaya Malang. Simulasi harga katalog untuk karyawan, mitra, dan direksi.',
    h1: 'Parcel Lebaran Balikpapan untuk Perusahaan dan Keluarga',
    intro:
      'MahaRaya melayani konsultasi pengadaan parcel Lebaran tujuan Balikpapan dari workshop kami di Malang. Perusahaan yang merencanakan bingkisan untuk karyawan maupun relasi bisnis dapat memilih paket katalog, menghitung simulasi anggaran, serta mengonfirmasi prosedur pengiriman antarpulau.',
    angleTitle: 'Pengadaan untuk karyawan dan relasi perusahaan yang terencana',
    angleBody:
      'Pengadaan perusahaan di Balikpapan umumnya membutuhkan perencanaan jadwal lebih awal agar proses produksi di Malang dan pengiriman ke Kalimantan Timur berjalan selaras tanpa terburu-buru.',
    featuredSlugs: ['botanical-glass-treats', 'sacred-harmony', 'royal-tea-collection', 'the-reverence-set'],
    guideCorporate:
      'Ajukan brief pengadaan lebih awal dengan menyertakan jumlah penerima di Balikpapan, rincian paket per segmen (staf, mitra, direksi), serta tenggat kedatangan yang diharapkan.',
    guidePersonal:
      'Untuk keluarga atau kerabat di Balikpapan, pilih set yang sesuai dan diskusikan opsi ekspedisi yang tersedia bersama admin.',
    deliveryFocus:
      'Pengiriman ke Balikpapan dikonfirmasi berdasarkan berat/volume paket, jenis isi (pecah belah atau tekstil), serta tujuan alamat penerima.',
    faqs: [
      {
        q: 'Apakah MahaRaya membuka cabang di Balikpapan?',
        a: 'Tidak ada cabang di Balikpapan. Seluruh produksi dikerjakan di workshop MahaRaya di Malang, Jawa Timur, dengan pengiriman terkoordinasi.'
      },
      {
        q: 'Paket apa yang dapat dipilih untuk perusahaan di Balikpapan?',
        a: 'Perusahaan dapat memilih Botanical Glass & Treats untuk karyawan, Sacred Harmony (Rp400.000) untuk mitra, atau Royal Tea Collection (Rp585.000) untuk jajaran manajemen—dengan konfirmasi pengemasan pengiriman.'
      },
      {
        q: 'Apakah ada opsi produksi cepat jika jadwal mepet?',
        a: 'Tersedia opsi produksi rush 3–7 hari yang bergantung pada produk, stok, kapasitas, jumlah, dan personalisasi, serta dapat dikenakan biaya tambahan sesuai konfirmasi admin.'
      },
      {
        q: 'Bagaimana cara meminta penawaran resmi untuk pengadaan Balikpapan?',
        a: 'Gunakan kalkulator estimasi atau form penawaran resmi di halaman ini untuk mengirim detail kebutuhan langsung ke WhatsApp admin MahaRaya.'
      }
    ]
  },
  {
    slug: 'parcel-lebaran-samarinda',
    name: 'Samarinda',
    label: 'Samarinda',
    regionLabel: 'Kalimantan Timur',
    title: 'Parcel Lebaran Samarinda untuk Perusahaan & Keluarga | MahaRaya',
    description:
      'Konsultasikan parcel Lebaran tujuan Samarinda dari MahaRaya Malang. Pilihan paket ekonomis hingga ibadah dengan simulasi biaya produk.',
    h1: 'Parcel Lebaran Samarinda untuk Perusahaan, Instansi, dan Keluarga',
    intro:
      'MahaRaya menyediakan layanan konsultasi pengadaan parcel Lebaran tujuan Samarinda dari basis produksi di Malang. Mulai dari souvenir totebag fungsional hingga paket sajian dan bingkisan sajadah, seluruh pilihan dilengkapi transparansi harga katalog.',
    angleTitle: 'Bingkisan perusahaan, instansi, dan keluarga dengan anggaran terukur',
    angleBody:
      'Untuk pengadaan di Samarinda, kejelasan anggaran per penerima dan pemilihan kemasan yang aman selama pengiriman menjadi faktor utama. Menggabungkan produk tekstil atau kemasan tabung membantu menjaga keutuhan bingkisan.',
    featuredSlugs: ['eid-everyday-totebag', 'jasmine-celebration', 'the-reverence-set', 'serene-eid-duo'],
    guideCorporate:
      'Tentukan anggaran per penerima di Samarinda, pilih set dari katalog, lalu sampaikan jumlah serta lokasi pengiriman agar admin dapat menyusun penawaran resmi lengkap dengan konfirmasi pengemasan.',
    guidePersonal:
      'Keluarga di Samarinda dapat memilih paket ibadah atau sajian yang praktis untuk dikirim sebagai ungkapan silaturahmi.',
    deliveryFocus:
      'Koordinasi pengiriman menuju Samarinda mencakup konfirmasi kelayakan tiap SKU, kebutuhan packing pelindung, serta estimasi ongkos kirim berdasarkan jumlah dan lokasi.',
    faqs: [
      {
        q: 'Dari mana parcel Lebaran untuk tujuan Samarinda dikirim?',
        a: 'Seluruh pesanan diproduksi dan dikoordinasikan dari workshop MahaRaya di Malang, Jawa Timur.'
      },
      {
        q: 'Apa pilihan paket yang terjangkau untuk pengadaan di Samarinda?',
        a: 'Eid Everyday Totebag tersedia di harga Rp79.000 per set, dan The Reverence Set untuk kategori Ibadah tersedia di harga Rp250.000 per set.'
      },
      {
        q: 'Apakah harga di website sudah termasuk ongkos kirim ke Samarinda?',
        a: 'Belum. Harga yang tercantum adalah harga produk katalog. Biaya pengiriman ke Samarinda dihitung dan dikonfirmasi terpisah oleh admin.'
      },
      {
        q: 'Berapa lama waktu produksi sebelum pengiriman ke Samarinda?',
        a: 'Estimasi produksi normal 7–14 hari dan rush 3–7 hari sesuai kesepakatan spesifikasi serta stok, terpisah dari waktu transit ekspedisi.'
      }
    ]
  },
  {
    slug: 'parcel-lebaran-palembang',
    name: 'Palembang',
    label: 'Palembang',
    regionLabel: 'Sumatera Selatan',
    title: 'Parcel Lebaran Palembang untuk Klien & Keluarga | MahaRaya',
    description:
      'Konsultasikan parcel Lebaran tujuan Palembang dari MahaRaya Malang. Pilihan paket sajian, homeware, dan bingkisan ibadah beserta kalkulator harga.',
    h1: 'Parcel Lebaran Palembang untuk Perusahaan dan Keluarga',
    intro:
      'MahaRaya melayani konsultasi pengadaan parcel Lebaran dengan tujuan pengiriman Palembang dari workshop kami di Malang. Pilih paket untuk silaturahmi keluarga maupun apresiasi klien bisnis, hitung simulasi jumlah set, dan koordinasikan jadwal pengadaan bersama tim admin.',
    angleTitle: 'Parcel silaturahmi dan apresiasi klien yang rapi',
    angleBody:
      'Untuk kebutuhan di Palembang, paket berisi sajian khas Lebaran, perlengkapan rumah, maupun set ibadah menjadi pilihan yang hangat untuk mempererat hubungan bisnis dan kekeluargaan.',
    featuredSlugs: ['jasmine-celebration', 'signature-home-treats', 'serene-eid-duo', 'the-reverence-set'],
    guideCorporate:
      'Siapkan daftar penerima di Palembang, pilih set yang diinginkan, dan konfirmasikan batas waktu kedatangan serta opsi pengemasan pengiriman jarak jauh.',
    guidePersonal:
      'Pembeli personal dapat memilih Serene Eid Duo atau Jasmine Celebration sebagai hadiah silaturahmi yang berkesan untuk keluarga di Palembang.',
    deliveryFocus:
      'Pengiriman ke Palembang memerlukan konfirmasi isi set (terutama jika terdapat botol sirup atau cairan diffuser), metode packing pelindung, jumlah per alamat, dan tarif pengiriman.',
    faqs: [
      {
        q: 'Apakah MahaRaya memiliki gerai di Palembang?',
        a: 'Tidak. MahaRaya berbasis di Malang, Jawa Timur, dan melayani konsultasi pengadaan serta pengiriman terkoordinasi menuju Palembang.'
      },
      {
        q: 'Paket apa yang cocok untuk klien dan silaturahmi di Palembang?',
        a: 'Jasmine Celebration (Rp252.000), Signature Home & Treats (Rp345.000), dan Serene Eid Duo (Rp450.000) adalah pilihan populer dari katalog 2027.'
      },
      {
        q: 'Apakah isi paket bisa disesuaikan untuk pengiriman jarak jauh ke Palembang?',
        a: 'Kelayakan pengiriman setiap SKU dan kebutuhan pengemasan tambahan dikonfirmasi oleh admin sebelum pesanan difinalkan.'
      },
      {
        q: 'Bagaimana cara memulai pemesanan untuk tujuan Palembang?',
        a: 'Anda dapat menghitung estimasi pada kalkulator di halaman ini lalu klik tombol WhatsApp untuk mengirimkan detail kebutuhan ke admin MahaRaya.'
      }
    ]
  }
];
