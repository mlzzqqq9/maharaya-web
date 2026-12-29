export const faqs=[
{q:'Apakah MahaRaya menyediakan parcel Lebaran sembako?',a:'Katalog MahaRaya 2027 berfokus pada bingkisan sajian, homeware, dan perlengkapan ibadah. Paket sembako belum tercantum sebagai koleksi siap pesan. Hubungi admin untuk menanyakan kemungkinan pengadaan khusus sesuai isi dan anggaran.'},
{q:'Apakah ada parcel Lebaran harga 50rb?',a:'Belum ada paket Rp50.000 dalam katalog 2027. Harga katalog terendah adalah Eid Everyday Totebag Rp79.000. Untuk anggaran Rp50.000, silakan konsultasikan kebutuhan dan jumlah pesanan; penawaran bergantung pada kelayakan produk.'},
{q:'Apa pilihan parcel Lebaran 100rb?',a:'Botanical Glass & Treats tercantum Rp89.000 early bird dan Rp99.000 season price; Jasmine Mug & Cookies Rp99.000 early bird dan Rp119.000 season price. Konfirmasi masa berlaku early bird kepada admin.'},
{q:'Apa rekomendasi parcel Lebaran kekinian?',a:'Botanical Matcha Ritual dan Jasmine Mug & Cookies menghadirkan pengalaman menikmati teh atau matcha dalam konsep kemasan modern. Pilih berdasarkan kebutuhan penerima dan anggaran.'},
{q:'Apa pilihan parcel Lebaran sederhana?',a:'Eid Everyday Totebag seharga Rp79.000 atau Botanical Glass & Treats dengan harga season Rp99.000 merupakan pilihan ringkas dan fungsional.'},
{q:'Apa saja parcel Lebaran unik di MahaRaya?',a:'Jasmine Celebration menggunakan kemasan tabung berisi sirup, cookies, kurma dan wafer. Botanical Matcha Ritual menggabungkan perlengkapan seduh, matcha, jasmine tea, dan cookies.'},
{q:'Apa rekomendasi parcel Lebaran mewah?',a:'Royal Tea Collection Rp585.000 berisi enam cangkir dan enam saucer. Botanical Matcha Ritual Rp689.000 menjadi pilihan lain. Sacred Harmony dan Serene Eid Duo sesuai untuk bingkisan ibadah premium.'},
{q:'Apakah ada parcel Lebaran mini?',a:'Koleksi Essential seperti Botanical Glass & Treats dan Jasmine Mug & Cookies memiliki isi ringkas dalam softbox. Detail ukuran fisik dan ketersediaan dikonfirmasi kepada admin sebelum pemesanan.'},
{q:'Di mana lokasi MahaRaya?',a:'MahaRaya berbasis di Malang, Jawa Timur, kode pos 65111. Hubungi admin WhatsApp untuk informasi alamat lengkap, pengambilan, dan jangkauan pengiriman.'},
{q:'Apakah parcel Lebaran bisa dipesan untuk perusahaan?',a:'Bisa dikonsultasikan melalui admin. Sampaikan jumlah, anggaran per penerima, kebutuhan logo, tanggal acara, dan lokasi pengiriman agar penawaran sesuai kebutuhan.'}
];
export const faqSchema={'@type':'FAQPage',mainEntity:faqs.map(f=>({'@type':'Question',name:f.q,acceptedAnswer:{'@type':'Answer',text:f.a}}))};
