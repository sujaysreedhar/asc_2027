# Astro Space Camp launch action plan

**7 December 2026** · The first two steps directly affect families using the public website.

| When | Owner | Change | Acceptance check |
|---|---|---|---|
| First available release | Registration owner | Replace the live 2026 form destination and align the button label with registration status. | Open the hero and footer actions on mobile. Each opens the 2027 form showing both correct batch choices. |
| At the 2027 launch | Web and hosting owners | Publish the reviewed build and configure real error responses, canonical URLs and legacy redirects. | The homepage shows Bengaluru and 2027 before JS. Day Camp has its own title/H1. Sitemap and robots return 200. A made-up path returns 404. HTTP and apex hosts redirect once to HTTPS www. |
| At the 2027 launch | Web owner | Preserve old homepage fragments and map known legacy pages to their closest equivalent. | Opening each prior bookmark lands at the intended section. A request to a migrated path receives one permanent redirect. |
| Before promoting each batch | Web and programme owners | Add a page per event, confirm times and booking availability, and add the pages to navigation and the sitemap. | Each page has its own canonical, visible date/fee/deadline, correct registration link and exactly one matching Event. Test both public URLs in Google’s Rich Results Test. |
| Before families pay | Programme owner | Publish confirmed lodging, supervision, pickup and refund details, plus the applicable privacy information. | A parent can distinguish the teaching venue from the place their child sleeps and read the relevant terms before leaving for registration. |
| After launch | Content owner | Align title, heading, share preview and organiser announcements. Add Day Camp booking details when confirmed. | Open the page source, social preview and linked organiser listings. Each 2027 listing identifies the same season, programme, venue and registration destination. |
| After launch and again after 30 days | Search Console property owner | Submit the live sitemap, inspect both canonical pages and future event pages, and review mobile performance and search queries. | Record Google-selected canonicals, event validation, soft-404 examples, branded impressions and registration-link clicks if tracking is configured. Compare the same set of URLs at the next review. |

Suggested homepage heading — **Astro Space Camp 2027 in Bengaluru**. Retain the sky sentence immediately below it. Suggested historical anchor mappings include `#schedule` to the itinerary, `#activities` to subjects, `#location` to the venue and `#register` to the batch cards. Choose the closest verified organiser or history section for `#about`. [Report](FULL-AUDIT-REPORT.md) · [Suggested metadata](fixes/metadata.csv)
