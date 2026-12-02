# VashaSpace

Current deployment status: the approved GitHub Pages workflow succeeded, and Truehost web/ownership records are saved. Public access and free HTTPS are blocked by Truehost registrar nameserver errors and NXDOMAIN. See [the deployment checkpoint](docs/VALIDATION.md) for observed results and the exact provider action. Earlier preparation instructions below remain a reference.

**Find your next space.** A Naivasha-focused property discovery prototype with a map-first interface, shared local portals, and prerendered public SEO pages.

## Run

Node.js 24 and pnpm 11.25.0:

```powershell
cd C:\Users\S3PH\Documents\ChatGPT\vasha-spac3
pnpm install --frozen-lockfile
pnpm dev
```

Open http://localhost:5173. Clean routes include `/explore/`, `/tenant/`, `/landlord/`, `/admin/`, `/rent/naivasha/`, `/neighbourhoods/kabati/` and `/guides/`. Old hash bookmarks migrate to clean paths.

```sh
pnpm lint
pnpm test
pnpm security:check
pnpm audit --audit-level=high
pnpm build
pnpm seo:validate
pnpm exec playwright install chromium
pnpm test:e2e
pnpm serve:static       # built HTML on http://127.0.0.1:4173
pnpm seo:audit          # requires the static server above
```

Playwright starts/reuses the development server. If an interrupted Vite process leaves a stale command lock, confirm no other task needs that server, then use `pnpm dev --bypass-lock` rather than killing an unrelated process.

## Publication modes

- `pnpm build`: safe sample demonstration. All pages noindex; fictional properties remain clearly labelled; sitemap empty.
- `pnpm build:release`: indexable informational pages and real reviewed inventory only. The current real snapshot is empty, so there are 24 indexable information URLs and no real property offers. No fictional listings are indexed.

The confirmed canonical origin is `https://vashaspace.co.ke`. Root-domain deployment uses Vite base `/`. A non-domain repository preview needs `VITE_BASE_PATH=/vashaspace/` at build time. Public pages have actual HTML entry points; private prototypes have noindex shells and the 404 fallback. No paid runtime, API key or server is required for the demonstration.

## Architecture

- `src/models`: units/buildings, availability history, users/roles, media, appointments, verification and audit contracts.
- `src/data`: clearly fictional seed inventory, empty reviewed-public snapshot and build-time validation schema.
- `src/services`: asynchronous repository boundary, future auth/realtime/media/payment contracts, and optional consented telemetry.
- `src/state`: shared persisted Zustand local state; landlord edits immediately affect discovery.
- `src/features/map`: MapLibre, clustered GeoJSON price markers, Terra Draw freehand boundaries and editing.
- `src/features/search`: compound filters, Turf polygon inclusion, visible bounds and landmark distance.
- `src/pages`: homepage, discovery, details, editorial pages and role-specific prototype workspaces.
- `src/seo`: editorial content, canonical/metadata/JSON-LD policy, source overrides and local admin drafts.
- `src/entry-server.tsx` and `scripts/prerender.mjs`: React DOM static HTML generation with per-route head metadata, sitemap, robots, canonical aliases and custom 404.
- `.github/workflows/deploy.yml`: locked install, security/dependency checks, lint/tests/build, SEO validation, browser checks and official Pages deployment.

React/Vite/strict TypeScript, Tailwind, customized Radix/shadcn-style primitives, Lucide, Zustand, TanStack Query/Table, React Hook Form/Zod, Recharts, GSAP/ScrollTrigger, Motion, Embla and PhotoSwipe. Native scrolling is intentional; Lenis and Three.js are unnecessary for this interface.

## Data, assets and privacy

All 24 seed units, prices, vacancy confirmations, verification flags, landlord identities, viewing requests and enquiries are fictional. Prototype changes stay in localStorage on the device. There is no real sign-in, authorization, payment, message delivery or upload service. Do not enter real tenant or landlord information into demonstration workflows.

Area names and broad context are referenced on editorial pages. The Naivasha town reference coordinate is sourced from NG-CDF; other centres and all sample property markers remain approximate. No exact private addresses or current market statistics are invented.

Photography is clearly identified architectural reference material from Unsplash, optimized locally into AVIF/WebP. `public/media/credits.json` retains source URLs. Self-hosted variable-font licenses are in `public/licenses/`. The live development basemap uses attributed OpenStreetMap tiles under its [tile policy](https://operations.osmfoundation.org/policies/tiles/); no prefetch/offline download is implemented. Automated map tests intercept community tile requests with a neutral fixture while exercising actual MapLibre geometry and interactions. MapLibre demo glyphs and the live basemap require network access; WebGL/location permission/fullscreen support varies by device.

Every `VITE_*` value is public. No backend secret belongs in frontend environment variables. Optional GA4 remains off without a real configured ID and visitor consent; sample enquiries are excluded from real lead events.

## Deployment and reports

- [Truehost DNS, GitHub Pages and free HTTPS instructions](docs/DEPLOYMENT.md)
- [SEO implementation and Lighthouse report](docs/SEO-REPORT.md)
- [Backend integration boundary](docs/backend-contract.md)
- [Original product requirements](docs/product-brief.md)
- [SEO requirements](docs/seo-brief.md)

The empty repository exists at https://github.com/vasha-spac3/vashaspace. Source push, Pages deployment and live DNS changes require approval. A push to main will trigger the prepared deployment workflow. The domain is active in Truehost, but its inspected zone list was empty and public DNS returned NXDOMAIN; live certificate and redirect checks remain blocked until DNS/delegation are configured.

## Backend and prototype limits

Replace the local adapter with Supabase/PostgreSQL/PostGIS, enforce Auth and row-level security on the server, implement durable mutations/rollback and realtime invalidation, schedule availability reconfirmation, validate storage uploads, deliver consented enquiries/viewings and perform operational verification. M-Pesa Daraja requires a protected server with idempotency and callback reconciliation. There is no fake payment flow.

Map/chart routes remain the heaviest bundles. Mobile results snap between expanded/collapsed states and use a swipeable card carousel. Video/360 media types are reserved in the model but no player is shipped. Historical traffic metrics are not fabricated; charts show current sample inventory and the local audit log records actual prototype edits. GitHub Pages is for the non-commercial prototype; the source, data contracts and purchased domain remain portable to a suitable commercial host later.
