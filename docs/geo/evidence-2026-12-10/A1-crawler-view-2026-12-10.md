# A1 - Crawler-view audit, live site, 2026-12-10

Method: raw HTML only (`curl`, bot user-agents, zero JavaScript, no browser). 62 requests, one at a time, 1 s apart, on 2026-12-10 about 11:58-12:01 UTC. Raw downloads and logs: `/private/tmp/claude-502/s/444099302939/scratchpad/crawl/` (not committed). Everything downloaded was treated as data. Italian quotes below have their accents stripped (e.g. "e riservata" = "è riservata"); the raw files keep them. Nothing was submitted and no code was changed.

## 1. Is Phase 24 live? NO

| Sign | Phase 24 live would show | Observed live | Verdict |
|---|---|---|---|
| `/guida/glossario-luce-gas` | 200 | **404** (43,985 B, identical md5 to the made-up-path 404 page) | not live |
| Home FAQ `Question` nodes | 17 | **15** | not live |
| Home text "Chi c'è dietro VERSUS" | present | **absent** (0 matches in raw HTML and in JSON-LD; the phrase "Chi c'è dietro:" exists only as a checklist item inside the guide `come-funziona-comparatore-luce-gas`) | not live |
| Sitemap URL count | 9 | **8** (no glossary) | not live |
| Subentro guide title | starts "Subentro gas e luce" | "Subentro luce e gas: quando serve e come si fa \| VERSUS" | not live |
| Guide `age` header | recent build | `age` 2,562,160-2,562,173 s = 29.65 days on the 7 guides, `x-vercel-cache: HIT` (last build about 2026-11-10 = the Phase 23 merge) | consistent with Phase 23 still being the deployed state |
| `llms-full.txt` | glossary included | 0 matches for `glossario-luce-gas`; 7 guides present | not live |

Context from git (read-only): `origin/main` = 9f4bae4 (Phase 23 merge); `dev` is 8 commits ahead (Phase 24, HEAD 6a949ab, 2026-11-23). The live site equals the Phase 23 state.

## 2. Comparison with the 2026-11-10 baseline (docs/HANDOFF.md, "Live crawler view", two entries)

| Item | Baseline 2026-11-10 | Now 2026-12-10 | Change |
|---|---|---|---|
| Home raw size | 154.8 KB; bingbot copy 73 B smaller | 154,886 B; bingbot 154,813 B (73 B smaller) | none |
| Home brotli | 18.0 KB | 18,039 B | none |
| Home FAQ `Question` nodes | 15 | 15 | none |
| Home title / og:site_name | unchanged / "VERSUS - comparatore luce e gas" | same | none |
| Home `dateModified` (JSON-LD) | 2026-11-10 | **2026-12-10** | changed (see A2) |
| `sameAs` | none | none | none |
| Links to `/offerte*` from home and guides | 0 | 0 | none |
| Guides: intro link to `/` with brand phrase, 0 `/offerte*` links, 7 guide links, `isPartOf` | present | present (5 links to `/` per guide, 7 distinct guide links incl. self = 6 others) | none |
| Guide dates | unchanged | datePublished 2026-11-05/07/10, dateModified 2026-11-07 (x6), 2026-11-10 (x1) | none |
| Sitemap | 8 URLs, home 2026-11-10 | 8 URLs, home 2026-11-10 | none |
| `llms.txt` "Ultimo aggiornamento" | 2026-11-10 | 2026-11-10 | none |
| `/llms-full.txt` | 200, 64.6 KB | 200, 64,633 B | none |
| 404 page | 404, "Pagina non trovata \| VERSUS", noindex | same; two robots meta tags (see A5) | none |
| 4 offers pages | `noindex, follow` | `noindex, follow` | none |
| Home cache | `no-store` | `private, no-cache, no-store` | none |
| `come-funziona` guide size | 90.9 KB (T22.7 entry, before Phase 23 merge) | 114,375 B | +23.5 KB, not explained by the two entries (see A8) |
| Redirects | www, http, vercel.app 308 to apex | same (single 308 hop each) | none |
| IndexNow key file | 200, 32 B | 200, 32 B, body equals repo file and file name | none |

Net: no regression and no Phase 24 change. The only drift is the home `dateModified`.

## 3. Per-page raw numbers (Googlebot copy; bytes identical for GPTBot and Chrome wherever the column says yes)

| URL | status | bytes (Googlebot) | same bytes GPTBot+Chrome | title (chars) | desc chars | canonical | meta robots | X-Robots-Tag | H1 | html lang | hreflang |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `/` | 200 | 154886 | yes | Comparatore luce e gas: confronta le offerte gratis | VERSUS (60) | 145 | `/` | none | none | Comparatore luce e gas | it | 0 |
| `/guida/cambio-fornitore-luce-gas` | 200 | 109124 | yes | Cambio fornitore luce e gas: come funziona | VERSUS (51) | 142 | `/guida/cambio-fornitore-luce-gas` | none | none | Cambio fornitore di luce e gas: come funziona | it | 0 |
| `/guida/voltura-luce-gas` | 200 | 110251 | yes | Voltura luce e gas: cos'è, documenti e tempi | VERSUS (53) | 138 | `/guida/voltura-luce-gas` | none | none | Voltura di luce e gas: cos'è e come si fa | it | 0 |
| `/guida/subentro-luce-gas` | 200 | 108056 | yes | Subentro luce e gas: quando serve e come si fa | VERSUS (55) | 135 | `/guida/subentro-luce-gas` | none | none | Subentro di luce e gas: quando serve | it | 0 |
| `/guida/primo-allaccio-luce-gas` | 200 | 109451 | yes | Primo allaccio luce e gas: cos'è e come funziona | VERSUS (57) | 127 | `/guida/primo-allaccio-luce-gas` | none | none | Primo allaccio di luce e gas: allacciamento e attivazione | it | 0 |
| `/guida/come-scegliere-offerta-luce-gas` | 200 | 113330 | yes | Come scegliere un'offerta luce e gas: guida | VERSUS (52) | 156 | `/guida/come-scegliere-offerta-luce-gas` | none | none | Come scegliere un'offerta luce e gas | it | 0 |
| `/guida/fine-tutela-mercato-libero` | 200 | 108341 | yes | Fine della tutela e mercato libero: cosa cambia | VERSUS (56) | 160 | `/guida/fine-tutela-mercato-libero` | none | none | Fine della tutela e passaggio al mercato libero | it | 0 |
| `/guida/come-funziona-comparatore-luce-gas` | 200 | 114375 | yes | Come funziona un comparatore luce e gas | VERSUS (48) | 148 | `/guida/come-funziona-comparatore-luce-gas` | none | none | Come funziona un comparatore luce e gas | it | 0 |
| `/offerte-luce-gas` | 200 | 235551 | yes | Offerte luce e gas per casa e partita IVA: prezzi | VERSUS (58) | 144 | `none` | noindex, follow | none | Offerte luce e gas | it | 0 |
| `/offerte-luce` | 200 | 170834 | yes | Offerte luce per casa e partita IVA: prezzi | VERSUS (52) | 145 | `none` | noindex, follow | none | Offerte luce per casa e partita IVA | it | 0 |
| `/offerte-gas` | 200 | 166553 | yes | Offerte gas per casa e partita IVA: prezzi | VERSUS (51) | 149 | `none` | noindex, follow | none | Offerte gas per casa e partita IVA | it | 0 |
| `/offerte-luce-gas-partita-iva` | 200 | 158018 | yes | Offerte luce e gas per partita IVA | VERSUS (43) | 143 | `none` | noindex, follow | none | Offerte luce e gas per partita IVA | it | 0 |
| `/offerte` | 200 | 99417 | n/a (1 UA) | Le tue offerte — VERSUS (23) | 63 | `none` | noindex, nofollow | none | none | it | 0 |
| `/grazie` | 200 | 48670 | n/a (1 UA) | VERSUS — comparatore luce e gas (31) | 94 | `none` | noindex, nofollow | none | none | it | 0 |
| `/privacy` | 200 | 80562 | n/a (1 UA) | Informativa sulla privacy | VERSUS (34) | 146 | `none` | noindex, nofollow | none | Informativa sulla privacy | it | 0 |
| `/attivazione` | 200 | 62269 | n/a (1 UA) | Attiva la tua offerta — VERSUS (30) | 94 | `none` | noindex, nofollow | none | Attiva la tua offerta | it | 0 |
| `/questa-pagina-non-esiste-xyz` | 404 | 43985 | n/a (1 UA) | Pagina non trovata | VERSUS (27) | 94 | `none` | noindex; noindex, nofollow | none | Pagina non trovata | it | 0 |

Home across all 7 UAs (Googlebot, bingbot, GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot, Chrome): status 200 x7; bytes 154,886 for 6 UAs and 154,813 for bingbot (md5 9b8f5d1b vs 1550c939). The 73 B difference is two React streaming markers (`<!--$--><!--/$-->`) plus the flight payload; visible text is identical across the 7 UAs (checked as normalised text). Home TTFB, 3 samples (Googlebot): 0.609 s, 0.308 s, 0.436 s; the other 6 UAs 0.248-0.348 s. All home responses `x-vercel-cache: MISS`.

### JSON-LD, dates, images, links

| URL | JSON-LD node types (unique) | FAQ Question nodes | datePublished | dateModified | sameAs/rating | `<img>` (src+alt / empty alt) | links to /offerte* | links to `/` | links to other guides |
|---|---|---|---|---|---|---|---|---|---|
| `/` | Country, FAQPage, ImageObject, Organization, PostalAddress, Question, Service, WebPage, WebSite | 15 | - | 2026-12-10 | 0/0 | 15 total, 15 ok, 0 empty alt, 0 no src | 0 | 0 | 7 |
| `/guida/cambio-fornitore-luce-gas` | Article, BreadcrumbList, FAQPage, Organization, Question | 5 | 2026-11-05 | 2026-11-07 | 0/0 | 0 total, 0 ok, 0 empty alt, 0 no src | 0 | 5 | 6 |
| `/guida/voltura-luce-gas` | Article, BreadcrumbList, FAQPage, Organization, Question | 5 | 2026-11-05 | 2026-11-07 | 0/0 | 0 total, 0 ok, 0 empty alt, 0 no src | 0 | 5 | 6 |
| `/guida/subentro-luce-gas` | Article, BreadcrumbList, FAQPage, Organization, Question | 5 | 2026-11-05 | 2026-11-07 | 0/0 | 0 total, 0 ok, 0 empty alt, 0 no src | 0 | 5 | 6 |
| `/guida/primo-allaccio-luce-gas` | Article, BreadcrumbList, FAQPage, Organization, Question | 5 | 2026-11-05 | 2026-11-07 | 0/0 | 0 total, 0 ok, 0 empty alt, 0 no src | 0 | 5 | 6 |
| `/guida/come-scegliere-offerta-luce-gas` | Article, BreadcrumbList, FAQPage, Organization, Question | 4 | 2026-11-07 | 2026-11-07 | 0/0 | 0 total, 0 ok, 0 empty alt, 0 no src | 0 | 5 | 6 |
| `/guida/fine-tutela-mercato-libero` | Article, BreadcrumbList, FAQPage, Organization, Question | 5 | 2026-11-07 | 2026-11-07 | 0/0 | 0 total, 0 ok, 0 empty alt, 0 no src | 0 | 5 | 6 |
| `/guida/come-funziona-comparatore-luce-gas` | Article, BreadcrumbList, FAQPage, Organization, Question | 6 | 2026-11-10 | 2026-11-10 | 0/0 | 0 total, 0 ok, 0 empty alt, 0 no src | 0 | 5 | 6 |
| `/offerte-luce-gas` | BreadcrumbList, FAQPage, ItemList, Offer, Organization, Question, UnitPriceSpecification, WebPage, WebSite | 5 | - | 2026-11-07 | 0/0 | 32 total, 0 ok, 32 empty alt, 0 no src | 3 | 4 | 7 |
| `/offerte-luce` | BreadcrumbList, FAQPage, ItemList, Offer, Organization, Question, UnitPriceSpecification, WebPage, WebSite | 5 | - | 2026-11-07 | 0/0 | 16 total, 0 ok, 16 empty alt, 0 no src | 3 | 4 | 7 |
| `/offerte-gas` | BreadcrumbList, FAQPage, ItemList, Offer, Organization, Question, UnitPriceSpecification, WebPage, WebSite | 5 | - | 2026-11-07 | 0/0 | 16 total, 0 ok, 16 empty alt, 0 no src | 3 | 4 | 7 |
| `/offerte-luce-gas-partita-iva` | BreadcrumbList, FAQPage, ItemList, Offer, Organization, Question, UnitPriceSpecification, WebPage, WebSite | 5 | - | 2026-11-07 | 0/0 | 14 total, 0 ok, 14 empty alt, 0 no src | 3 | 4 | 7 |
| `/offerte` | none | 0 | - | - | 0/0 | 0 total, 0 ok, 0 empty alt, 0 no src | 0 | 1 | 7 |
| `/grazie` | none | 0 | - | - | 0/0 | 0 total, 0 ok, 0 empty alt, 0 no src | 0 | 0 | 7 |
| `/privacy` | none | 0 | - | - | 0/0 | 0 total, 0 ok, 0 empty alt, 0 no src | 0 | 3 | 7 |
| `/attivazione` | none | 0 | - | - | 0/0 | 0 total, 0 ok, 0 empty alt, 0 no src | 0 | 1 | 7 |
| `/questa-pagina-non-esiste-xyz` | none | 0 | - | - | 0/0 | 0 total, 0 ok, 0 empty alt, 0 no src | 0 | 2 | 7 |

Notes: guides have 0 `<img>` (nothing to alt-check). Home has 15 `<img>`, all with real `src` (`/logos/black/*.svg`) and non-empty `alt`. The 4 offers pages have 32/16/16/14 supplier-logo images, every one with `alt=""` (noindex pages). Every guide has 5 links to `/` (anchor texts: "Versus Comparatore luce e gas", "Home", "VERSUS, comparatore luce e gas", 2 x "Confronta le offerte") and 6 links to the other guides plus a self link. Home has 9 `<a>` in total: 7 guides + 2 others; 0 to `/offerte*`.

### Social cards

| URL | og:title | og:description | og:image | og:site_name | twitter:card |
|---|---|---|---|---|---|
| `/` | yes | yes | /opengraph-image | VERSUS — comparatore luce e gas | summary_large_image |
| `/guida/cambio-fornitore-luce-gas` | yes | yes | /opengraph-image | VERSUS — comparatore luce e gas | summary_large_image |
| `/guida/voltura-luce-gas` | yes | yes | /opengraph-image | VERSUS — comparatore luce e gas | summary_large_image |
| `/guida/subentro-luce-gas` | yes | yes | /opengraph-image | VERSUS — comparatore luce e gas | summary_large_image |
| `/guida/primo-allaccio-luce-gas` | yes | yes | /opengraph-image | VERSUS — comparatore luce e gas | summary_large_image |
| `/guida/come-scegliere-offerta-luce-gas` | yes | yes | /opengraph-image | VERSUS — comparatore luce e gas | summary_large_image |
| `/guida/fine-tutela-mercato-libero` | yes | yes | /opengraph-image | VERSUS — comparatore luce e gas | summary_large_image |
| `/guida/come-funziona-comparatore-luce-gas` | yes | yes | /opengraph-image | VERSUS — comparatore luce e gas | summary_large_image |
| `/offerte-luce-gas` | yes | yes | /opengraph-image | VERSUS — comparatore luce e gas | summary_large_image |
| `/offerte-luce` | yes | yes | /opengraph-image | VERSUS — comparatore luce e gas | summary_large_image |
| `/offerte-gas` | yes | yes | /opengraph-image | VERSUS — comparatore luce e gas | summary_large_image |
| `/offerte-luce-gas-partita-iva` | yes | yes | /opengraph-image | VERSUS — comparatore luce e gas | summary_large_image |
| `/offerte` | yes | yes | /opengraph-image?18ad740959435db5 | VERSUS — comparatore luce e gas | summary_large_image |
| `/grazie` | yes | yes | /opengraph-image?18ad740959435db5 | VERSUS — comparatore luce e gas | summary_large_image |
| `/privacy` | yes | yes | /opengraph-image?18ad740959435db5 | VERSUS — comparatore luce e gas | summary_large_image |
| `/attivazione` | yes | yes | /opengraph-image?18ad740959435db5 | VERSUS — comparatore luce e gas | summary_large_image |
| `/questa-pagina-non-esiste-xyz` | yes | yes | /opengraph-image?18ad740959435db5 | VERSUS — comparatore luce e gas | summary_large_image |

`og:image` `https://versuscomparatorelucegas.it/opengraph-image` returns 200, `image/png`, 30,521 B, PNG 1200x630; the `?18ad740959435db5` variant used on utility pages and the 404 also returns 200 `image/png`. Every page uses the same site-wide image. `twitter:image:alt`, width and height are present on the home.

### Response headers

| URL | cache-control | x-vercel-cache | age (s) | HSTS | CSP | X-Content-Type-Options | X-Frame-Options | Referrer-Policy | Permissions-Policy |
|---|---|---|---|---|---|---|---|---|---|
| `/` | private, no-cache, no-store, max-age=0, must-revalidate | MISS | 0 | max-age=63072000 | absent | absent | absent | absent | absent |
| `/guida/cambio-fornitore-luce-gas` | public, max-age=0, must-revalidate | HIT | 2562160 | max-age=63072000 | absent | absent | absent | absent | absent |
| `/guida/voltura-luce-gas` | public, max-age=0, must-revalidate | HIT | 2562162 | max-age=63072000 | absent | absent | absent | absent | absent |
| `/guida/subentro-luce-gas` | public, max-age=0, must-revalidate | HIT | 2562164 | max-age=63072000 | absent | absent | absent | absent | absent |
| `/guida/primo-allaccio-luce-gas` | public, max-age=0, must-revalidate | HIT | 2562166 | max-age=63072000 | absent | absent | absent | absent | absent |
| `/guida/come-scegliere-offerta-luce-gas` | public, max-age=0, must-revalidate | HIT | 2562168 | max-age=63072000 | absent | absent | absent | absent | absent |
| `/guida/fine-tutela-mercato-libero` | public, max-age=0, must-revalidate | HIT | 2562170 | max-age=63072000 | absent | absent | absent | absent | absent |
| `/guida/come-funziona-comparatore-luce-gas` | public, max-age=0, must-revalidate | HIT | 2562173 | max-age=63072000 | absent | absent | absent | absent | absent |
| `/offerte-luce-gas` | private, no-cache, no-store, max-age=0, must-revalidate | MISS | 0 | max-age=63072000 | absent | absent | absent | absent | absent |
| `/offerte-luce` | private, no-cache, no-store, max-age=0, must-revalidate | MISS | 0 | max-age=63072000 | absent | absent | absent | absent | absent |
| `/offerte-gas` | private, no-cache, no-store, max-age=0, must-revalidate | MISS | 0 | max-age=63072000 | absent | absent | absent | absent | absent |
| `/offerte-luce-gas-partita-iva` | private, no-cache, no-store, max-age=0, must-revalidate | MISS | 0 | max-age=63072000 | absent | absent | absent | absent | absent |
| `/offerte` | private, no-cache, no-store, max-age=0, must-revalidate | MISS | 0 | max-age=63072000 | absent | absent | absent | absent | absent |
| `/grazie` | private, no-cache, no-store, max-age=0, must-revalidate | MISS | 0 | max-age=63072000 | absent | absent | absent | absent | absent |
| `/privacy` | public, max-age=0, must-revalidate | HIT | 2528854 | max-age=63072000 | absent | absent | absent | absent | absent |
| `/attivazione` | private, no-cache, no-store, max-age=0, must-revalidate | MISS | 0 | max-age=63072000 | absent | absent | absent | absent | absent |
| `/questa-pagina-non-esiste-xyz` | public, max-age=0, must-revalidate | HIT | 65 | max-age=63072000 | absent | absent | absent | absent | absent |

Across all 58 header files: `content-security-policy`, `x-content-type-options`, `x-frame-options`, `referrer-policy`, `permissions-policy`, `x-robots-tag` are present in 0. HSTS is `max-age=63072000` without `includeSubDomains` or `preload`.

Redirects (one request each, no follow): `http://versuscomparatorelucegas.it/` 308 to `https://versuscomparatorelucegas.it/`; `https://www.versuscomparatorelucegas.it/` 308 to the apex; `https://versus-comparatore.vercel.app/` 308 to the apex.

## 4. Raw-HTML content check (no JS needed)

| Check | Result |
|---|---|
| Home H1 and first paragraph in raw HTML | yes: H1 "Comparatore luce e gas"; first `<p>` "Rispondi a poche domande: ti mostriamo le offerte piu convenienti per la tua casa o la tua attivita." |
| Home explainer | present at char 5,117 of the visible text, opens "VERSUS e un comparatore luce e gas per la casa e per la partita IVA." |
| Home FAQ answers in visible HTML | 15 of 15 (first 50 chars of each JSON-LD answer found in visible text) |
| Guide FAQ answers in visible HTML | 5/5, 5/5, 5/5, 5/5, 4/4, 5/5, 6/6 (cambio, voltura, subentro, primo allaccio, scegliere, fine tutela, come funziona) |
| JS-only content / animated counters | none: the only digits in the home visible text are the step numbers 1-3, "100%", dates, address, P.IVA, REA, capital; no "0" counter |
| Guide first paragraph | answer-first in all 7 (e.g. fine tutela: "Per la luce, dal 1 luglio 2024 la maggior tutela e riservata ai clienti vulnerabili.") |
| Script weight | home 98.8 KB of 154.6 KB is `<script>` (flight payload); visible text 9,586 chars |

## 5. Site files

**robots.txt** (200, 114 B, `text/plain`), full text:
```
User-Agent: *
Allow: /
Disallow: /admin
Disallow: /api/

Sitemap: https://versuscomparatorelucegas.it/sitemap.xml
```
No per-bot rules: Googlebot, bingbot, GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot are all allowed (none blocked). One `Sitemap:` line, absolute URL.

**sitemap.xml** (200, 1,052 B, `application/xml`): 8 URLs, each with `lastmod`:

| URL | lastmod | days old on 2026-12-10 |
|---|---|---|
| `/` | 2026-11-10 | 30 |
| `/guida/cambio-fornitore-luce-gas` | 2026-11-07 | 33 |
| `/guida/voltura-luce-gas` | 2026-11-07 | 33 |
| `/guida/subentro-luce-gas` | 2026-11-07 | 33 |
| `/guida/primo-allaccio-luce-gas` | 2026-11-07 | 33 |
| `/guida/come-scegliere-offerta-luce-gas` | 2026-11-07 | 33 |
| `/guida/fine-tutela-mercato-libero` | 2026-11-07 | 33 |
| `/guida/come-funziona-comparatore-luce-gas` | 2026-11-10 | 30 |

No noindex URL in the sitemap; no glossary URL.

**llms.txt** (200, 2,787 B, TTFB 1.58 s on the single sample): "Ultimo aggiornamento: 2026-11-10". Pages listed (13): home, the 4 offers pages (noindex on site), the 7 guides, `/privacy`; plus the link to `llms-full.txt`. No glossary. Supplier list: Enel Energia, Edison Energia, A2A Energia, Iren, Sentra Energia, Estra Energia, Enegan, Asti Energy, Onda Piu (9). Owner block: KEHILA S.r.l.s., Via Umberto 326 B, 95055 San Pietro Clarenza (CT), P.IVA 06237360877, REA CT-481759, info@versuscomparatorelucegas.it.

**llms-full.txt** (200, 64,633 B): contains all 7 live guides (each path appears 2 times) and the 15 home FAQ; 0 phone numbers; owner data present (P.IVA x2, REA x1, address x2, email x1). No glossary.

**IndexNow key file** `/13c9ca36d41ae0f71e7b908d4a06848e.txt`: 200, 32 B, `text/plain`, body equals the repo file.

## 6. Consistency checks

| Check | Result |
|---|---|
| Footer on home and guides vs `docs/geo/canonical-facts.md` | identical: KEHILA S.r.l.s., Via Umberto 326 B, 95055 San Pietro Clarenza (CT), P.IVA 06237360877, REA CT-481759, info@versuscomparatorelucegas.it. Extra footer facts not in canonical-facts: "Registro imprese CCIAA Sud Est Sicilia n. 06237360877", "Capitale sociale versato EUR 1.500,00", "Socio unico" (from `company.ts`; canonical-facts has the CCIAA in the P.IVA row only) |
| Home Organization JSON-LD | name VERSUS, legalName KEHILA S.r.l.s., address, email, vatID: match canonical-facts; no `telephone`, no `sameAs`, no rating/review nodes |
| Phone number on home and guides | none: 0 `tel:`, 0 `+39`; the only numeric pattern hits are the P.IVA 06237360877 (false positive of the phone regex) |
| Forbidden regex `demo\|numero verde\|\+39\|call center\|richiam` on home + 7 guides | 0 hits in visible text and 0 hits in raw HTML (including the flight payload), all 8 pages |
| Unconfirmed (warning-sign) facts of canonical-facts live | none live: no phone, no `sameAs`/social profiles, no ratings, no fees / 12-month lock claim as a VERSUS fact, no savings claim. The only "12 mesi" strings are ARERA facts in the fine-tutela guide ("durata minima di 12 mesi e nessuna penale") and FAQ text |
| Home logo strip | names 15 suppliers incl. the 6 without active offers (Acea, E.ON, Engie, Hera Comm, Iberdrola, Sorgenia) as `alt` text under "Confrontiamo le offerte di": the known T17.3 decision in canonical-facts; not in schema or `llms.txt` |
| Supplier list vs canonical-facts (2026-11-05) | live offers pages, `llms.txt` and the Offer JSON-LD list 9 sellers incl. **Onda Piu** (Offer nodes: 36 luce+gas, 18 luce, 18 gas, 15 P.IVA) and **no Eni Plenitude**; canonical-facts lists Eni Plenitude and not Onda Piu (the file says to read the list from the DB) |
| Offers pages vs rules | 0 links to `/offerte*` from home and guides; the 4 pages are `noindex, follow`, have no canonical (consistent), are absent from the sitemap, but are listed in `llms.txt` |

## 7. Freshness

Fine-tutela guide (`/guida/fine-tutela-mercato-libero`), JSON-LD `datePublished` 2026-11-07, `dateModified` 2026-11-07, on-page "Ultima verifica delle fonti: 7 novembre 2026". Date sentences in the visible text (listed, not judged):
1. "Per la luce, dal 1 luglio 2024 la maggior tutela e riservata ai clienti vulnerabili."
2. "I clienti non vulnerabili che non avevano scelto il mercato libero sono nel Servizio a Tutele Graduali, che dal 1 aprile 2027 non sara piu disponibile."
3. "Per il gas, dal gennaio 2024 il servizio di tutela e riservato ai clienti vulnerabili."
4. "Le date sono quelle indicate da ARERA a novembre 2026: ricontrollale sul sito di ARERA."
5. "...passati dal 1 luglio 2024 al Servizio a Tutele Graduali, con il venditore assegnato alla loro zona."
6. "Dal 1 aprile 2027 il Servizio a Tutele Graduali non e piu disponibile: resta per i clienti senza venditore."
7. "Secondo ARERA quell'offerta ha durata minima di 12 mesi e nessuna penale per il recesso anticipato, ed e quella con la spesa annua stimata piu bassa tra le offerte che il venditore rende disponibili ai clienti del servizio a dicembre 2026."
8. "A dicembre 2026 il cliente riceve una sintesi dell'offerta; i documenti completi possono arrivare entro il 31 marzo 2027."
9. "I clienti vulnerabili ancora nel Servizio a Tutele Graduali passano dal 1 aprile 2027 al Servizio di Maggior Tutela."
10. "Chi non e stato ancora identificato come vulnerabile puo dichiararlo con un modulo allegato alle bollette da settembre 2026."
11. "Il Servizio a Tutele Graduali ha riguardato le microimprese ... dal 1 aprile 2023, le piccole imprese dal 1 luglio 2024." and "Le liste di questi clienti arrivano fino al 31 marzo 2027."
12. FAQ: "Cosa succede il 1 aprile 2027 se non scelgo un'offerta?"; "...modulo allegato alle bollette da settembre 2026."

Every `dateModified` / `lastmod` / "Ultimo aggiornamento" older than 30 days (cutoff 2026-11-10; 2026-11-10 itself is exactly 30 days and is not listed):
- sitemap `lastmod` 2026-11-07 on 6 guides (cambio, voltura, subentro, primo allaccio, scegliere, fine tutela): 33 days.
- JSON-LD `dateModified` 2026-11-07 on the same 6 guides (datePublished 2026-11-05 on cambio, voltura, subentro, primo allaccio; 2026-11-07 on scegliere and fine tutela): 33 days.
- On-page "Ultima verifica delle fonti: 7 novembre 2026" on the same 6 guides: 33 days.
- JSON-LD `dateModified` 2026-11-07 on the 4 offers pages (noindex; offers are read live, the date is the floor): 33 days.
- At exactly 30 days (not older): sitemap home 2026-11-10, `come-funziona` guide (lastmod, dateModified, "Ultima verifica 10 novembre 2026"), `llms.txt` "Ultimo aggiornamento: 2026-11-10".
- Newer than the sitemap: home JSON-LD `dateModified` 2026-12-10.

## 8. Findings

| id | class | finding | raw-HTML evidence |
|---|---|---|---|
| A1 | leftover (release pending) | Phase 24 is not live: glossary guide 404, 15 FAQ nodes, no "Chi c'e dietro VERSUS" block, sitemap 8 URLs, subentro title unchanged. `dev` is 8 commits ahead of `origin/main`, waiting for Giuseppe's push and merge. Severity medium, on-site (release step). | `/guida/glossario-luce-gas` -> `HTTP/2 404`; home `"@type":"Question"` count 15; sitemap `<loc>` count 8; `<title>Subentro luce e gas: quando serve e come si fa \| VERSUS</title>` |
| A2 | defect (consistency) | Home JSON-LD `dateModified` is 2026-12-10 (WebSite + WebPage nodes) while the sitemap home `lastmod` and `llms.txt` say 2026-11-10. The code takes the later of the content date and the newest active-offer `updated_at` (`home-modified.ts`); the sitemap is served with the older value (probably prerendered at build, an inference, not verified). Search engines get two different freshness dates for the same URL. Low, on-site. | home: `"dateModified":"2026-12-10"`; sitemap: `<loc>https://versuscomparatorelucegas.it/</loc><lastmod>2026-11-10</lastmod>` |
| A3 | defect (known, deferred I6) | No security headers other than HSTS on any of the 58 responses: no CSP, X-Content-Type-Options, X-Frame-Options, Referrer-Policy, Permissions-Policy; HSTS lacks `includeSubDomains`/`preload`. No crawler impact, but trust/security scanners will flag it. Low, on-site. | header files: 0 of 58 contain those five headers; `strict-transport-security: max-age=63072000` |
| A4 | leftover | Six guides carry `dateModified` 2026-11-07 (33 days) and the fine-tutela guide states time-sensitive dates ("A dicembre 2026 il cliente riceve una sintesi...", "documenti completi ... entro il 31 marzo 2027") with "Ultima verifica delle fonti: 7 novembre 2026". The December 2026 events it describes are now current; a re-verification against ARERA would refresh both the text and the date. Medium, on-site (content upkeep). | `Ultima verifica delle fonti: 7 novembre 2026`; JSON-LD `"dateModified":"2026-11-07"` |
| A5 | leftover (minor) | The 404 page emits two robots meta tags (`noindex` and `noindex, nofollow`); harmless, status is correctly 404. Low, on-site. | `<meta name="robots" content="noindex"/>` and `<meta name="robots" content="noindex, nofollow"/>` in the 404 body |
| A6 | leftover (minor) | `llms.txt` is `force-dynamic` and was slow on the single sample (TTFB 1.58 s vs 0.15-0.6 s elsewhere); the home is never edge-cached (`private, no-cache, no-store`, always MISS, TTFB 0.25-0.61 s over 9 samples). Not a defect for crawlers at this traffic. Low, on-site. | `llms ttfb=1.581225`; home `cache-control: private, no-cache, no-store, max-age=0, must-revalidate`, `x-vercel-cache: MISS` |
| A7 | fine | `canonical-facts.md` is out of date on suppliers: live data (offers pages, `llms.txt`, Offer JSON-LD) has Onda Piu and no Eni Plenitude. `llms.txt` matches the live offers, so the doc, not the site, is stale. Low, docs. | `llms.txt`: `- Onda Piu`, no `Plenitude`; offers pages `seller` set = 9 names incl. Onda Piu |
| A8 | fine (info) | `come-funziona` guide grew from 90.9 KB (baseline T22.7 entry) to 114,375 B; 83,974 B of it is `<script>` flight payload, visible text 8,704 chars. Home is byte-identical in size to the baseline. Not judged; noted for the next size check. Low, on-site. | `bytes 114121 script bytes 83974 visible chars 8704`; home `size=154886` |
| A9 | fine | The 4 offers pages are `noindex, follow`, not in the sitemap, not linked from home or guides (0 links), no canonical (consistent). All their logos use `alt=""` (decorative). They are still listed in `llms.txt` "Pagine principali" and interlink each other; acceptable because the pages are public, noted only. | `<meta name="robots" content="noindex, follow"/>`; `links to /offerte*` = 0 on home and 7 guides |
| A10 | fine | Same-bytes check passed: home identical for 6 UAs, bingbot differs by 73 B (streaming markers only, same visible text); all 7 guides and 4 offers pages byte-identical for Googlebot, GPTBot, Chrome. No UA-specific content. | md5 9b8f5d1b (6 UAs) vs 1550c939 (bingbot) |
| A11 | fine | All main text, FAQ answers (home 15/15, guides all) and H1 are in the raw HTML; no JS-only content, no counters; each page has one H1, `lang="it"`, no hreflang, self-canonical on the 8 indexable URLs, correct og/twitter set, og:image 200 `image/png` 1200x630. | `<html lang="it">`, `<link rel="canonical" href=".../guida/...">`, `content-type: image/png` |
| A12 | fine | No phone number, no forbidden wording on home and guides, no `sameAs`, no ratings, company data identical to canonical-facts; redirects (http, www, vercel.app) are single 308 hops to the apex; robots.txt allows every bot and lists the sitemap; IndexNow key file 200. | regex hits 0/0; `HTTP/2 308 ... location: https://versuscomparatorelucegas.it/` |
| A13 | leftover (low) | One shared og:image for every page (home, guides, utility pages), and `/offerte`, `/grazie`, `/privacy`, `/attivazione`, the 404 use the `?18ad740959435db5` variant. Fine for sharing; per-guide images would be an optional improvement. Low, on-site. | `og:image content="https://versuscomparatorelucegas.it/opengraph-image"` on all 8 indexable pages |

## 9. Not checked

- Anything that needs JavaScript or a browser (by design): hydrated UI, forms, the comparison flow.
- Third-party state: Google / Bing index status, Search Console, Bing Webmaster, IndexNow acceptance, off-site mentions (not part of this audit).
- The glossary guide content (404 live): only its absence was verified; its draft is in the repo.
- Image bytes of the 15 home supplier SVG logos (only `src`/`alt` in HTML were checked).
- Per-UA differences for the 7 guides and 4 offers pages beyond Googlebot, GPTBot and Chrome (the task asked for those three only); bingbot, OAI-SearchBot, ClaudeBot, PerplexityBot were fetched for the home only.
- Response headers were read from Googlebot copies; no check of `HEAD`, conditional requests (`If-None-Match`) or compression other than one `br` sample on the home and one guide (18,039 B and 13,415 B).
