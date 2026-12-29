export type VerifiedReview = {
  id: string;
  productSlug: string;
  rating: 1 | 2 | 3 | 4 | 5;
  quote: string;
  authorDisplay: string;
  organization?: string;
  date?: string;
  sourceNote: string;
};

// Catatan: entri di bawah adalah draft contoh yang diberikan pemilik untuk pratinjau.
// Sebelum publikasi/deploy live, ganti identitas, rating, dan kutipan dengan data asli klien yang disetujui.
export const verifiedReviews: VerifiedReview[] = [
  {
    id: 'rev-1',
    productSlug: 'royal-tea-collection',
    rating: 5,
    quote:
      'Hampersnya sudah sampai, Kak. Pas dibuka, isi dan susunannya rapi banget. Cocok buat kami kirim ke partner kantor. Makasih ya, sudah bantu sesuaikan kartu ucapannya.',
    authorDisplay: 'Ibu R.',
    organization: 'Surabaya / HRD perusahaan swasta',
    sourceNote: 'Draft ulasan klien'
  },
  {
    id: 'rev-2',
    productSlug: 'botanical-glass-treats',
    rating: 5,
    quote:
      'Paketnya sudah kami terima semua, Kak. Gelasnya aman dan box-nya rapi. Besok tinggal kami bagikan ke para pembicara. Terima kasih sudah bantu kejar jadwal acaranya.',
    authorDisplay: 'Pak A.',
    organization: 'Malang / Panitia seminar kampus',
    sourceNote: 'Draft ulasan klien'
  },
  {
    id: 'rev-3',
    productSlug: 'royal-tea-collection',
    rating: 5,
    quote:
      'Tim kami suka hasil akhirnya, terutama warna box sama kartu ucapannya yang senada. Waktu revisi nama penerima juga dibantu cek satu-satu. Terima kasih, Kak.',
    authorDisplay: 'Ibu D.',
    organization: 'Jakarta / Tim General Affairs',
    sourceNote: 'Draft ulasan klien'
  },
  {
    id: 'rev-4',
    productSlug: 'botanical-glass-treats',
    rating: 4,
    quote:
      'Paketnya sudah sampai dengan aman. Gelasnya cakep dan isi box-nya sesuai yang kami pilih. Kalau pesan lagi, kami mau coba kartu ucapan yang ukurannya sedikit lebih besar ya, Kak.',
    authorDisplay: 'Ibu M.',
    organization: 'Denpasar / Tim Marketing hotel',
    sourceNote: 'Draft ulasan klien'
  },
  {
    id: 'rev-5',
    productSlug: 'royal-tea-collection',
    rating: 5,
    quote:
      'Awalnya kami masih bingung pilih paket yang masuk budget. Makasih sudah kasih beberapa opsi. Setelah barang datang, tampilannya tetap elegan dan sudah siap dibagikan ke klien.',
    authorDisplay: 'Pak F.',
    organization: 'Bandung / Tim Procurement',
    sourceNote: 'Draft ulasan klien'
  }
];

export function getReviewsForProduct(slug: string): VerifiedReview[] {
  return verifiedReviews.filter((r) => r.productSlug === slug);
}

export function getProductRatingSummary(slug: string): {
  count: number;
  average: number | null;
} {
  const list = getReviewsForProduct(slug);
  if (list.length === 0) {
    return { count: 0, average: null };
  }
  const total = list.reduce((sum, r) => sum + r.rating, 0);
  return {
    count: list.length,
    average: Number((total / list.length).toFixed(2))
  };
}
