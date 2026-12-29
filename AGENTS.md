# AGENT — MahaRaya repository conventions

Read PRD.md, DESIGN.md and skill.md before changes. This website is exclusively for parcel Lebaran MahaRaya using Astro + Tailwind.

## Hard requirements
- Canonical host https://maharaya.web.id with trailing slash. Use 6282131087971 for admin WhatsApp.
- Verified local business: Malang, Jawa Timur, postal 65111, Indonesia. Do not infer street, maps coordinates, business hours, review score, legal entity or stock.
- Preserve actual 2027 PDF product names and both early-bird/season prices. Keep original PDF intact, never add fictional SKU #10.
- Update src/data/products.ts for products; update src/data/faq.ts for public FAQ answers; use templates/components instead of duplicating HTML.
- No mention of unrelated product niches. Use category, products and content based on catalogue. Do not invent price Rp50.000/parcel sembako; clarify absence in FAQ.
- Product visuals should use the catalogue as source and 1:1 WebP. Re-generate only with faithful product reference. No unsupported guarantee of likeness or stock.
- Agent must never fabricate claims or customer logos, endorsements or statistics.
- Maintain SEO: page title, meta description, canonical, OG, logical one H1, alt text, internal links, sitemap, robots, JSON-LD matching visible text.
- Do not claim SEO/AEO/GEO rank or snippets guaranteed. Validate keyword intent before adding similar routes.
- Run npm ci, npm run check, npm run build, npm run test:site before returning changes. Fix broken paths, JSON-LD, responsive regressions.
- Do not push, deploy, edit DNS, or publish without explicit authorization. Document all assumptions and outstanding checks.
