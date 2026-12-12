# Performance findings (LAB data only; no CrUX/PSI key, no field CWV)
Audited 2026-12-07: https://asc-2027.info-sserd.workers.dev/ and /day-camp/. Tools: Lighthouse 13.5.0 local (mobile), Playwright Chromium (Pixel 7, CPU 4x, ~1.6 Mbps/150 ms; and desktop). Headless Chromium has no real GPU (software GL), so 3D-scene long tasks are overstated; verify on a real mid-range phone.

Score (Lighthouse mobile, lab): / = 69, /day-camp/ = 96. Category score: 72/100.

## CWV (lab)
- LCP: element is H1.hero__title; desktop 328 ms, throttled mobile 4.5 s but that run had TTFB 2.9 s (network emulation/cold edge; unreliable). The hero poster image is not the LCP element. LCP is therefore not delayed by the preloader as measured, but the visible page is: preloader covers the screen min 1.2 s, max 4 s, then ~2 s outro (src/motion/preloader.ts), first visit per session only.
- CLS: 0.006 mobile, 0.0004 desktop (pass). Shifts from .site-header__actions (0.0026) and preloader__status. Images have width/height.
- INP: not measurable in lab (no field). Risk: Medium. Mobile throttled run: ~65 long tasks of 50-120 ms during programmatic scroll (GSAP ScrollTrigger + Lenis + WebGL frame cost) and a 2.2 s task at scene init (software GL; 31 s on desktop headless is an artifact). Real-GPU check needed.

## Weight / requests
- Initial (before 3D) ~ 330 KB: HTML 95 KB raw (br), CSS 11.7 KB, main JS 13 KB + setup (GSAP/Lenis) 69 KB, fonts 110 KB (preloaded), posters 2x portrait AVIF 75 KB, logo svg.
- scene chunk 233 KB (3D), stars.bin 72 KB, lines.bin 30 KB, milkyway.webp 12 KB, loaded after first paint on non-reduced-motion, non-low-end devices.
- Throttled mobile total after full scroll: 1.41 MB / 26 req; desktop 1.98 MB / 41 req. Gallery photos 75-170 KB each (1600w webp used on mobile for some: night-observation-1600 = 170 KB; srcset/sizes picks 1600w on a 412 px DPR 2.6 phone).
- Render-blocking: only main CSS (11.7 KB, fine). JS is module (deferred). Fonts non-blocking preload.
- Images: 72 of ~90 img tags are loading=lazy with dimensions. Poster for batch 2 (`sky-batch-2-portrait.avif`, ~37 KB) is fetched eagerly though hidden.

## Caching actually served (workers.dev)
- /assets/*, /fonts/*: immutable 1y (good). /sky/*: 7 d. /posters/*: 1 d.
- NOT covered by public/_headers: /photos/*, /brand/*, /favicon.svg, /og.jpg, /credits.txt, HTML: all `max-age=0, must-revalidate`. The ~40 gallery photos revalidate on every visit.
- Compression: zstd/br for text; woff2/webp/avif not recompressed (fine).

## Recommendations
1. High: public/_headers add `/photos/*` and `/brand/*` (e.g. max-age=2592000 or 31536000 immutable if filenames never change in place; hash names otherwise). Also /favicon.svg, /og.jpg short cache (1 d).
2. Medium: verify INP on a real device; throttle ScrollTrigger refreshes, avoid layout reads in scroll handlers (src/motion/sections.ts, src/sky/scene.ts frame loop; pause render loop when hero off-screen); yield scene init (src/sky/boot.ts) with scheduler.yield / idle chunks.
3. Medium: preloader (src/motion/preloader.ts MIN_MS 1200, MAX_MS 4000, plus outro ~2 s) holds first-visit users 3-6 s; consider MIN_MS ~600 and making it skippable, or skipping it when the poster and fonts are ready; keeps LCP unaffected but hurts perceived speed/bounce for crawler-like visitors without JS (CSS failsafe 7 s is fine).
4. Low: add `loading="lazy"` / `fetchpriority="low"` to non-first hero poster (src/content/render.ts ~line 192), saving ~37 KB at start.
5. Low: gallery `sizes` and a 1200w tier to cut 1600w photos (75-170 KB) on phones (src/content/render.ts gallery, sharp script).
6. Low: /posters/* to immutable if filenames hashed or else keep 1 d.
7. Info: host serves 200 with homepage content for unknown paths (not a perf issue).
