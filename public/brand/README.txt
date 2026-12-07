asc-logo.svg is the official Astro Space Camp logo (do not redesign it).
It is used in the header, countdown, footer and share image via camp.brand.ascLogo.
If you replace it with a differently shaped file, update camp.brand.ascLogoSize too.

Organiser logos (copied from the old astrospacecamp.com site on 7 Dec 2026), shown in the footer
and in the site's structured data via organizers[].logo and logoSize in src/content/camp.config.ts:
  genex-space.svg   the source file (white wordmark, blue globe; reads well on the dark footer).
                    Minified: coordinates rounded to 0.1 unit, which renders identically.
                    Still large because the globe is drawn as hundreds of small facets.
  genex-space.webp  what the footer shows: the SVG rendered 168 px tall (3x its 56 px display
                    height), about 6 KB instead of 45 KB compressed. If the SVG changes, re-render it.
  sserd.svg         shown as is (blue on dark, legible). Minified the same way.
If an organiser sends a new logo, replace the file and update logoSize to its width and height.
