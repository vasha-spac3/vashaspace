# GitHub Pages, Truehost and free HTTPS

Current deployment status: the approved GitHub Pages workflow succeeded, and Truehost web/ownership records are saved. Public access and free HTTPS are blocked by Truehost registrar nameserver errors and NXDOMAIN. See [the deployment checkpoint](VALIDATION.md) for observed results and the exact provider action. Earlier preparation instructions below remain a reference.

Prepared for the domain confirmed by the signed-in Truehost account: **vashaspace.co.ke**. GitHub account: **vasha-spac3**. Repository: **https://github.com/vasha-spac3/vashaspace**. Preferred canonical origin: **https://vashaspace.co.ke**.

## Current observed state

The approved application is published and the GitHub Pages build/deploy workflow passed. The custom domain is saved in Pages settings. Truehost DNS zone 203151 now contains the four approved apex A records, the www CNAME and the actual GitHub ownership TXT record. The initial parking A record was replaced; SOA/NS records were preserved, and no email record was removed.

Truehost reports errors retrieving and updating registrar nameservers. The attempted delegation to ns1.cloudoon.com, ns2.cloudoon.net and ns3.cloudoon.org did not succeed. Public DNS remains NXDOMAIN; TLS and live-site checks are blocked. Ask Truehost support to fix registrar delegation to the existing zone, then complete ownership verification and enable Enforce HTTPS once GitHub provisions the certificate.

## Local preparation

```powershell
cd C:\Users\S3PH\Documents\ChatGPT\vasha-spac3
pnpm install --frozen-lockfile
pnpm security:check
pnpm audit --audit-level=high
pnpm lint
pnpm test
pnpm build
pnpm seo:validate
pnpm test:e2e
```

`pnpm build` produces the sample demonstration with noindex pages and an empty sitemap. `pnpm build:release` produces indexable informational content and excludes all fictional rentals; its current sitemap has 24 real content URLs and no property listings. The published property snapshot is intentionally empty. Keep `PUBLIC_INDEXING=false` for the demonstration until the publication mode is deliberately selected.

Vite defaults to `/`, suitable for the custom apex domain. Public pages have actual `route/index.html` entry points, so refreshes need no rewrite. `/explore/`, `/tenant/`, `/landlord/` and `/admin/` have noindex application shells; deeper private URLs can load the application from `404.html`, although GitHub correctly returns HTTP 404 for an ungenerated path. These portals are public local prototypes, not secure accounts. Unknown public routes remain real 404s. To demonstrate under a repository subpath instead, set `VITE_BASE_PATH=/vashaspace/` consistently at build time; the custom-domain build uses `/`.

## Repository and future push commands

The application is already published; local main tracks origin/main. Public visibility permits GitHub Free Pages for this non-commercial prototype.

```powershell
git remote -v
git add .
git commit -m "Describe the approved change"
git push origin main
```

If origin already exists, inspect `git remote -v` and use `git remote set-url origin https://github.com/vasha-spac3/vashaspace.git` only when necessary. Configure your own Git commit identity before committing. Authenticate through GitHub CLI or Git Credential Manager; never paste a token into the remote URL, repository or chat. A push to main triggers the prepared deployment workflow, so approval to push must account for that automatic deployment.

## Workflow and Pages settings

`.github/workflows/deploy.yml` uses the lockfile, credential scan, dependency audit, lint, unit tests, strict TypeScript build, SEO validation and desktop/mobile browser checks before uploading `dist/`. It uses official Pages actions, a single concurrency group and separate least-privilege deployment permissions. No private certificate material or backend secret is used.

The repository is already configured with **Settings → Pages → Build and deployment → Source: GitHub Actions**. In **Settings → Environments → github-pages**, optionally require a reviewer before a production deployment. Use **Actions → Validate and deploy GitHub Pages → Run workflow** for a manual run. The workflow also runs automatically on pushes to main.

The public repository variable `PUBLIC_INDEXING` controls the SEO publication mode. It is a setting, not a secret. Avoid adding private backend values to any `VITE_*` variable: these become public JavaScript. Root-level asset paths, bundled fonts, optimized images and clean route files are generated in the artifact.

## Verify ownership before changing traffic

In GitHub **account Settings → Pages → Add a domain**, enter `vashaspace.co.ke`. GitHub supplies a unique TXT verification record. Copy its exact host and value into the authoritative DNS zone; do not invent a verification token. Keep that TXT record after verification. Then set repository **Settings → Pages → Custom domain** to `vashaspace.co.ke` before pointing web DNS at GitHub.

The build includes a single-line `dist/CNAME` for portability and branch-based hosting. **GitHub Actions Pages ignores CNAME files**: the custom domain must also be saved in repository Pages settings. That saved setting persists across artifact deployments. [GitHub custom-domain documentation](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site).

## Truehost zone prerequisites

Open **Domains → Manage DNS → vashaspace.co.ke** to inspect existing zone 203151. The zone was created with the approved Default template; its parking A was replaced and the approved web and ownership records were added. Do not create a duplicate zone.

Truehost's documented DNS service uses `ns1.cloudoon.com`, `ns2.cloudoon.net`, `ns3.cloudoon.org`. The account's nameserver retrieval failed, so these are documented provider requirements, **not a claim about the domain's current nameservers**. Ask Truehost to resolve provisioning/retrieval errors and confirm the correct free DNS delegation. Do not replace working nameservers without reviewing the existing zone and mail dependencies. You do not need to buy web hosting or an SSL certificate. [Truehost zone instructions](https://truehost.com/support/how-to-manage-dns-zones-in-your-client-area/).

## Exact saved web DNS records

Suggested TTL: 3600 seconds (or the provider's default).

| Type | Host | Value |
| --- | --- | --- |
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | vasha-spac3.github.io |

Some zone editors require the full apex name instead of `@`, and a trailing dot on `vasha-spac3.github.io.`. Do not enter a protocol or `/vashaspace` path in a DNS value. These four A addresses are GitHub's documented Pages targets. [GitHub DNS instructions](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site).

Before applying, review these possible conflicts:

- Existing apex web A, AAAA, ALIAS or parking records may route some visitors to a different server. Replace only specifically approved conflicting **web** records. Optional IPv6 records should use GitHub's documented IPv6 values rather than unrelated old addresses; IPv6 is not required by this plan.
- A `www` CNAME cannot coexist with other records at the same name. Inspect existing www records before replacing them.
- Do not use an apex CNAME where MX/TXT records are present. Do not add wildcard records.
- Preserve all MX, TXT, SPF, DKIM, DMARC and mail-host records. An MX target equal to the apex, or SPF using `a`, can be indirectly affected by changing apex A records; resolve that with the email provider first. Do not reset the entire DNS zone or change to a mail template as a shortcut.
- The empty zone view and NXDOMAIN do **not** prove that no mail configuration exists elsewhere. No live conflicting zone could be enumerated during this inspection.

### Restrictive CAA

If effective CAA policy restricts certificate issuance, permit Let's Encrypt with **CAA / @ / flag 0 / tag issue / value letsencrypt.org**. Preserve unrelated CA authorizations and issuewild/iodef records. If there is no restrictive CAA policy, an extra CAA record is not needed. Parent-domain policy can also apply. Current CAA policy could not be established for this NXDOMAIN name. [GitHub CAA troubleshooting](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/troubleshooting-custom-domains-and-github-pages).

## Free certificate and enforced HTTPS

Once GitHub's DNS check succeeds, GitHub requests and installs the Pages certificate through Let's Encrypt. Renewal is handled by GitHub while the domain remains correctly configured. No purchase, self-signed certificate, VPS, cron renewal job or private key in the repository is needed. [GitHub HTTPS documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https).

Wait for the Pages certificate to become available, then enable **Settings → Pages → Enforce HTTPS**. Correct apex and www configuration allows GitHub to redirect www to the preferred apex. DNS propagation may take up to 24 hours; certificate availability can lag the DNS setup. Do not repeatedly change records while waiting without checking the actual responses.

All application asset URLs and tile requests use HTTPS or same-origin paths. Schema vocabulary identifiers may use historical HTTP identifiers; these are metadata identifiers, not fetched assets. Geolocation must be initiated by the visitor and still requires browser permission. Future Supabase Auth Site URL and redirect allowlist must use `https://vashaspace.co.ke` and exact intended callback paths; server-side secrets and secure authorization are separate backend work.

## Verification after approval and deployment

```powershell
Resolve-DnsName vashaspace.co.ke -Type A
Resolve-DnsName www.vashaspace.co.ke -Type CNAME
node scripts/verify-deployment.mjs vashaspace.co.ke
```

The read-only verifier records A/AAAA/NS/MX/TXT/CAA, certificate validation for apex and www, initial redirect responses, representative clean pages, sitemap and robots. It saves `artifacts/deployment/verification.json`. It does not modify the provider or bypass certificate errors.

Then inspect the live site in a browser: secure connection and matching certificate, HTTP→HTTPS and www→apex complete redirects, public nested-route refreshes, empty/filtered discovery results, map tiles and attribution, permission-controlled geolocation, account shells, and the Network/Console panels for blocked mixed content or missing assets. A local Lighthouse score or a prepared workflow does not establish that these live checks passed.

## Portability and limits

GitHub Pages is the development/non-commercial prototype host. Real authentication, private tenant data, M-Pesa transactions, uploads and secure administration require an appropriate backend and commercial-compatible host. Keep the same purchased domain when migrating: change only approved web DNS targets and hosting settings. The React app, static route generator, local assets and data contracts do not depend on paid GitHub infrastructure.
