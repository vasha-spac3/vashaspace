# VashaSpace — Comprehensive SEO Implementation

Act as a senior technical SEO engineer and frontend performance specialist.

Audit the existing VashaSpace application and implement a comprehensive, production-ready SEO architecture.

The objective is to establish VashaSpace as a leading organic search result for residential rental properties in Naivasha, Kenya.

## 1. Search engine rendering

The application currently uses React, Vite and GitHub Pages.

Do not rely exclusively on client-side rendering for public SEO-critical pages.

Implement build-time static generation or prerendering using a maintained, compatible solution.

Ensure public pages contain meaningful HTML content before JavaScript executes.

Use clean, crawlable URLs rather than hash-based URLs for public pages.

Generate actual HTML entry points for public routes so direct navigation and page refreshes work on GitHub Pages.

Private portal routes can remain client-rendered.

Preserve the existing premium design and interactive map functionality.

## 2. Technical SEO

Implement:

- Unique page titles.
- Unique meta descriptions.
- Canonical URLs.
- XML sitemap generation.
- robots.txt.
- Open Graph metadata.
- Social sharing metadata.
- Semantic HTML.
- Proper heading hierarchy.
- Descriptive image alt attributes.
- Breadcrumb navigation.
- Crawlable internal links.
- Custom 404 page.
- HTTPS-compatible URLs.
- Consistent www or non-www canonical domain.
- Correct indexing directives.
- Mobile-first responsive layouts.

Use the confirmed purchased domain as the canonical domain.

Exclude private dashboards, account pages, authentication pages and unnecessary filter combinations from search engine indexing.

Do not treat robots.txt as a security mechanism.

## 3. Local SEO architecture

Create dedicated, indexable landing pages for:

- Houses for rent in Naivasha.
- Bedsitters in Naivasha.
- One-bedroom houses in Naivasha.
- Two-bedroom houses in Naivasha.
- Three-bedroom houses in Naivasha.
- Affordable apartments in Naivasha.

Create neighbourhood landing pages for:

- Kabati
- Kayole
- Karagita
- Kihoto
- Mirera
- Naivasha Town
- South Lake
- Kinamba
- Maraigushu

Use verified geographical information.

Each page must contain useful, unique content and relevant property listings.

Do not generate thin, duplicate or keyword-stuffed pages.

## 4. SEO-friendly URL architecture

Implement clean public URLs such as:

- /rent/naivasha/
- /rent/naivasha/bedsitters/
- /rent/naivasha/one-bedroom/
- /rent/naivasha/two-bedroom/
- /rent/naivasha/kabati/
- /rent/naivasha/karagita/
- /neighbourhoods/kayole/
- /properties/property-slug/
- /guides/

Use stable, descriptive property slugs with unique identifiers where necessary.

Ensure all public URLs are directly accessible on the deployed website.

## 5. Dynamic property SEO

Each published property must support:

- Unique SEO title.
- Unique meta description.
- Canonical URL.
- Property-specific social sharing image.
- Monthly rental price.
- Property type.
- Neighbourhood.
- Bedroom and bathroom counts.
- Amenities.
- Availability status.
- Last updated date.

Design a strategy for rebuilding public property pages and updating the sitemap when listings change.

Remove permanently deleted properties from the sitemap and handle unavailable properties appropriately.

Do not index fictional development listings.

## 6. Structured data

Implement valid JSON-LD structured data where applicable:

- Organization
- WebSite
- BreadcrumbList
- RealEstateListing
- Apartment
- House
- Accommodation
- Offer
- Place
- PostalAddress

Only include accurate information that is visible to users.

Use appropriate Schema.org relationships between listings, properties and offers.

Validate structured data.

Do not invent ratings, reviews, prices or availability.

Do not assume that Schema.org markup guarantees Google rich results.

## 7. Core Web Vitals

Target:

- LCP: 2.5 seconds or less.
- INP: 200 milliseconds or less.
- CLS: 0.1 or less.

Implement:

- AVIF and WebP image optimization.
- Responsive image sizes.
- Lazy loading below the fold.
- Priority loading for hero images.
- Font optimization.
- Route-based code splitting.
- Deferred map initialization where appropriate.
- Reduced JavaScript bundle sizes.
- Efficient caching.
- Stable image dimensions.
- Reduced-motion support.

Prioritize mobile performance on slower Kenyan mobile networks.

Target a Lighthouse SEO score of at least 95 and mobile performance score of at least 90 on representative public pages under documented test conditions.

## 8. Content strategy

Create a scalable editorial section for useful rental guides.

Initial topics:

- Best neighbourhoods to rent in Naivasha.
- How to find affordable houses in Naivasha.
- What to check before renting a house.
- Understanding rent deposits and move-in costs.
- How to avoid rental scams.
- Renting near Naivasha flower farms.
- How to find verified vacant houses.

Do not fabricate local statistics or rental market prices.

Create content templates that support future CMS integration.

## 9. Google Search Console and analytics

Prepare the website for:

- Google Search Console domain verification.
- XML sitemap submission.
- Google Analytics 4 or a suitable privacy-conscious alternative.
- Bing Webmaster Tools.
- Organic traffic monitoring.
- Search impression monitoring.
- Property enquiry conversion tracking.
- Core Web Vitals monitoring.

Do not invent verification tokens or analytics IDs.

Provide clear instructions for configuring these services after deployment.

## 10. SEO administration

Prepare the future administration portal to support:

- Editing page SEO titles.
- Editing meta descriptions.
- Managing canonical URLs.
- Managing social sharing images.
- Publishing neighbourhood pages.
- Publishing rental guides.
- Managing indexing settings.
- Managing redirects.
- Regenerating sitemaps.

## 11. Testing and verification

After implementation:

- Inspect generated HTML without JavaScript.
- Verify public pages are crawlable.
- Test direct navigation to nested URLs.
- Validate sitemap.xml.
- Validate robots.txt.
- Validate canonical URLs.
- Validate structured data.
- Test social sharing metadata.
- Run Lighthouse audits.
- Check for broken internal links.
- Check mobile responsiveness.
- Check duplicate titles and descriptions.
- Ensure prototype listings are not indexed.

Provide a detailed SEO implementation report, including test results, limitations and outstanding requirements.

Do not introduce paid SEO tools, paid hosting or paid APIs without approval.

Implement these changes directly in the existing VashaSpace project while preserving its visual identity and functionality.