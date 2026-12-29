import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve('dist');
const walk = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]
  );

const html = walk(root).filter((p) => p.endsWith('.html'));
let errors = [];
const host = 'https://maharaya.web.id';

const expectedCities = [
  'parcel-lebaran-jakarta',
  'parcel-lebaran-surabaya',
  'parcel-lebaran-bandung',
  'parcel-lebaran-yogyakarta',
  'parcel-lebaran-semarang',
  'parcel-lebaran-malang',
  'parcel-lebaran-denpasar',
  'parcel-lebaran-makassar',
  'parcel-lebaran-balikpapan',
  'parcel-lebaran-samarinda',
  'parcel-lebaran-palembang'
];

for (const file of html) {
  const s = fs.readFileSync(file, 'utf8');
  const rel = path.relative(root, file).replace(/\\/g, '/');
  if ((s.match(/<h1[\s>]/g) || []).length !== 1) errors.push(rel + ' H1');
  if (!s.includes('rel="canonical"')) errors.push(rel + ' canonical');
  if (!s.includes('name="description"')) errors.push(rel + ' description');
  if (rel !== 'index.html' && !s.includes('aria-label="Breadcrumb"')) {
    errors.push(rel + ' missing Breadcrumb');
  }
  for (const m of s.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
    try {
      JSON.parse(m[1]);
    } catch {
      errors.push(rel + ' invalid JSON-LD');
    }
  }
  if (!s.includes('application/ld+json')) errors.push(rel + ' missing schema');
  for (const m of s.matchAll(/(?:href|src)="(\/[^"#?]*)(?:[?#][^"]*)?"/g)) {
    const p = path.join(root, m[1]);
    if (!fs.existsSync(p)) errors.push(rel + ' broken link ' + m[1]);
  }
}

const prod = fs
  .readdirSync(path.join(root, 'koleksi'), { withFileTypes: true })
  .filter((d) => d.isDirectory()).length;
if (prod !== 11) errors.push('Expected 11 product pages, got ' + prod);

if (!fs.existsSync(path.join(root, 'kontak', 'index.html'))) {
  errors.push('Missing /kontak/index.html');
}
if (!fs.existsSync(path.join(root, 'syarat-dan-ketentuan', 'index.html'))) {
  errors.push('Missing /syarat-dan-ketentuan/index.html');
}

for (const citySlug of expectedCities) {
  if (!fs.existsSync(path.join(root, citySlug, 'index.html'))) {
    errors.push('Missing city page: /' + citySlug + '/index.html');
  }
}

if (!fs.existsSync(path.join(root, 'sitemap-index.xml'))) errors.push('Missing sitemap');
if (!fs.readFileSync(path.join(root, 'robots.txt'), 'utf8').includes(host + '/sitemap-index.xml')) {
  errors.push('Wrong robots sitemap');
}
if (!fs.existsSync(path.join(root, 'katalog-lebaran-2027.pdf'))) errors.push('Missing PDF');

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}

console.log(
  `PASS: ${html.length} HTML pages; 11 product detail pages; 11 city pages; /kontak/; breadcrumbs, canonical, descriptions, H1, JSON-LD, static links, sitemap and catalog checked.`
);
