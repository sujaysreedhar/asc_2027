# Action Plan: Astro Space Camp 2027 launch

Health score today: **68/100**. Target after launch tasks: 80+. Dates assume launch in the week of 2026-12-14; shift them if launch moves.

## Quick wins (days 1-7, before and at launch)

### 1. Serve real 404s
- **Priority:** Critical · **Surface:** Hosting/DNS · **Effort:** Low
- **Where:** Cloudflare Workers static assets `not_found_handling = "404-page"` (fixes/07 §1)
- **Unblocks / depends on:** Unblocks llms.txt, the discovery files and clean crawling on www. Do it before the cutover.
- **Verify / falsify:** `curl -s -o /dev/null -w '%{http_code}' https://<host>/this-does-not-exist` returns 404; `/` and `/day-camp/` return 200
- **Leading indicator:** No 'Soft 404' rows in the Search Console Pages report after launch

### 2. Lock the staging host
- **Priority:** High · **Surface:** Hosting/DNS · **Effort:** Low
- **Where:** Workers > Settings > Domains & Routes > workers.dev > Cloudflare Access (fixes/07 §2)
- **Unblocks / depends on:** Independent. Keeps staging out of the index during launch.
- **Verify / falsify:** A logged-out visit to the workers.dev URL shows the Cloudflare Access login
- **Leading indicator:** `site:asc-2027.info-sserd.workers.dev` returns nothing within 2-4 weeks

### 3. Replace the 'Testing' registration form
- **Priority:** High · **Surface:** Codebase/CMS · **Effort:** Low
- **Where:** `src/content/camp.config.ts:379` (`links.register`)
- **Unblocks / depends on:** Unblocks Offer schema and every Register button. Confirm the fees at the same time.
- **Verify / falsify:** The Register link no longer contains `/form/Testing/`; a test submission reaches the team
- **Leading indicator:** Registrations arriving from the site within the first week

### 4. Confirm the published fees
- **Priority:** High · **Surface:** Codebase/CMS · **Effort:** Low
- **Where:** `src/content/camp.config.ts:138-146`
- **Unblocks / depends on:** Blocks nothing technically. INR 48,000 / 50,000 are already live in the page and schema.
- **Verify / falsify:** Written sign-off from the organisers, or amounts set back to null (the site then shows the pending message)
- **Leading indicator:** No fee-related WhatsApp queries contradicting the page

### 5. Cache and security headers
- **Priority:** High · **Surface:** Codebase/CMS · **Effort:** Low
- **Where:** `public/_headers` (fixes/06-headers-additions.txt)
- **Unblocks / depends on:** Independent. Deploy to staging first.
- **Verify / falsify:** The curl checks in fixes/06 show `max-age=604800` on /photos/* and the four security headers
- **Leading indicator:** Lower repeat-visit transfer size in DevTools; transport_check passes

### 6. Titles, descriptions and an H1 keyword line
- **Priority:** Medium · **Surface:** Codebase/CMS · **Effort:** Low
- **Where:** `camp.config.ts` (`site.title`, `site.description`, hero); `render.ts` `renderDayCampHead` (fixes/04)
- **Unblocks / depends on:** Independent.
- **Verify / falsify:** Homepage title is 65 characters or fewer and the description about 170; the H1 contains 'space camp' and 'Bengaluru'
- **Leading indicator:** Search Console CTR on brand and 'space camp bangalore' queries after indexing

### 7. Cut over www and 301 pages.dev (launch day)
- **Priority:** Critical · **Surface:** Hosting/DNS · **Effort:** Medium
- **Where:** Cloudflare custom domain + Bulk Redirects; then Search Console and Bing Webmaster (fixes/07 §3-4, §6)
- **Unblocks / depends on:** Depends on 1 and 3. Unblocks every off-site update and the AI-visibility recovery.
- **Verify / falsify:** www serves the 2027 title; `/sitemap.xml` returns 200; `astrospacecamp.pages.dev/bangalore` 301s to www; apex 301s to www
- **Leading indicator:** Both URLs show 'Indexed' in Search Console URL Inspection within 1-2 weeks

## Strategic investments (weeks 2-8)

### 8. Publish the parent-safety answers
- **Priority:** High · **Surface:** Codebase/CMS · **Effort:** Medium
- **Where:** `camp.config.ts` FAQ (lines ~310-366) plus a short Safety & supervision section
- **Unblocks / depends on:** Depends on organiser decisions. Lifts the Content and AI Search scores the most.
- **Verify / falsify:** All 11 FAQ entries are `confirmed: true`; no 'to be confirmed' strings left on `/`
- **Leading indicator:** Fewer pre-booking WhatsApp questions on safety and refunds; time on page

### 9. Proof: testimonials, team, contact email, evidence for the ISRO roles
- **Priority:** High · **Surface:** Codebase/CMS · **Effort:** Medium
- **Where:** `camp.config.ts` (`testimonials`, `organizers`, `contact.email`, `site.description`)
- **Unblocks / depends on:** Feeds E-E-A-T and sameAs. Drop or substantiate 'India's longest-running'.
- **Verify / falsify:** The homepage shows named staff, 3-5 attributed quotes and an email, and each ISRO claim links to a source
- **Leading indicator:** Assistant answers describe Genex Space x SSERD correctly on the recheck

### 10. Update off-site sources
- **Priority:** High · **Surface:** Off-Site Accounts · **Effort:** Medium
- **Where:** Text in fixes/05-copy-and-offsite.md
- **Unblocks / depends on:** Depends on 7. Fixes the stale facts AI assistants repeat.
- **Verify / falsify:** sserd.org, genex.space, Facebook, Scholastic World, School NoticeBard and YourStory show the 2027 dates and venue and link to www
- **Leading indicator:** Your domain is cited in at least 3 of the 5 recheck queries

### 11. Schema upgrades
- **Priority:** Medium · **Surface:** Codebase/CMS · **Effort:** Low
- **Where:** `render.ts:749` graph, ~L693-720 Events, `renderDayCampHead` (fixes/01-03)
- **Unblocks / depends on:** Depends on 3, 4 and confirmed profile URLs.
- **Verify / falsify:** The Rich Results Test passes for Event on `/`; validator.schema.org parses `/day-camp/`; Organizations show sameAs and contactPoint
- **Leading indicator:** Event rich result eligibility in Search Console Enhancements

### 12. Fill or noindex /day-camp/
- **Priority:** Medium · **Surface:** Codebase/CMS · **Effort:** Low
- **Where:** `render.ts` `renderDayCampBody` / `renderDayCampHead`
- **Unblocks / depends on:** Independent.
- **Verify / falsify:** 250+ words of specific content, or noindex plus removal from sitemap.xml
- **Leading indicator:** If indexed: impressions for 'day camp bangalore grades 3-6'

### 13. Local signals
- **Priority:** Medium · **Surface:** Off-Site Accounts + Codebase/CMS · **Effort:** Low
- **Where:** `camp.config.ts` (venue, contact), `render.ts` Organization nodes
- **Unblocks / depends on:** Check for a Google Business Profile (search only). Add 'Bengaluru (Bangalore)', a visible phone number and 5-decimal geo.
- **Verify / falsify:** The phone is visible as text and in the JSON-LD `contactPoint`; the venue copy mentions Bangalore
- **Leading indicator:** Map-pack or local-pack impressions in GBP or Search Console

### 14. INP and preloader
- **Priority:** Medium · **Surface:** Codebase/CMS · **Effort:** Medium
- **Where:** `src/sky/scene.ts`, `src/sky/boot.ts`, `src/motion/sections.ts`, `src/motion/preloader.ts`
- **Unblocks / depends on:** Independent. Measure on a real mid-range Android phone first.
- **Verify / falsify:** No long task over 200 ms while scrolling on the device; first-visit H1 visible by 1.5 s
- **Leading indicator:** CrUX INP under 200 ms once field data exists

### 15. Touch targets and small-text contrast
- **Priority:** Low · **Surface:** Codebase/CMS · **Effort:** Low
- **Where:** `src/styles/main.css`
- **Unblocks / depends on:** Independent.
- **Verify / falsify:** Every inline link is at least 24 px tall; the HUD and caption text pass 4.5:1
- **Leading indicator:** Lighthouse accessibility score

## 30-day recheck protocol (2027-01-06)

1. Re-run the 5 Search & Entity Grounding queries and record the cited sources and any factual errors:
   - "space camp in Bangalore for students"
   - "residential space camp India 2027"
   - "Astro Space Camp Genex Space"
   - "summer camp astronomy rocketry Bengaluru grades 7-12"
   - "SSERD Astro Space Camp"
   **Success:** www.astrospacecamp.com is cited in at least 3 of 5, with no Kuppam venue or 2025/2026 dates in the answers.
2. `curl` checks on www: unknown path returns 404; `/sitemap.xml` returns 200; security headers present; HSTS on. On pages.dev: 301 to www. On workers.dev: Access login.
3. Rich Results Test and validator.schema.org on `/` and `/day-camp/`: 0 errors.
4. Search Console: both URLs indexed, sitemap processed, no soft 404s, and 'Astro Space Camp' brand impressions trending up.
5. Re-run `/seo audit https://www.astrospacecamp.com/`. **Success:** health score 80+ and no Critical or High technical findings.

