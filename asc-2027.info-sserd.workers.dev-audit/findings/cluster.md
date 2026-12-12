# Cluster / Keyword Audit (Audit Mode)

Data: `unmeasured_websearch_fallback`. Volume, difficulty score and position are null (unmeasured). 6 WebSearches; no autocomplete.

## Keyword Opportunity Table
| keyword | cluster | intent | est_difficulty | opportunity | target_url | evidence | action |
|---|---|---|---|---|---|---|---|
| astro space camp | brand | navigational/brand | low | high | / | Name n-gram on site (freq 4); old astrospacecamp.pages.dev and 2022-2025 third-party listings (SlideShare, School NoticeBard, Scholastic World) rank for the brand | Launch on www.astrospacecamp.com and 301 or canonicalise legacy hosts/listings |
| astro space camp 2027 | brand | navigational | low | high | / | On-site n-gram 'space camp 2027'; no 2027 results seen, 2026 and older only | Keep '2027' in title/H1; update listings |
| astro space camp bangalore | brand+local | navigational/local | low | high | / | astrospacecamp.pages.dev/bangalore and Scholastic World list the 2026 Bengaluru edition | Own this query: venue/HSR Layout copy, Event+Place schema |
| space camp for kids in bengaluru | local | commercial | medium | high | / | SERP mixed: SPACE India, planetarium workshops, Astro Space Camp, Mera Events; mostly dated listings | Add 'Bengaluru' to H1/lead, venue section |
| space camp in india for school students | national | commercial | medium | high | / | SERP: Astro Space Camp, Kalpana Chawla Space Academy, IIST@Schools, ISRO YUVIKA, SPACE India | Lead with 'India's longest-running residential space camp' (verify claim); add comparison block |
| residential space camp india grades 7-12 | national | commercial | low | high | / | Exact-audience match to site; SERP has Astro Space Camp (old host), YUVIKA (class 9 only) | Keep grades 7-12 in H1, meta, FAQ |
| summer space camp bangalore 2027 | local+seasonal | commercial | medium | high | / | Bengaluru astronomy camp results are 2024-2026; no 2027 content yet | Add dates + 'summer 2027' once confirmed |
| astronomy camp for school students bangalore | local | commercial | medium | medium | / | IIA RESS (classes 10-11), Jawaharlal Nehru Planetarium, Agastya Astro Space Camp | Add astronomy/night-sky section (exists as H2 topic) |
| rocket workshop for students bangalore | local | commercial | medium | medium | / | Planetarium water-rocket workshop; site has Rockets section | Expand Rockets section with hands-on specifics |
| aeromodelling aircraft camp for students india | topical | commercial | medium | medium | / | Vaayusastra and young-aeronauts camps rank; site has Aircraft section | Surface aircraft activities in a section |
| satellite building workshop for school students india | topical | commercial | medium | medium | / | SPACE India, Space X Camp, Spacenaut listings | Expand Satellites section; add outcomes |
| space camp for kids grades 3-6 bangalore | local | commercial | medium | high | /day-camp/ | Closest rivals: SPACE India (5-14 yrs), Vaayusastra, Fun in Science; /day-camp/ is 101 words, 'to be announced soon' | Fill /day-camp/ (dates, fee, schedule, FAQ) before indexing |
| day camp space science bangalore | local | commercial | medium | high | /day-camp/ | On-site 'day camp' n-gram (freq 4); generic STEM day camps dominate | Add real details; link from home |
| space camp for 9 to 12 year olds india | national | commercial | medium | medium | /day-camp/ | SPACE India age-band camps | Mention age/grade mapping on /day-camp/ |
| space camp fees india | cost | commercial/transactional | low | high | / | No verified fee on any Indian camp SERP; site fees are null in config | Publish fee table or 'fee to be announced' with contact; Offer schema |
| astro space camp registration | brand | transactional | low | high | / | Third-party listings point to old registration; site has WhatsApp +91 9187099707 | Clear registration CTA/steps |
| is residential space camp safe for kids | trust | informational | low | high | / | No independent safety content in SERPs; only organiser claims | Add safety/supervision/medical/parent-contact FAQ (TO CONFIRM facts) |
| space camp vs nasa space camp india | comparison | informational/commercial | low | medium | / | No direct comparison pages found; NASA Space Camp results dominate | FAQ answer: why an India-based camp; no spoke page needed |
| isro yuvika alternative | comparison | informational | low | low | / | YUVIKA is class 9, 2 weeks, ISRO centres; ranks for 'residential space programme India' | FAQ/comparison row; link to official YUVIKA only if desired |
| space camp bengaluru hsr layout | local | navigational/local | low | medium | / | Genex Space venue in HSR Layout; no SERP evidence either way | Add address, map, nearby transport; Google Business Profile (TO CONFIRM) |
| space camp certificate and what students learn | outcomes | informational | low | medium | / | Old site claims certificate; fees include materials | Add outcomes/what's included section |
| space camp for grades 7-12 age eligibility | eligibility | informational | low | medium | / | On-site n-gram 'grades 12' on both pages | Eligibility FAQ; clarify Grades 7-12 vs 3-6 split |

search_volume, difficulty_score, current_position: null for all rows.

## PAA / Question Queries (question-mining fallback; inferred, not live PAA)
| question | intent | funnel | target |
|---|---|---|---|
| How much does a space camp in India cost? | transactional | decision | FAQ on / |
| Which is the best space camp in India for school students? | commercial | consideration | FAQ on / |
| Is a residential space camp safe for my child? | commercial | consideration | FAQ on / |
| What is the age or grade eligibility for Astro Space Camp? | informational | awareness | FAQ on / |
| What will my child learn at a space camp? | informational | awareness | FAQ on / |
| Where is Astro Space Camp 2027 held and how do I reach it? | informational | awareness | FAQ on / |
| What are the 2027 dates and how do I register? | transactional | decision | FAQ on / |
| Is there a space camp for younger kids (grades 3-6)? | commercial | consideration | FAQ on /day-camp/ |
| What should my child pack, and what are the food and accommodation arrangements? | informational | awareness | FAQ on / |
| Do parents get to talk to or visit their child during the camp? | informational | awareness | FAQ on / |
| Is the camp certificate recognised / do students get a certificate? | informational | awareness | FAQ on / |
| Is there a day-camp option so my child does not stay overnight? | commercial | consideration | FAQ on /day-camp/ |

## Competitor Snapshot
Selection: Organic results seen across 6 WebSearch queries (Bengaluru, India-wide, day-camp, cost, comparison); chosen for repeating across queries

- **SPACE India (space-india.com)**: 5-day astronomy camp ages 5-14 in 3 age bands; ISRO-registered claim (unverified); also runs school/RWA formats; multiple landing pages by programme
- **Agastya International Foundation Astro Space Camp (older edition, hosted on astrospacecamp.pages.dev and third-party listings)**: Same brand lineage as this site (2017+ SSERD). Old host and 2022-2025 listings still rank: duplicate-brand risk; separate /bangalore and /residential pages
- **Jawaharlal Nehru Planetarium (BASE) and IIA RESS**: Local, low-cost, short non-residential workshops for grades 3-11; strong news coverage; not a 9-day residential offer

Dimensions: landing pages: rivals have programme/age-specific pages; target has 2; depth: target home ~2,050 words, day-camp 101 words; proof: rivals cite ISRO registration/ press; target has videos and 2017+ history (verify); pricing clarity: none of the rivals show verified fees; target fees null; schema: target has Event/Offer/FAQPage/VideoObject JSON-LD (per context); rivals unknown/unmeasured; tools/assets: target has video; none observed with parent guide

## Content Gap Matrix
| topic | gap_type | funnel | why | format | priority | effort |
|---|---|---|---|---|---|---|
| Fees, what's included, payment/registration steps | commercial | decision | 'space camp fees india' and registration intent unanswered by every SERP result seen; config fees are null | section + Offer schema on / | High | Low |
| Parent safety, supervision, medical and communication policy | trust/informational | consideration | Only organiser claims in SERPs; parents of grades 7-12 residential campers need reassurance | FAQ block + section on / | High | Low |
| /day-camp/ real content (dates, fee, schedule, age, FAQ) | commercial | consideration | 101 words, TBA placeholder; thin page risks being soft/low value | expand page or noindex until ready | High | Medium |
| 2027 dates, timing and Bengaluru location (HSR Layout) near-term answer | local | decision | All Bengaluru results are 2024-2026 | hero/summary block + Event schema | High | Low |
| Why this camp vs NASA Space Camp, ISRO YUVIKA, planetarium workshops | comparison | consideration | No comparison content in SERPs; owns the evaluation moment | comparison table in FAQ | Medium | Low |
| Daily schedule / sample day and learning outcomes (aircraft, rockets, satellites, astronomy) | informational | consideration | Topical matches for rocket, satellite, aeromodelling workshop queries | schedule section on / | Medium | Medium |
| Alumni/2026 photo gallery and testimonials | proof | consideration | Repo has 2026 gallery; trust signal over thin rivals | section (verify consent) | Medium | Low |
| Legacy hosts (pages.dev, old 2026 www site) duplicate brand | technical/brand | awareness | Old edition outranks for brand until cutover | 301/canonical at launch | High | Low |

## Hub-and-spoke verdict
Not warranted. Two pages, ~2,150 words total, one real topic. Keywords share a single intent set (residential space camp for grades 7-12 in Bengaluru), and SERP competitors are programme pages, not blog/cluster content. Hub-and-spoke would create thin or cannibalising pages.

- Before launch: Do not add pages. Strengthen / with sections (fees, safety, schedule, comparison, location) and FAQ; either complete /day-camp/ or keep it noindex/out of sitemap until details exist.
- After launch: Keep 2 core pages. Optionally add 2-3 evidence pages only once real content exists: /2026-camp-gallery or recap, /parents (safety, packing, logistics), /faq. Only build a blog cluster if the team will publish regularly. Cannibalisation: none between / and /day-camp/ if grades 3-6 vs 7-12 are kept distinct.
