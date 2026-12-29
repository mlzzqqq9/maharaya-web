# PRD — MahaRaya
**Version 1.0 • Lebaran Collection 2027 • maharaya.web.id**

## 1. Product vision
Build a premium, minimalist, fast and trustworthy Indonesian parcel Lebaran website. Focus exclusively on this niche, with brand-led imagery and a concise purchase journey. Lead conversion, not online checkout, is the initial scope. Local business base: Malang, Jawa Timur 65111; intended reach Indonesia.

## 2. Goals and KPIs
- Rank for relevant searches (parcel lebaran, parcel lebaran premium, corporate, Malang) through intent-focused content, not keyword stuffing. Rankings are not guaranteed.
- Generate qualified WhatsApp requests; capture set name, quantity, budget, deadline and delivery city.
- Track organic sessions, search impressions, collection/detail clicks, catalogue downloads and WhatsApp clicks after analytics and consent setup. No fake KPI baseline.
- Performance target: Core Web Vitals on mobile (LCP ≤2.5s, INP ≤200ms, CLS ≤0.1 at p75 measured after deployment). Validate with real device data.

## 3. Audiences
- Corporate: procurement, HR, GA, event committees, BUMN/BUMD, institutions, clients and executive relations.
- Personal: families, friends, colleagues seeking thoughtful Eid gifting.
- Malang local buyers and national inquiries. Delivery availability must be confirmed; no unverified street, opening hours, claims, testimonials or delivery SLA.

## 4. Scope / information architecture
| Page | Route | Objective |
|---|---|---|
| Homepage | / | Primary search intent: parcel lebaran; curated products, services, FAQ |
| Collection | /koleksi/ | Browse and filter 11 real catalogue products |
| Product details | /koleksi/[slug]/ | Name, contents, prices, packaging, WhatsApp quote |
| Services | /layanan/ | Corporate requests, personalisation and procurement |
| Blog | /blog/ | Informational support and purchase guidance |
| Article | /blog/[slug]/ | Answer distinct questions; link to catalogue or products |
| About | /tentang-kami/ | Brand story and verified local business context |
| Catalogue | /katalog/ | Download original PDF; HTML price list |
| 404 | /404.html | Route recovery |

## 5. Catalogue requirements
11 unique sets from Katalog Lebaran 2027.pdf.pdf, original labels and prices retained. Catalogue #09 has extra photos at p.14; #10 is not listed, #11 and #12 follow. p.17 continues #12. Never invent #10.
Products #01–03 retain early-bird and season pricing; no validity date supplied. Structured Offer reflects season/standard price only. The original source PDF is downloadable. Prices, names, item list and packaging are centralized in src/data/products.ts. Web photos are AI-regenerated visual references and should be checked against physical samples. Custom-client logos visible on original reference-derived images are examples, not proof of endorsement.

## 6. Functional requirements
- Responsive navigation and accessible mobile menu.
- Collection filters by category, budget and name; filters work in browser and cards are indexed without JS.
- Unique detail pages, links to related collections, WhatsApp product message, catalogue link.
- Single WhatsApp endpoint 6282131087971; URL encode text.
- PDF download and view links, searchable HTML price list.
- FAQ must include exact query variants: parcel Lebaran sembako, harga 50rb, 100rb, kekinian, sederhana, unik, mewah, mini. Answers use actual data and state limitations.
- No cart, online payments, admin backend, order tracking or analytics integration unless specifically requested in future.

## 7. Non-functional requirements
Static output with Astro and Tailwind CSS; self-hosted fonts, optimized WebP, lazy-loaded below-fold images, 1:1 product images; semantic HTML, accessible focus, responsive grid, no excessive animation, no forced JS for content. Use native FAQ disclosure. No unsolicited external requests.

## 8. SEO, AEO and GEO requirements
Single topic focus, distinct page intent, semantic headings, Indonesian language, meta title/description, canonical on final domain, Open Graph/Twitter, sitemap and robots. LocalBusiness with confirmed name, phone, location and postal code; no fabricated coordinates, street, ratings, hours, or availability. JSON-LD WebSite, WebPage, BreadcrumbList, Product, Offer, ItemList, Service, BlogPosting and visible FAQPage. FAQs are for user answers and machine-readable content; snippets/rankings are not guaranteed. AEO: concise direct answers supported by detail pages. GEO: consistent entities and factual product/pricing data in HTML, direct sources and local context; not a guaranteed AI citation system. Optional llms.txt is informational. No search volume validation supplied: review against keyword research before scaling.

## 9. Acceptance
- Six main routes, 11 detail pages, three initial articles, 404.
- Every catalog set photo is WebP 768x768, regenerated from supplied references; brand logo extracted from PDF.
- Product links, filters, WhatsApp and PDF work.
- Production build and route/metadata/structured-data checks pass.
- Do not deploy until domain/DNS/hosting permissions and product photo approval are ready.
