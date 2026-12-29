---
name: maharaya-website
description: Maintain the MahaRaya parcel Lebaran Astro + Tailwind site with faithful catalogue data, accessible UI and technical SEO.
---
# Workflow

1. Read PRD.md, DESIGN.md, AGENTS.md and the relevant data files. Identify page intent and source material.
2. Product changes: validate exact name, catalog page, price tiers, items, packaging; use existing slug, or add a unique slug only for a genuinely new set. Confirm physical sample and image accuracy.
3. Visual changes: use an original 1:1 product photograph or regenerate from the supplied reference; resize delivery asset to 768x768 WebP. Provide factual alt text. Keep photographic style warm ivory/champagne.
4. Implement content in reusable Astro templates and Tailwind/CSS. Use no external tracking or payment flow without instruction. Keep mobile layout functional.
5. SEO: unique title and meta description, canonical to final host, meaningful headings and local internal links. Add JSON-LD through Base.astro; mark only what appears in content. FAQ answers should directly address specific searches and disclose missing stock, uncertain prices, or custom requirements. No duplicate pages targeting same intent. No keyword stuffing.
6. AEO/GEO: concise direct answers, consistent fields for brand, product, address and price, query-specific article sections, clear primary sourcing; use only verified claims.
7. Check outputs: npm run check && npm run build && npm run test:site. Inspect desktop/mobile and interaction paths before delivery.
8. Report what changed, tests, caveats and next steps. Never imply a domain is live until verified after authorized deployment.
