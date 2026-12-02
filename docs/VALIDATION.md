# Local validation and deployment status

Recorded 2 December 2026. Source is prepared locally; the public GitHub repository has been created, but project source has not been pushed, Pages has not been deployed, and no live DNS records or nameservers have been changed. Those steps await approval under the deployment request.

## Production build and routing

| Check | Result |
| --- | --- |
| Strict TypeScript and Vite client/server builds | Passed |
| Root-domain prototype build | 53 generated HTML routes, nine canonical aliases, noindex, empty sitemap |
| Root-domain release build | 29 HTML routes, nine aliases, 24 indexable informational URLs, no fictional property files |
| Prototype metadata/link validation | 53 unique titles/descriptions, 1,111 checked internal links, 48 parsed JSON-LD documents |
| Release metadata/link validation | 29 unique titles/descriptions, 769 checked internal links, 24 parsed JSON-LD documents |
| Repository-subpath build `/vashaspace/` | Passed; three desktop static-route checks passed |
| Final local build mode | Root `/`, sample prototype, indexing disabled |

Public HTML works before JavaScript executes. Direct nested navigation, refreshes, canonical/social metadata, known/unknown route status and fictional-property exclusion were checked in Chromium. The build emits actual entry files and a custom 404; it does not rely on a Pages rewrite for public pages.

## Functional and SEO browser checks

- **10 unit tests passed** across data/geographic filtering, availability expiry/state propagation and SEO/schema safety contracts.
- **9 functional desktop/mobile browser tests passed**, covering discovery, saving, viewing requests, vacancy changes, persistence, marker selection, freehand polygon search, buildings/units, reconfirmation, sample moderation, saved-search restoration and gallery opening.
- **1 test skipped on mobile** because the freehand pointer geometry scenario is designated desktop-only. Mobile touch-drawing itself has not been verified.
- **6 root release static-browser tests passed**, covering no-JavaScript HTML, clean nested URLs, refreshes, navigation/social metadata and fictional property exclusion on desktop/mobile.
- **3 repository-subpath desktop static-browser tests passed**.
- The final root prototype static-browser pass checks the same six static scenarios with sample pages retained as noindex.

Map tests use an intercepted neutral raster tile fixture to avoid automated community-tile traffic. Real MapLibre, GeoJSON, Terra Draw and Turf operations run. Live styled map screenshots were inspected separately during implementation. Location permission and actual public-domain secure-context behaviour require a real deployed browser check.

## Security checks

- Source credential/mixed-asset pattern scan: no findings in 64 text files at the recorded source scan.
- Final generated frontend scan: no credential patterns or insecure src/href/API patterns in 79 text files.
- `pnpm audit --json`: **zero known vulnerabilities**, including development dependencies, in the resolved lockfile at audit time.
- `.env`, `.env.local`, private-key containers, dependencies, build/server output, test results and audit artifacts are ignored by Git. `.env.example` contains names and public prototype settings only.
- No private backend token, certificate key, tenant record or real landlord record is part of the application snapshot. Pattern scanning is not a proof of absence; the published snapshot is empty and should remain a reviewed public projection.

Portals are explicitly unsecured local prototypes, not production auth. There is no payment flow or real enquiry delivery. Public `VITE_*` values must never contain a Supabase service-role key, Daraja credential or other secret.

## Lighthouse

The representative production-release mobile run scored performance **97 / 96 / 99** and SEO **100 / 100 / 100** for homepage, two-bedroom landing page and viewing-checklist guide respectively. LCP was **2.481 / 0.968 / 0.782 seconds**, CLS was zero. See `SEO-REPORT.md` for all conditions, accessibility scores, TBT values and caveats. These local simulated-throttling results do not establish live field INP or production network performance.

## Live domain and TLS verification

| Check | Observed result |
| --- | --- |
| Truehost domain spelling/status | vashaspace.co.ke, Active |
| Truehost DNS Manager | No zones displayed |
| Truehost nameserver panel | Error retrieving domain nameservers |
| Public apex A/AAAA/NS/MX/TXT/CAA | NXDOMAIN from Google DNS |
| Public www CNAME | NXDOMAIN |
| Apex and www TLS connection | ENOTFOUND; certificate validity/SAN could not be evaluated |
| HTTP→HTTPS, www→apex redirects | Not verifiable while name resolution fails |
| Live pages/sitemap/robots | Not verifiable while name resolution fails |
| Live browser secure connection, mixed content, maps/geolocation | Pending deployment and DNS |

This is a **prepared deployment, not a completed live deployment**. The DNS response does not contradict the active purchase shown by Truehost; delegation/zone provisioning still needs resolution. Raw read-only results are saved in ignored `artifacts/deployment/verification.json` and can be regenerated with `node scripts/verify-deployment.mjs vashaspace.co.ke`.

## Approval and manual setup remaining

Review `DEPLOYMENT.md`, including the exact four apex A records, www CNAME, provider zone/nameserver prerequisites, email preservation and optional CAA authorization. Approve the source push and Pages deployment before execution. Approve any live zone, DNS or nameserver change separately against the visible records. Verify GitHub domain ownership with its actual generated TXT token; configure the repository Pages custom domain; then enable Enforce HTTPS when GitHub provisions its free certificate. Re-run live checks after successful DNS propagation.

The workflow runs on main pushes and manual dispatch, so an approved push can initiate a deployment automatically once Pages is configured. Use the `github-pages` environment's reviewer protection if an additional deployment gate is desired.
