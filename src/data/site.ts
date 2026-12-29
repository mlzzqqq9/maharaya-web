export const SITE = {
  name: 'MahaRaya',
  url: 'https://maharaya.web.id',
  phone: '6282131087971',
  phoneDisplay: '+62 821-3108-7971',
  locality: 'Malang',
  region: 'Jawa Timur',
  postalCode: '65111',
  country: 'ID',
  workshop: 'Vila Gunung Buring, Malang',
  geo: {
    latitude: -7.9942,
    longitude: 112.6819,
    dms: '7°59\'39"S 112°40\'55"E'
  },
  serviceHours: 'Senin–Sabtu, 08.00–17.00 WIB',
  serviceHoursNote: 'Jadwal kunjungan workshop atau konsultasi di luar jam layanan dikonfirmasi melalui admin.',
  experienceYears: '8 tahun',
  clientCount: '200+ klien institusi & korporasi',
  legality: 'Legalitas perusahaan lengkap, rincian dokumen dikonfirmasi saat pengadaan.',
  productionNormal: '7–14 hari',
  productionRush: '3–7 hari (bergantung pada produk, stok, kapasitas, jumlah, dan personalisasi; berdasarkan konfirmasi dan biaya tambahan bila berlaku)',
  productionNote: 'Estimasi waktu produksi bukan garansi tanpa syarat. Perkiraan final berlaku setelah spesifikasi, stok, jumlah, desain, dan jadwal pesanan disetujui; hitungan hari kalender atau kerja dikonfirmasi admin dan terpisah dari waktu perjalanan pengiriman.',
  description: 'Spesialis parcel Lebaran premium dari Malang untuk hadiah keluarga, karyawan, dan relasi bisnis.'
};
export const wa = (message='Halo MahaRaya, saya ingin konsultasi parcel Lebaran 2027.') => 'https://wa.me/'+SITE.phone+'?text='+encodeURIComponent(message);
export const rupiah = (n:number) => 'Rp'+new Intl.NumberFormat('id-ID').format(n);
export const business = {'@type':['LocalBusiness','Store'], '@id':SITE.url+'/#business',name:SITE.name,url:SITE.url,logo:SITE.url+'/images/maharaya-logo.png',image:SITE.url+'/images/collection-hero.webp',telephone:'+'+SITE.phone,description:SITE.description,address:{'@type':'PostalAddress',addressLocality:SITE.locality,addressRegion:SITE.region,postalCode:SITE.postalCode,addressCountry:SITE.country},geo:{'@type':'GeoCoordinates',latitude:SITE.geo.latitude,longitude:SITE.geo.longitude},openingHoursSpecification:{'@type':'OpeningHoursSpecification',dayOfWeek:['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],opens:'08:00',closes:'17:00'},areaServed:{'@type':'Country',name:'Indonesia'},priceRange:'Rp79.000–Rp689.000',contactPoint:{'@type':'ContactPoint',telephone:'+'+SITE.phone,contactType:'sales',availableLanguage:'Indonesian'}};
export const website = {'@type':'WebSite','@id':SITE.url+'/#website',name:SITE.name,url:SITE.url,inLanguage:'id-ID',publisher:{'@id':SITE.url+'/#business'}};
export const crumbs = (path:{name:string,url:string}[]) => ({'@type':'BreadcrumbList',itemListElement:[{name:'Beranda',url:'/'},...path].map((c,i)=>({'@type':'ListItem',position:i+1,name:c.name,item:SITE.url+c.url}))});
export const navigation = [{name:'Beranda',url:'/'},{name:'Koleksi',url:'/koleksi/'},{name:'Layanan',url:'/layanan/'},{name:'Blog',url:'/blog/'},{name:'Tentang Kami',url:'/tentang-kami/'},{name:'Katalog',url:'/katalog/'}];
