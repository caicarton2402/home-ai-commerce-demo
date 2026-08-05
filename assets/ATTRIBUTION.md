# Media provenance

## Application media

All media currently referenced by the application is stored locally in `assets/realistic/` as optimized WebP files. The application has no runtime dependency on remote image hosts.

The checked-in raster set was created with the built-in image-generation tool on 2026-08-04 and 2026-08-05 for this prototype. It contains no third-party photography, logos, text, or watermarks. The accepted source JPEGs were visually inspected and converted locally to WebP at quality 84; every referenced WebP is below 700 KB.

### Referenced case and AI-design assets

- `hero-living.webp` — Almaty mountain-view living room and primary hero.
- `case-kitchen.webp` — warm-minimal kitchen case.
- `case-bedroom.webp` — soft-minimal bedroom case.
- `case-bathroom.webp` — stone spa bathroom case.
- `case-dining.webp` — family dining-room case.
- `ai-before.webp` — empty-room input used by the AI-design workflow.
- `ai-after.webp` — furnished AI-design output used by the comparison workflow.
- `ai-after-portrait.webp` — portrait-format AI makeover used by an additional sample case.
- `living-generated-v1.webp` — urban row-house living-room sample.
- `living-generated-v2.webp` — contemporary Central Asian salon sample.

### Referenced product assets

- `product-sofa.webp`
- `product-lamp.webp`
- `product-tile.webp`
- `product-table.webp`
- `product-rug.webp`
- `product-basin.webp`
- `product-island.webp`
- `product-bed.webp`
- `product-side-table.webp`
- `product-chairs.webp`

### Referenced designer portraits

- `designer-aigerim.webp`
- `designer-timur.webp`
- `designer-dana.webp`
- `designer-aziz.webp`
- `designer-arsen.webp`
- `designer-leyla.webp`
- `designer-malika.webp`
- `designer-nursultan.webp`

Additional accepted visual-direction variants remain in the same folder but are not referenced by the application.

## Public photography

No Unsplash photograph is currently included. The user authorized public Unsplash downloads, but the download approval service returned HTTP 503 before execution. The completed local generated set therefore avoids any external network, licensing, or availability dependency.
