# astrospacecamp.com: live site structure and content audit

Crawled 2026-12-07. Read only: no forms submitted, nothing downloaded.

## 0. TL;DR

- The live site is **one page**, a Lovable-built React/Vite SPA (Cloudflare in front). The only routes are `/` and a catch-all 404. No sitemap. Every other path returns the same HTML shell, and the SPA then shows its "Houston, we have a problem!" 404 view (a soft 404 with HTTP 200).
- `astrospacecamp.com` and `http://` both 301 to `https://www.astrospacecamp.com/`. The canonical tag still says `https://astrospacecamp.com` (non-www, so it points at a redirect).
- Not WordPress any more: `/wp-json/...` returns the SPA shell. Older WordPress and PHP versions existed from 2018 to 2025 (see §9). None of their pages or PDFs are live now.
- The content is a mix. The hero says **"2027 Coming Soon"**, but everything else (schedule, pricing, footer, title tag, OG tags, WhatsApp text, Zoho form) is still **2026** (22 to 28 June 2026, Agastya, Kuppam).
- The only text content lives in the page sections listed in §3. There is **no** mentors/team section, no partner logos beyond the two organisers, no press/awards section, no brochure, no blog, no live privacy policy or terms (dead `#` links), no social profile URLs (icons are dead `#` links), and no NASA/ISRO affiliation claims anywhere.

## 1. Platform / tech

| Item | Value |
|---|---|
| Builder | Lovable (lovable.dev). The OG image is Lovable's default placeholder, and the `/__l5e/events.*.js` analytics script has autocapture on. |
| Stack | React SPA (Vite build, `/assets/index-Dg47Fanl.js` about 428 KB, react-router, Radix UI / shadcn, Embla carousel, lucide icons, Tailwind) |
| Hosting | Cloudflare (`server: cloudflare`) |
| Fonts | Google Fonts: Orbitron (display, 400 to 900) and Inter (body, 300 to 700) |
| Favicon | `/favicon.svg`: the full wide ASC wordmark (3309x608 Illustrator SVG), also used as apple-touch-icon. Not a square icon. |
| Analytics | Only the Lovable events script. No GA/GTM/Meta pixel/Clarity found. |
| robots.txt | Allows all (Googlebot, Bingbot, Twitterbot, facebookexternalhit, *). No sitemap line. |
| sitemap.xml / sitemap_index.xml | 404 |
| manifest / llms.txt | 404 |

## 2. Navigation tree

```
Fixed top nav (glass bar)
├── [ASC colour logo] → #  (top)
├── SCHEDULE   → #schedule
├── ACTIVITIES → #activities
├── GALLERY    → #gallery
├── LOCATION   → #location
└── [REGISTER NOW] button → opens the Zoho form in a 700x648 popup window
Mobile: hamburger ("Toggle menu") with the same 4 links plus a full-width Register Now

Footer
├── Logo → #
├── "Organized by": Genex logo → https://www.genex.space ; SSERD logo → https://www.sserd.org
├── Social icons: Instagram, Twitter, YouTube → all href="#" (DEAD)
├── QUICK LINKS: Schedule #schedule · Activities #activities · Location #location · Register #register
│   (no Gallery or FAQ link here)
├── CAMP DETAILS (static text)
├── CONTACT: mailto:info@genex.space · tel:+919187099707
└── Bottom bar: "© 2026 Astro Space Camp. All rights reserved." · Privacy Policy (#, DEAD) · Terms of Service (#, DEAD)

Floating: green "Chat on WhatsApp" pill (bottom-right). Appears after scrolling past 80% of the viewport height.
```

Section anchors in the DOM: `#schedule`, `#activities`, `#gallery`, `#testimonials`, `#location`, `#register`, `#faq`. The hero's scroll-down chevron links to `#about`, **which does not exist** (broken anchor). The stats/organisers section has no id.

## 3. The page (https://www.astrospacecamp.com/), section by section in order

Page `<title>`: "Astro Space Camp 2026 | Residential Space Camp for Grades 7-12"

Global background: a fixed animated starfield (100 twinkling dots).

### 3.1 Hero (no id)
- Background image: `hero-space` (astronauts and Earth; alt "Space exploration with astronauts and Earth"), with a nebula overlay.
- Eyebrow: "Residential Space Camp • Grades 7-12"
- H1: ASC white logo plus a large gradient **"2027"**
- Subhead: **"Coming Soon"**
- Blurb: an immersive residential space exploration experience. Train like astronauts, build and launch rockets, hunt meteorites, explore the cosmos.
- "Organized by **Genex Space** & **SSERD**"
- Pill badge: "🎉 10th Anniversary Edition: 22nd - 28th June 2026"
- Buttons:
  - **JOIN THE WAITLIST**: opens the *same 2026 Zoho registration form* as Register Now. It is not a real waitlist.
  - **VIEW 2026 SCHEDULE**: smooth-scrolls to #schedule.
- Pill: "2027 Dates & Pricing Coming Soon"
- Bouncing chevron → `#about` (broken).

### 3.2 Celebrating 10 Years / stats / organisers (no id)
- Badge: "🎉 Celebrating 10 Years 🎉"
- H2: "A Decade of Space Exploration"
- Text: for 10 years ASC has inspired the next generation of astronauts, scientists and space enthusiasts across India.
- Stat cards (4):
  | Value | Label |
  |---|---|
  | 10 | Years of Excellence |
  | 5000+ | Students Trained |
  | 20+ | Partner Organizations |
  | 500+ | Rockets Launched |
- "ORGANIZED BY", two cards, each with logo, name, description and a "Visit Website" link:
  - **Genex Space** → https://www.genex.space. An ed-tech company: experiential space education, skill development programmes and career guidance, building future-ready capability in space science and STEM.
  - **SSERD** → https://www.sserd.org. "A global non-profit" for space science education: hands-on learning, research opportunities and outreach. (The SSERD full name is not spelled out on the site. YouTube shows it as "Society for Space Education Research & Development".)

### 3.3 Schedule (`#schedule`)
- Eyebrow "PROGRAM". H2: [ASC logo] + "Schedule". Background `bg-galaxy`.
- Sub: 7 days of immersive space exploration, hands-on activities, unforgettable experiences.
- 7 day cards. Each has an icon, "DAY n • WEEKDAY • DD/MM/2026", a title, and a grid of time and activity rows:

| Day | Date | Title | Sessions |
|---|---|---|---|
| 1 Mon | 22/06/2026 | Arrival & Kickoff | 09:00-12:30 Arrival at Agastya, Kuppam · 12:30-01:30 Lunch · 01:30-05:00 Welcome and Briefing; ASC 2026 Kickoff; Session on Astronomy and Astrophysics · 05:30-07:00 Settle · 07:00-08:00 Telescopes · 08:00-09:30 Dinner & Break |
| 2 Tue | 23/06/2026 | Human Space Missions | 07:00-09:00 Refresh & Breakfast · 09:00-12:30 Human Space Missions; Space Mission simulation and Astronaut Survival Training · 12:30-01:30 Lunch · 01:30-05:00 Astronaut Selection Mockup and Mission Patch Design · 07:00-08:00 Sky Gazing · 08:00-09:30 Dinner & Break |
| 3 Wed | 24/06/2026 | Space Colonisation | Breakfast · 09:00-12:30 Space Colonisation and Habitat Building · Lunch · 01:30-05:00 Space Colonisation and Habitat Building (cont) · 07:00-08:00 Games · Dinner |
| 4 Thu | 25/06/2026 | Labs & Careers | Breakfast · 09:00-12:30 Visit Agastya's Labs · Lunch · 01:30-05:00 Careers in Space & Workshop on Entrepreneurship · 07:00-08:00 Sky Gazing · Dinner |
| 5 Fri | 26/06/2026 | Satellite Design | Breakfast · 09:00-12:30 Satellite - Design and Build · Lunch · 01:30-05:00 Satellite - Design and Build (cont) · 07:00-08:00 Talent Night · Dinner |
| 6 Sat | 27/06/2026 | Rockets | Breakfast · 09:00-12:30 Rockets - Know how, Design and Build · Lunch · 01:30-05:00 Rockets - Launch · 07:00-08:00 Pack · Dinner |
| 7 Sun | 28/06/2026 | Field Trip & Closing | 07:00-09:00 Refresh & Breakfast · 09:00-05:00 Field trip to Museums in Bangalore · 05:00 onwards Closing Ceremony of ASC 2026 |

(Days 2 to 7 all use 07:00-09:00 Refresh & Breakfast, 12:30-01:30 Lunch and 08:00-09:30 Dinner & Break. Times are 12-hour without am/pm.)
- Footnote: "*Schedule is tentative and subject to change based on weather and operational requirements."

### 3.4 Activities (`#activities`)
- Eyebrow "CAMP ACTIVITIES". H2 "What You'll Experience". Tagline "✦ Get Trained like an Astronaut ✦".
- Sub: 7 days of hands-on activities, real science experiments, cosmic adventures.
- 8 icon cards (no photos):
  1. **Rocket Building & Launch**: design and build recovery or multi-motor rockets and launch them.
  2. **Sky Gazing**: night sky with professional telescopes, star navigation.
  3. **Meteorite Hunting**: search for real space rocks and learn to identify meteorites "during the trek". (No trek appears in the schedule.)
  4. **Astronaut Survival Training**: physical and mental preparation exercises like real astronauts.
  5. **Space Mission Simulation**: real-time mission simulations, design your own mission patch.
  6. **Drone & RC Planes**: hands-on building and flying of drones and RC planes. (Not in the 2026 schedule.)
  7. **Space Colonisation**: design and build habitats for future Mars and Moon colonies.
  8. **Astrophysics & Earth Science**: secrets of the universe, planetary science.

### 3.5 Gallery and videos (`#gallery`)
- Badge "PREVIOUS CAMPS". H2 "Memories From Space Explorers". Sub: a glimpse of experiences from previous ASC sessions. Background `bg-nebula`.
- **Photo gallery: 36 photos** (bundled `/assets/*.jpg|png`, square tiles), split into **two Embla carousel rows of 18**:
  - Row 1: autoplay every 3 s, pauses on hover, prev/next arrows, loop, drag.
  - Row 2: autoplay every 3.5 s, loop, no arrows.
  - Clicking a tile opens a **lightbox** showing the caption and an "n / 36" counter, with keyboard ←/→/Esc. The hover overlay shows the alt text.
  - Items (alt → caption):
    1 Rocket Launch → Thrilling rocket launch moment · 2 Rocket Team → Team with their handmade rockets · 3 Planet Models → Creating scale models of the solar system · 4 Sun Observation → Learning solar observation techniques · 5 DIY Workshop → Hands-on electronics and building workshop · 6 Art Workshop → Space-themed art and craft activities · 7 Yellow Batch → Full batch photo at the facility · 8 RC Plane Team → Team with their RC planes · 9 Glider Testing → Testing handmade gliders · 10 Glider Models → Students with their glider models · 11 Rocket Launch Day → Students launching rockets · 12 Yellow Team → Team building and space mission simulations · 13 Rockets Batch → Students with their water rockets · 14 Outdoor Learning → Field trips and astronomy sessions · 15 Team Building → Collaborative project work with mentors · 16 Purple Batch → Full batch photo at the space center · 17 Fun Moments → Joyful moments at camp · 18 Laptop Session → Coding and digital learning · 19 Rockets Group → Group photo with rockets at amphitheater · 20 Rocket Assembly → Assembling model rockets · 21 Purple Team → Camp group photo at the space center · 22 Data Analysis → Learning scientific data collection · 23 Instructor Session → Interactive learning sessions with experts · 24 Electronics Workshop → Building circuits and components · 25 Drone Batch → Drone and RC plane building session · 26 Starman Team → Outdoor activities and field trips · 27 Group Photo → Astro Space Camp batch photo · 28 Students Seated → Bonding time at the amphitheater · 29 Night Observation → Evening telescope observation session · 30 Stargazing Group → Group stargazing session · 31 Red Team → Young space explorers at the facility · 32 Night Sky Gazing → Stargazing and night sky observation · 33 Telescope Session → Learning to use professional telescopes · 34 Spacesuit Costumes → Creative spacesuit costume activity · 35 HAL Visit → Visit to HAL aerospace facility · 36 White Team → Welcome to Astro Space Camp
- **"Watch Our Videos": 4 YouTube iframes** (lazy). One large featured video, then a row of 3. **The labels on the site do not match the real YouTube titles:**

| Site label | YouTube ID | Actual YouTube title (oEmbed) | Channel |
|---|---|---|---|
| Astro Space Camp 2025 Highlights (featured) | pC_GM8peE50 | Astro Space Camp 2025, Flashback | Genex Space (@GenexSpace) |
| Astro Space Camp 2024 Highlights | nI_0QxFYoSQ | **Astro Space Camp 2020, Teaser** | SSERD (@SSERD) |
| Rocket Building Workshop | if2FrJJYAx8 | **Astro Space Camp 2024 Is Here!** | SSERD |
| Night Sky Observation | si5jc1S4vd0 | **Astro Space Camp, SSERD** | SSERD |

### 3.6 Testimonials (`#testimonials`)
- H2 "Voices from the Stars". Sub "Hear from our students and their families". In practice all 8 entries are students; there are no parent quotes.
- Single-card slider with prev/next and dot pagination. Each card shows a quote icon, the quote, a generic avatar icon (no photos, `image:null`), name, role "Student", and 5 stars.
- 8 testimonials (paraphrased):
  1. **Hrishita Miglani**: thrilling and unique. She explored fields not available at school, from chemical rocketry to rovers.
  2. **Ata Naresh Choudhary**: informative, fun, memorable.
  3. **Srilingesh Bharanidharan**: amazing. A repeat camper who saw the camp evolve since his last visit.
  4. **Aditi Bhargav**: amazing, they built many things.
  5. **Vandita Vijay Kulkarni**: "ASC by Genex Space" was educative, interactive and top quality.
  6. **Lakshith Pavuluru**: one-of-a-kind (learning, experimenting, failing, succeeding, teamwork). Has attended for **over five years**.
  7. **Komalika Ramesh Nagalamadugu**: made friends, learned things, saw the Moon and Jupiter through a telescope, liked the teachers.
  8. **K Abhi Karthikeya**: very engaged, liked how the faculty taught.

### 3.7 Location (`#location`)
- Eyebrow "VENUES". H2 "Camp Locations" (plural, but there is only one card). Background `bg-earth-space`.
- Card: "Camp & Stay Location" / "Training, Activities & Accommodation" / **Agastya International Foundation, Kuppam, Andhra Pradesh**.
- No map embed, no street address, no directions, no nearest station/airport info.

### 3.8 Register / pricing (`#register`)
- Eyebrow "RESIDENTIAL CAMP 2026 •". H2 "Ready for Liftoff?". Tagline "✦ Get Trained like an Astronaut ✦".
- Sub: limited seats, secure your spot.
- Price cards:
  - Badge **"SAVE ₹2,000"**. **Early Bird Price ₹48,000, "Till June 5th"**
  - **Regular Price ₹50,000, "After June 5th"**
  - (No EMI, sibling or group discount, scholarship or GST wording. No separate tracks.)
- "Fee Includes:"
  - **Facilities**: 6 nights / 7 days stay · Pure Veg Food (3 times) · Snacks · On-campus accommodation at Agastya
  - **Take Aways**: Certificate · DIY Kits · T-Shirt · Badges · Bag · Gift Coupons
- Buttons: **REGISTER NOW** (Zoho popup) · **WHATSAPP US** (`https://wa.me/919187099707` with text "Hi, I'm interested in Astro Space Camp 2026") · **+91 91870 99707** (tel:)
- Big line: "Camp Dates: 22nd June - 28th June, 2026"

### 3.9 FAQ (`#faq`)
- H2 "Frequently Asked Questions". Sub "Everything you need to know about Astro Space Camp". Radix accordion (single-open). There are 10 Q&As; answers are paraphrased with exact figures:
  1. **What age group?** Grades 7-12 (**ages 12-18**). Students are grouped by age for age-appropriate activities.
  2. **What is included in the fee?** Accommodation, all meals, transport *during* the camp, activity materials, expert instruction, certificates, and a camp kit with merchandise. **Excludes travel to and from Bengaluru.** (A Bengaluru-era leftover: the venue is Kuppam.)
  3. **Is prior astronomy knowledge required?** No. Suitable for complete beginners through enthusiasts.
  4. **What to bring?** Comfortable outdoor clothing, toiletries, required medications, notebook and pen, water bottle. A detailed packing list is sent after registration.
  5. **How to register?** Click "Register Now", fill the form and complete payment. **Early bird until June 5th, 2026.**
  6. **Accommodation?** On campus at Agastya International Foundation, Kuppam. **Gender-segregated**, with **trained counselors on each floor**.
  7. **Safety measures?** **1:8 staff-to-student ratio**, **24/7 medical first-aid**, **hospitals within a 3 km radius**, regular headcounts, all activities supervised by trained professionals, emergency protocols in place.
  8. **Can parents visit?** No visits during camp. Parents get **daily updates via a WhatsApp group**, and students can **call home at designated times**.
  9. **Refund policy?** More than 30 days before start: **full refund minus transaction charges**. 15 to 30 days before: **50% refund**. Within 15 days: **no refund, but the registration can be transferred to another student**.
  10. **Dietary accommodations?** Vegetarian, vegan and common allergies are accommodated; mention them at registration. (Pricing says "Pure Veg Food".)

### 3.10 Footer
- Logo. Text: Residential Space Camp 2026, 7 days of immersive space exploration for Grades 7-12.
- "Organized by" Genex and SSERD logos (linked).
- Social icons Instagram / Twitter / YouTube: **no real URLs** (`#`).
- QUICK LINKS: Schedule, Activities, Location, Register.
- CAMP DETAILS: 📅 22nd - 28th June 2026 · 🎓 Grades 7-12 · 💰 ₹50,000 (Early Bird: ₹48,000) · 🏕️ 7 Days / 6 Nights
- CONTACT: **info@genex.space** · **+91 91870 99707**
- © 2026 Astro Space Camp. All rights reserved. · Privacy Policy (#) · Terms of Service (#)

### 3.11 Floating WhatsApp button
- "Chat on WhatsApp" pill (WhatsApp green) → `https://wa.me/919187099707?text=Hi, I'm interested in Astro Space Camp 2026`, opens in a new tab. Shown only after scrolling.

### 3.12 404 view (any unknown path; HTTP 200)
- Large "404", "SIGNAL LOST" chip, H2 "Houston, we have a problem!", copy about the page drifting into a black hole, and buttons "Return to Base" and "Go Back" (both go to `/`). A terminal strip shows "PATH: <path> · STATUS: NOT FOUND · SECTOR: UNKNOWN". Background `bg-nebula`.

## 4. Consolidated facts

| Topic | What the live site says |
|---|---|
| Edition | 10th Anniversary Edition (2026). Hero teases 2027 "Coming Soon"; 2027 dates and pricing are not announced. |
| Dates | 22 to 28 June 2026 (Mon to Sun), 7 days / 6 nights. Only one batch is mentioned. |
| Venue | Agastya International Foundation, Kuppam, Andhra Pradesh (training, activities and stay). Day 7 field trip to museums in Bangalore. |
| Eligibility | Grades 7-12. The FAQ says ages 12-18. The Zoho form offers classes 7, 8, 9, 10, 11/+1, 12/+2 (class "during May 2026"). The form consent mentions a **post-registration interview to assess eligibility** (not stated on the page). |
| Fees | Early bird ₹48,000 until 5 June. Regular ₹50,000 after 5 June. "Save ₹2,000". |
| Included | Stay 6N/7D, pure veg food x3, snacks, on-campus accommodation. Certificate, DIY kits, T-shirt, badges, bag, gift coupons. FAQ adds: in-camp transport, materials, expert instruction, camp kit. |
| Excluded | Travel to and from "Bengaluru" (FAQ). |
| Safety | 1:8 staff ratio, 24/7 first aid, hospitals within 3 km, headcounts, gender-segregated rooms, counselors on each floor, no parent visits, daily WhatsApp updates, scheduled calls home. |
| Refunds | >30 days: full minus transaction charges. 15 to 30 days: 50%. <15 days: none, transferable. |
| Stats | 10 years · 5000+ students · 20+ partner organisations · 500+ rockets launched |
| Organisers | Genex Space (ed-tech company) and SSERD ("global non-profit") |
| Affiliations | **None claimed.** No NASA, ISRO, IN-SPACe etc. Only an implied "HAL Visit" photo caption ("Visit to HAL aerospace facility"). Agastya is named only as the venue. |
| Mentors / team | **None listed.** |
| Partners / sponsors | Only the 2 organisers. "20+ Partner Organizations" stat with no logos. |
| Press / awards | None |
| Brochure / downloads | None |
| Contact | Email info@genex.space · Phone/WhatsApp +91 91870 99707 · no postal address |
| Social | No working links. twitter:site meta = @AstroSpaceCamp. YouTube channels in use (via the embeds): youtube.com/@GenexSpace, youtube.com/@SSERD. |

## 5. Registration flow
1. "Register Now" (nav, mobile nav, pricing section) and "Join the Waitlist" (hero) all call one function. It opens a **700x648 popup window**:
   `https://forms.zohopublic.in/virtualoffice1infoss11/form/AstroSpaceCamp2026/formperma/PygtWswBVd3Yy87GUcdtq9jjWaOikG4nkopJMttItvc`
2. **Zoho Forms "Astro Space Camp - 2026"** (multi-page, inspected without submitting). Fields:
   - Student name (first/last, as it should appear on the certificate)*
   - Class* (7 / 8 / 9 / 10 / 11, +1 / 12, +2)
   - School name and location*
   - Gender* (Female / Male / Other)
   - Parent/guardian name*
   - Mode of communication* (Email only / WhatsApp only / Both)
   - Parent email*
   - Parent phone* (WhatsApp preferred)
   - Address* (street, line 2, city, state, PIN, country)
   - Consent* ("interview after registration to assess eligibility": Yes / No)
   - Referral code (optional)
   - Queries (optional)
   - The form misspells "Gaurdian". It has **no payment step**, even though the FAQ says to "complete the payment".
3. Alternatives: WhatsApp (prefilled message), tel: link, email in the footer.

## 6. Media inventory (summary; another agent is cataloguing in depth)
- Photo gallery: 36 images in `#gallery` (2 carousels of 18 plus a lightbox). Self-hosted under `/assets/`.
- Videos: 4 YouTube embeds in `#gallery` (IDs pC_GM8peE50, nI_0QxFYoSQ, if2FrJJYAx8, si5jc1S4vd0). The labels are wrong for 3 of them (§3.5).
- Decorative backgrounds: hero-space, bg-galaxy (schedule), bg-nebula (gallery, 404), bg-earth-space (location).
- Logos: asc-logo (white), asc-logo-color (nav/footer), genex-logo, sserd-logo-outlined (all SVG).
- No other images on the page: activities, stats and testimonials use icons only.

## 7. SEO / meta (from the raw HTML; no JSON-LD present)
- `<title>`: Astro Space Camp 2026 | Residential Space Camp for Grades 7-12
- meta description: invites students to ASC 2026, a residential camp for Grades 7-12. Mentions rockets, astronaut training, meteorite hunting at Agastya International Foundation, Kuppam, "June 22-28, 2026", and early bird pricing.
- meta keywords: space camp, astronaut training, residential camp, STEM education, rocketry, Bengaluru, India, meteorite hunting, sky gazing
- meta author: Astro Space Camp
- og:title / twitter:title: "Astro Space Camp 2026 | Residential Space Camp Kuppam"
- og:description / twitter:description: immersive residential camp; astronauts, rockets, meteorites; June 22-28, 2026; Grades 7-12; Agastya, Kuppam.
- og:type website. **og:image / twitter:image = `https://lovable.dev/opengraph-image-p98pqg.png`** (Lovable's generic placeholder, not ASC branding). No og:url or og:site_name.
- twitter:card summary_large_image · twitter:site @AstroSpaceCamp
- canonical: `https://astrospacecamp.com` (non-www; the live host is www, and non-www 301s there)
- No structured data, no sitemap, no hreflang. All content is client-rendered: crawlers without JS see only the empty `<div id="root">` plus meta tags.

## 8. Outdated, inconsistent or broken (fix or decide in the rebuild)
- **2026 vs 2027 mismatch**: hero says 2027 Coming Soon, but the title, meta, OG, schedule, pricing, register heading, footer, ©, WhatsApp text and Zoho form are all 2026. The 2026 camp is over (today is Dec 2026).
- "Join the Waitlist" goes to the 2026 registration form, not a waitlist.
- FAQ says travel "to and from **Bengaluru**" is excluded, and the keywords include Bengaluru, but the venue is Kuppam, AP.
- FAQ offers vegan options; pricing says "Pure Veg Food". The FAQ says "complete the payment" but the form has no payment step.
- Activities list Meteorite Hunting ("during the trek") and Drone & RC Planes, but neither appears in the 7-day schedule.
- "Camp Locations" heading is plural with one venue.
- Testimonials sub says "students and their families" but all 8 are students, with no photos.
- Video labels are wrong for 3 of 4 embeds (one is actually a 2020 teaser).
- Dead links: Instagram/Twitter/YouTube icons, Privacy Policy, Terms of Service (all `#`). Hero chevron → nonexistent `#about`.
- OG image is the Lovable placeholder. Favicon is the wide wordmark. Canonical points at a redirecting host.
- Soft 404s: every unknown path returns HTTP 200.
- Evergreen content worth carrying forward: the stats (update the year count), organiser blurbs, activity list, FAQ (safety, refunds, visits, packing), testimonials, gallery, contact details.

## 9. Historical URLs (Wayback Machine index only; NOT live, all now 404 or SPA soft-404)
This is context for redirects and for content that may already be lost. It comes from one Wayback CDX query; page contents were not crawled.
- **2018 to 2019 (PHP)**: `/`, `/knowmore.php`, `/home`, `/events/register`, `/events/paynow`, `/?ref=sserdorg`
- **2019 to 2021 (WordPress + Elementor/ElementsKit, CampTix)**: `/about-us/`, `/who-we-are/`, `/what-we-do/`, `/our-partners/`, `/gallery/`, `/contact-us/`, `/camps/`, `/upcoming-camps`, `/completed-and-upcoming-camps/`, `/know-more-about-camps/`, `/request-for-camps/`, `/scholarships/`, `/reports/`, `/previous-camps-reports/`, `/schedule/`, `/register/`, `/register-now/`, `/asc2020/`, `/asc-residential-may/`, `/astrospacecamp-kids/`, `/astrospacecamp-junior/`, `/astrospacecamp-senior/`, `/onlinecamp/`, `/onlineclassphil/`, `/junior-space-scientist-program/`, `/2019/11/13/camptix/`
- **2022 (PHP)**: `/index.php`, `/gallery.php`, `/reports.php`, `/jss.php`, `/signup.php`, `/schedule.php?program=L1online|L1Residential|L2Online`
- **2023 to 2025 (static HTML/Bootstrap)**: `/bangalore`, `/residential`, `/international` (`.html`), `/virtualcamp`, `/jss`, `/contactus`, `/previous.html`, `/thankyou`, `/register-now/{index,bangalore,residential,international,jss,virtualcamp,contactus}.html`
- Past PDFs (now 404 on live): `/assets/report/AstroSpaceCamp2018-Report.pdf`, `/assets/report/Astro-Space-Camp-2019-REPORT-compressed.pdf`, `/assets/report/WINTER-SPACE-CAMP.pdf`
- A past asset hints at a press mention: `assets/img/TOP 10 SUMMER CAMPS IN INDIA.webp` (2024).
- Implied past programme lines no longer on the site: Bangalore camp, International camp, Virtual/Online camp, Junior Space Scientist (JSS) programme, Kids/Junior/Senior tracks, Winter Space Camp, Scholarships.
