# Cloudflare host configuration (not in the repo)

The repo has no `wrangler.*` or `_redirects` file, so these settings live in the Cloudflare dashboard (or in a
wrangler config you keep elsewhere). Do them in this order. Test each one on the workers.dev staging host first
where possible.

## 1. Serve real 404s (Critical before launch)

**Now:** every unknown path (`/anything`, `/llms.txt`, `/sitemap_index.xml`, `/404`) returns **200 with the
homepage**. That is a soft 404: search engines can index endless copies of the homepage, and tools that probe
for files see the homepage instead.

**Fix:** in the Worker's static-assets settings set

```toml
# wrangler.toml (or the equivalent dashboard setting)
[assets]
directory = "./dist"
not_found_handling = "404-page"   # currently behaves like "single-page-application"
```

The build already produces `dist/404.html` (with `noindex`), so it will be served with status 404.

**Verify:**

```bash
curl -s -o /dev/null -w "%{http_code}\n" https://asc-2027.info-sserd.workers.dev/this-does-not-exist   # expect 404
curl -s -o /dev/null -w "%{http_code}\n" https://asc-2027.info-sserd.workers.dev/day-camp/             # expect 200
```

## 2. Keep the staging host out of search (High, now)

The workers.dev host is fully indexable (no noindex, robots allows all). Its canonical points at
www.astrospacecamp.com, which still shows the 2026 site, so Google may ignore the canonical and index staging.

- **Before launch:** Workers & Pages > your Worker > Settings > Domains & Routes > workers.dev >
  enable **Cloudflare Access** (one click; lets only your team in). Do **not** add `noindex` to
  `public/_headers`: that file also ships to production.
- **After launch:** set `workers_dev = false` (or keep Access on) so only www.astrospacecamp.com serves the site.

## 3. Redirect the legacy pages.dev host (High, at launch)

`https://astrospacecamp.pages.dev/` serves the **2025** site ("AstroSpaceCamp 2025 - Best International Space and
STEM summer Camp In India"), with no canonical and no noindex, and it ranks for brand and Bengaluru searches
(including `/bangalore` and `/residential`). AI assistants cite it with the old Kuppam/Agastya facts.

**Fix (account-level Bulk Redirects):** Rules > Bulk Redirects > create a list with one entry

| Source | Target | Status | Options |
|---|---|---|---|
| `astrospacecamp.pages.dev` | `https://www.astrospacecamp.com/` | 301 | Include subdomains: on (catches preview aliases); Subpath matching: **off** (the old `/bangalore`, `/residential` pages have no 2027 equivalent, so send them to the homepage); Preserve query string: off |

Then enable the list with a Bulk Redirect rule. TO CONFIRM: you have access to the Cloudflare account that owns
the `astrospacecamp` Pages project.

**Verify:** `curl -sI https://astrospacecamp.pages.dev/bangalore` → `301` with `location: https://www.astrospacecamp.com/`.

## 4. Cut over www.astrospacecamp.com (launch day)

1. Point the `www.astrospacecamp.com` custom domain at the 2027 Worker (remove it from the 2026 project).
2. Keep `astrospacecamp.com` → `https://www.astrospacecamp.com/` as a **301** (it is today) and
   **Always Use HTTPS** on.
3. Check `https://www.astrospacecamp.com/sitemap.xml` returns 200 `application/xml` (it 404s today).
4. Old 2026 URLs: the 2026 site is a single-page app shell, so it has almost no separate URLs. Before cutover,
   check Search Console > Pages (Indexed) for any other old paths and add a 301 for each one that has no 2027
   equivalent (to `/`).
5. Turn on **HSTS** for the zone once https works everywhere.
6. Check Security > Bots / AI Crawl Control: make sure Googlebot, Bingbot and the AI search crawlers you want
   (OAI-SearchBot, PerplexityBot, Claude-SearchBot) are not blocked on the production zone.

## 5. Optional: permanent redirects for slash-less URLs (Low)

`/day-camp` and `/index.html` answer with **307** (temporary). Internal links already use `/day-camp/`, so the
impact is small. If you want 301s, add `public/_redirects`:

```
/day-camp   /day-camp/   301
/index.html /            301
```

Test on staging first and confirm `/` and `/day-camp/` still return 200 (no redirect loop).

## 6. After launch

- Add and verify `https://www.astrospacecamp.com/` in **Google Search Console** and **Bing Webmaster Tools**,
  submit the sitemap, and request indexing for `/`.
- Optional: enable Cloudflare **Crawler Hints / IndexNow** so Bing and others hear about changes quickly.
