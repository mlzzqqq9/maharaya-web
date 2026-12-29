export type PortfolioItem = {
  id: string;
  image: string;
  alt: string;
  projectTitle?: string;
  eventType: string;
  productSlug: string;
  contentsSummary: string;
  personalization?: string;
  city?: string;
  quantity?: string;
  date?: string;
  outcome?: string;
};

// Kosong hingga dokumentasi proyek nyata yang disetujui pemilik tersedia.
// Saat kosong, halaman produk hanya menampilkan foto katalog dan rincian isi set.
export const portfolioItems: PortfolioItem[] = [];

export function getPortfolioForProduct(slug: string): PortfolioItem[] {
  return portfolioItems.filter((item) => item.productSlug === slug);
}
