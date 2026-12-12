# Visual / mobile audit (2026-12-07) - staging host asc-2027.info-sserd.workers.dev

Method: Playwright Chromium (managed runtime venv, headless, software GL), desktop 1920x1080 and mobile 375x812 (DPR2, touch). Captured at ~0.7 s (first visit), ~3.7 s (mid-intro) and ~12 s (settled). Chromium sandbox status: not reported by the custom script; the launcher's capture_screenshot.py did not warn. Lab results only; no field data.

Screenshots (screenshots/): desktop-home.png, mobile-home.png, desktop-daycamp.png, mobile-daycamp.png, plus *-first-0.7s.png and *-3.7s.png for each.

## Above the fold
- Home, desktop and mobile (settled): H1 "This is the sky your child will see on night one." fully visible; value-prop sub-line, chips (Grades 7-12, 9 days/8 nights residential, Genex Space Bengaluru), two batch pickers, primary CTA "Register" (orange) and "Ask on WhatsApp" all inside the first viewport. Header also has a Register button. PASS.
- Day Camp: H1 "A day camp for Grades 3-6." plus "Tell me when it opens" (WhatsApp, 48 px high) and link to the residential camp, both above the fold on mobile and desktop. PASS.
- The H1 does not name the brand/city/audience in its own text ("This is the sky your child will see on night one" is emotive). Brand, Grades 7-12 and Bengaluru sit in the eyebrow/chips. Keyword relevance of the H1 is a content point for the on-page agent.

## Preloader
- First visit: a fixed full-screen preloader (.preloader) shows logo, "2027 - GRADES 7-12 - BENGALURU", a "T-03 ... T-00" countdown bar and "IGNITION". The H1 and all content are already in the DOM (display block, opacity 1, text present at 0.7 s); the overlay only covers them visually. Crawlers/renderers that read the DOM see full content; only a screenshot-based renderer taken in the first seconds sees the preloader. Overlay was display:none by the settled capture. Under software rendering the content then staggers in (at 3.7 s the sub-line and chips are still fading). Real-user time-to-content is therefore the preloader duration plus the stagger: a Medium UX risk on slow phones (LCP candidate is behind a timed overlay), and it delays seeing the Register CTA.
- No keyboard/skip control seen for the preloader other than "Skip to content" link (present, first in DOM).

## Mobile
- No horizontal overflow: scrollWidth = 375 = viewport on home and day-camp. Elements wider than the viewport are intentional carousels/tracks (.log__track, .day items) or the preloader glow, not layout breakage.
- Base font 16 px. Nav collapses to MENU button (40x44). Register header button 90x40, hero CTAs 133x48 and 198x48.
- Observed layout shift: CLS 0 on mobile home, mobile day-camp and ~0.006 on desktop day-camp (lab, negligible). The intro stagger is transform/opacity based.

## Touch targets (WCAG 2.2 SC 2.5.8, 24x24 minimum; 48 px guideline)
Hero and header targets pass. Below the fold, undersized (height < 24 px, inline links, width fine so mostly exempt by spacing/inline rule; still under 48 px guideline):
- "Open in Google Maps" 125x17 (venue section), "Switch batch" 91x20, "see FAQ" 63x22, "Message us on WhatsApp" 208x22, footer phone 129x22, "Facebook" 75x22, "Day Camp, Grades 3-6" 176x22, "Day-by-day itinerary" 150x21, phone links 119x21.
- Desktop nav "FAQ" is 23x33 (23 px wide, fails the 24 px minimum unless spacing exemption applies; neighbours are ~12 px apart so the 24 px circle test likely passes).
- Two 1x1 px hidden elements at top 900 (likely sr-only/sentinel): ignore.
- Day Camp phone link 117x21 (inline in a sentence: exempt as inline, but short).
Fix files: src/styles/main.css (add min-block-size 24-44px / padding to .link-inline, footer links, venue map link, Switch batch button).

## Legibility / contrast
- Dark theme; white H1 and body copy on near-black are high contrast. Lower-contrast items to verify with a contrast tool (not measured numerically): eyebrow and HUD text (small mono caps in light blue, "23 APR 2027 - 21:10 IST", constellation labels CENTAURUS/CRUX/CARINA at ~10 px on the star-field), "Pick a batch to see its sky" muted grey, "Live sky computed for Bengaluru" caption (desktop bottom-right, ~11 px grey). Overlaying copy on the animated Three.js sky means contrast varies with star density; the hero gradient/scrim keeps the headline safe.
- Orange (#ff8c1f-ish) buttons with dark text: good contrast.

## Three.js sky
- Renders in headless software GL but a screenshot needed a 90 s timeout in this environment (heavy per-frame cost); on low-end phones expect jank. Recommend honouring prefers-reduced-motion and a DPR/star-count cap on mobile (src/ui/*, check basics.ts). Not measured on real devices.

## Issues summary
1. Medium: timed full-screen preloader delays first meaningful paint of visible content for every first visit (content is in DOM, so SEO-safe). 
2. Medium: undersized inline targets below the fold (list above).
3. Low: possible low contrast on tiny HUD/eyebrow/caption text; verify.
4. Low: H1 lacks brand/location/audience terms (on-page agent).
5. Info: no horizontal scroll, CLS ~0, CTA above the fold on both viewports.
