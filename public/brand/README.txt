asc-logo.svg is the official Astro Space Camp logo (do not redesign it).
It is used in the header, countdown, footer and share image via camp.brand.ascLogo.
If you replace it with a differently shaped file, update camp.brand.ascLogoSize too.

Organiser logos (copied from the old astrospacecamp.com site on 7 Dec 2026, not yet shown):
  genex-space.svg   -> set organizers[0].logo = '/brand/genex-space.svg'
  sserd.svg         -> set organizers[1].logo = '/brand/sserd.svg'
in src/content/camp.config.ts. The footer is dark: genex-space.svg is drawn in dark blue (#03476B)
and will be hard to see there, so ask Genex Space for a light or white version before switching it on.
The site shows text wordmarks until then.
