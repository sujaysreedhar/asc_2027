# Agent readiness: asc-2027.info-sserd.workers.dev (2026-12-07)

Lighthouse Agentic Browsing: unavailable (PSI HTTP 429 daily quota, mobile and desktop; no API key). No X/N reported.
Agent-UX heuristic: 100/100, complete (1473 a11y nodes, 54 interactive, 0 unnamed; 6 buttons, 99 links, 21 landmarks). Separate from Lighthouse.
Server rendering: pass (2060 words without JS). Agents can read dates (23 Apr-1 May 2027; 25 Jun-3 Jul 2027), fees (Early bird 48,000 INR until 28 Feb / 30 Apr 2027; Regular 50,000 INR), eligibility (Grades 7-12) and the Register (Zoho form) and WhatsApp actions as named links. Note: camp.config.ts says fees null in repo but built HTML shows amounts; confirm which is intended.

## Access policy (robots.txt: `User-agent: * Allow: /`, no named groups)
- Training: allowed by default (no GPTBot/Google-Extended etc. rules, no Content-Signal)
- Search: allowed
- User-triggered: allowed (Claude-User honours robots; ChatGPT-User, Perplexity-User, Google-Agent may not apply it)

## Findings
- P1 Medium: catch-all 200 on unknown paths (/llms.txt, /.well-known/ai-catalog.json, /claude-seo-404-probe all return homepage HTML 200). Lighthouse would count llms-txt and ard-schema as failed. Fix: host config (Cloudflare Workers assets `not_found_handling: "404-page"`) so the built 404.html is served with 404. Applies to staging; confirm on production host.
- P2 Low: .well-known api-catalog, oauth-*, agent-card.json, ucp all soft-404 (same root cause). No action beyond the 404 fix; these files are not needed for a brochure site.
- P2 Info: no WebMCP (draft proposal, checked 2026-09-23); 1 form, unannotated. Opportunity only, not recommended now.
- Info: no Content-Signal (draft, optional; fixes/03-robots.txt). No llms.txt (community spec; optional, fixes/03-llms.txt, file public/llms.txt, only after launch on the real host). No Markdown delivery, no ai-catalog.json (opportunities, not defects).
- Info: robots.txt Sitemap and canonicals point to www.astrospacecamp.com, which still serves the 2026 site; agent-facing URLs in llms.txt should be added only after cutover.

No sandbox warning observed.
