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

## Approved deployment checkpoint — 2 December 2026, 19:30 EAT

- User approved source publication, Pages deployment and DNS configuration.
- Repository: https://github.com/vasha-spac3/vashaspace (public), branch main.
- Application commit: 8cda5ae51f5d59a4b387321006cceb0ae8725cfd. Its tree exactly matches the validated local source tree.
- GitHub Actions run 46924425968 completed successfully: locked install, dependency audit, source scan, lint, unit tests, TypeScript/build/prerender, SEO/link checks, generated credential scan, desktop/mobile browser tests, artifact upload and Pages deployment.
- Pages source is GitHub Actions; custom domain is vashaspace.co.ke. Prototype indexing remains disabled by default.
- Created Truehost DNS zone 203151. Saved apex A records 185.199.108.153, 185.199.109.153, 185.199.110.153 and 185.199.111.153; www CNAME vasha-spac3.github.io; and GitHub's actual generated ownership TXT record.
- Replaced only the initial parking A address 185.113.249.232. The new zone had no MX, mail TXT, SPF, DKIM, DMARC, AAAA or CAA records; no email record was removed. Existing SOA and three provider NS records were preserved.
- Provider zone nameservers: ns1.cloudoon.com, ns2.cloudoon.net, ns3.cloudoon.org. Truehost failed both retrieval and submission of these registrar nameservers, displaying: “An issue was encountered while updating the domain nameservers. Please contact support.” No successful delegation change is claimed.
- Public verification at 16:29 UTC still returned NXDOMAIN for apex and www. TLS connections returned ENOTFOUND. Pages Enforce HTTPS remains disabled pending valid DNS; ownership verification remains pending.

### Required provider action

Ask Truehost support to resolve the registrar nameserver error and publish delegation for vashaspace.co.ke to ns1.cloudoon.com, ns2.cloudoon.net and ns3.cloudoon.org, using existing DNS Manager zone 203151. Preserve all records and do not buy hosting or SSL. No support message was sent by the agent.

After delegation resolves, verify the domain at https://github.com/settings/pages, wait for GitHub's automatically managed certificate, enable Enforce HTTPS at https://github.com/vasha-spac3/vashaspace/settings/pages, and rerun the read-only deployment verifier plus live browser map/geolocation and nested-route checks. HTTPS, redirect, mixed-content and public-domain page checks remain blocked by provider delegation, not recorded as passed.

