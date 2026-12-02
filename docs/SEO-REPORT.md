# VashaSpace SEO implementation report

## Architecture and publication modes

Vite builds the client and a React DOM server bundle. `renderToPipeableStream` waits for route content and emits actual HTML files at each public URL. React Router uses clean BrowserRouter paths. Public HTML is readable without JavaScript; interactive discovery and portals use client-rendered shells. Public pages hydrate when there is no persisted local inventory; existing prototype state uses a client render to avoid hydrating server records against different device-local records. Old hash bookmarks are migrated to clean paths. The output includes a real custom 404 page.

- `pnpm build`: 53 HTML routes plus nine canonical neighbourhood aliases. All pages noindex, zero sitemap URLs, fictional sample rentals available for the demonstration.
- `pnpm build:release`: 29 HTML routes plus nine aliases with the current empty real inventory. Exactly 24 informational pages are indexable: homepage, six rental categories, nine neighbourhoods, seven guides and the guide index. No fictional property files, offers or property sitemap entries are published in this mode.
- Portals, map/filter combinations, unknown routes, drafts and fictional property pages remain noindex. Crawlers may fetch these pages to see their noindex directive. Robots.txt is not authorization.

The confirmed canonical origin is `https://vashaspace.co.ke`. Every generated page has a unique title and description, canonical, Open Graph and Twitter metadata. Query combinations are noindex and canonicalize to the clean path. Neighbourhood aliases have canonical destinations and an HTML redirect; GitHub Pages cannot emit custom per-route HTTP 301/410 responses. A future reverse proxy/host should provide HTTP redirects and 410 responses where appropriate.

## Content and geographic accuracy

Six category pages cover houses, bedsitters, one/two/three-bedroom units and affordable apartments. Nine distinct neighbourhood pages cover Kabati, Kayole, Karagita, Kihoto, Mirera, Naivasha Town, South Lake, Kinamba and Maraigushu. The seven initial guides address choosing an area, affordability, viewings, deposits, rental scams, flower-farm commutes and checking vacancy status.

Geographic statements are limited to county/constituency primary references linked on relevant pages. The town reference coordinate comes from Naivasha NG-CDF. Other map centres remain approximate development values and are not used as verified geospatial structured data. No current rent averages, rankings, exact property addresses, guaranteed travel times, reviews or market statistics are invented. Human local editorial review and current real inventory remain commercial launch requirements.

## Structured data

Homepage: Organization and WebSite. Editorial/property pages: BreadcrumbList aligned with visible breadcrumb links. RealEstateListing, Apartment/House/Accommodation, Offer, Place and PostalAddress are emitted only for explicitly real, published, content-reviewed inventory. A monthly KES offer links to its accommodation by @id; occupied units use OutOfStock. No street address, geo coordinate, rating or review is fabricated. Fictional rentals receive no RealEstateListing or Offer schema.

JSON-LD is escaped before HTML insertion. Unit tests validate the listing/offer relationship, price/currency, occupied state, draft/deleted exclusion and script-terminator escaping. The build validator parses every emitted JSON-LD document, checks page metadata, index rules and internal links. These are local structural/contract checks; the live site has not been submitted to Schema.org Validator or Google Rich Results Test, and no rich-result eligibility is promised.

## Inventory rebuild and editorial workflow

`src/data/published-units.json` is the reviewed public snapshot, initially empty. The server build validates all records against `inventory-schema.ts`: stable unique slug/ID, required property data, HTTPS media, explicit non-sample provenance and publication fields. The browser consumes only that build-validated snapshot. A future Supabase export job can replace the JSON file, commit the change and trigger the Pages build. Never export private tenant identities, contact data, precise private addresses or backend credentials.

Availability or price changes require a new snapshot and build. Retain the assigned slug when editing a title; use the old route as a redirect draft if a slug truly must change. Temporarily unavailable published units can keep their explanatory detail pages and accurate unavailable offers. Deleted records are excluded from the build and sitemap; GitHub then returns the custom 404. Publish only the public projection of a record, not a database dump.

The prototype admin **SEO & content** panel edits local drafts for page titles, descriptions, canonical URLs, social images, publication review and noindex settings, plus redirect drafts and a sitemap preview. Export drafts for review. Page overrides can be merged into `src/seo/overrides.json`; new guides/neighbourhood content belongs in `src/seo/content.ts`. The local preview does not deploy anything. Redirect drafts still require reviewed implementation in the route/redirect generator; exporting a draft is not a production redirect change.

## Performance work and measured results

Reference photographs are local AVIF/WebP at 480/800/1200/1800 widths, with responsive picture sources, stable dimensions, priority hero loading and lazy images below the fold. DM Sans and Manrope are bundled variable fonts; Latin font resources are preloaded. Shared CSS is inlined into prerendered HTML to remove a blocking round trip. Maps, charts, galleries, form libraries and animation packages are split by usage. Scroll animation setup waits for scrolling and respects reduced motion. Map/chart chunks remain the largest bundles.

Lighthouse 13.6, Chromium, mobile 390×844, simulated throttling, cold navigation, locally served production release build with gzip text responses and cached-asset response headers:

| Route | Performance | SEO | Accessibility | LCP | CLS | Lab TBT |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| `/` | 97 | 100 | 95 | 2.481 s | 0 | 108.5 ms |
| `/rent/naivasha/two-bedroom/` | 96 | 100 | 100 | 0.968 s | 0 | 225 ms |
| `/guides/what-to-check-before-renting/` | 99 | 100 | 100 | 0.782 s | 0 | 138 ms |

All tested representative release pages met the requested Lighthouse score targets in this run. These are local lab measurements, not live Kenyan network or field guarantees; hosting compression/cache behaviour and real content can change scores. TBT is not INP. Field INP ≤200 ms requires real interaction observations after deployment. Raw HTML/JSON audit outputs are in the ignored `artifacts/lighthouse/` directory and can be recreated with `pnpm seo:audit` while the production static server runs on port 4173.

## Search Console, Bing and monitoring setup after deployment

1. Verify the GitHub domain before routing traffic, then complete the custom-domain/TLS steps in `DEPLOYMENT.md`.
2. In Google Search Console add a **Domain property** for `vashaspace.co.ke`. Copy Google's exact DNS TXT record into the authoritative zone and verify it. The DNS token is supplied by Google; none is invented in the source.
3. Submit `https://vashaspace.co.ke/sitemap.xml` only after deliberately choosing the release indexing mode. Inspect representative URLs for fetched HTML, selected canonical, index status and sitemap discovery. Default prototype builds intentionally have an empty sitemap.
4. In Bing Webmaster Tools, add the same site and use its supplied verification option or its supported Search Console import. Submit the same HTTPS sitemap.
5. Optional GA4: supply the actual public `VITE_GA_MEASUREMENT_ID` as a build setting. Monitoring remains disabled without that ID and visitor consent. The local Account settings/Settings panel exposes the optional consent preference. No analytics ID or verification token is fabricated.
6. `telemetry.ts` can collect LCP/CLS/INP through web-vitals after consent. Public page views exclude portal paths and omit query parameters. Real property enquiries can call `trackPropertyEnquiry` only after a real backend acknowledges success; sample enquiries are explicitly excluded. Names, phone numbers and enquiry text must not be sent to analytics.
7. Review Search Console Performance (queries, clicks, impressions, CTR), indexing and Core Web Vitals; Bing search reports; and consented real enquiry events. Establish a baseline after launch before claiming improvements. No rankings or organic traffic gains have been measured yet.

## Remaining limitations

DNS, certificate issuance, HTTPS redirects and live crawlability are not verified while the custom domain returns NXDOMAIN. Search Console/Bing verification and live structured-data testing need that deployment. Backend auth/RLS, delivery, uploads, media review, realtime vacancy persistence and production analytics configuration remain separate work. No robots directive or client-side role switch secures a portal. All current fictional listings remain excluded from production indexing.
