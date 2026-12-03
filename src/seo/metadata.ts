import { editorialPages, areaRentalAliases } from "./content";
import { canonical, propertyPath, site, isRealPublished } from "./config";
import type { RentalUnit } from "../models";
import overrides from "./overrides.json";
import type { SeoOverride } from "./config";
export interface PageMetadata {
  path: string;
  title: string;
  description: string;
  canonical: string;
  robots: string;
  image: string;
  imageAlt: string;
  type: string;
  jsonLd: Record<string, unknown>[];
}
const organization = {
  "@type": "Organization",
  "@id": `${site.origin}/#organization`,
  name: "VashaSpace",
  url: site.origin,
  logo: `${site.origin}/brand/vs-mark-512.png`,
  description:
    "Naivasha rental discovery and practical neighbourhood and renting guides.",
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "Building listing enquiries",
    telephone: "+254728239324",
    url: "https://wa.me/254728239324",
  },
};
const website = {
  "@type": "WebSite",
  "@id": `${site.origin}/#website`,
  name: "VashaSpace",
  url: site.origin,
  inLanguage: "en-KE",
  publisher: { "@id": `${site.origin}/#organization` },
};
const breadcrumb = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((v, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: v.name,
    item: canonical(v.path),
  })),
});
export function listingSchema(u: RentalUnit): Record<string, unknown> | null {
  if (!isRealPublished(u)) return null;
  const url = canonical(propertyPath(u));
  const accommodation = {
    "@type":
      u.type === "House"
        ? "House"
        : u.type === "Apartment"
          ? "Apartment"
          : "Accommodation",
    "@id": `${url}#accommodation`,
    name: u.title,
    description: u.description,
    numberOfBedrooms: u.beds,
    numberOfBathroomsTotal: u.baths,
    floorSize: { "@type": "QuantitativeValue", value: u.area, unitCode: "MTK" },
    address: {
      "@type": "PostalAddress",
      addressLocality: u.neighbourhood,
      addressRegion: "Nakuru County",
      addressCountry: "KE",
    },
    containedInPlace: { "@type": "Place", name: "Naivasha, Kenya" },
    amenityFeature: u.amenities.map((name) => ({
      "@type": "LocationFeatureSpecification",
      name,
      value: true,
    })),
    image: u.media.map((m) => m.url),
  };
  return {
    "@context": "https://schema.org",
    "@type": "RealEstateListing",
    "@id": url,
    url,
    name: u.publication?.seo?.title || u.title,
    description: u.publication?.seo?.description || u.description,
    dateModified: u.publication!.updatedAt,
    mainEntity: accommodation,
    offers: {
      "@type": "Offer",
      url,
      price: u.rent,
      priceCurrency: "KES",
      businessFunction: "http://purl.org/goodrelations/v1#LeaseOut",
      availability:
        u.availability.status === "Available"
          ? "https://schema.org/InStock"
          : "https://schema.org/OutOfStock",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: u.rent,
        priceCurrency: "KES",
        referenceQuantity: {
          "@type": "QuantitativeValue",
          value: 1,
          unitCode: "MON",
        },
      },
      itemOffered: { "@id": `${url}#accommodation` },
    },
  };
}
export function getMetadata(
  inputPath: string,
  units: RentalUnit[],
  query = "",
): PageMetadata {
  let path =
    inputPath === "/" ? "/" : `/${inputPath.replace(/^\/+|\/+$/g, "")}/`;
  const alias = areaRentalAliases.find((v) => v.from === path);
  if (alias) path = alias.to;
  const page = editorialPages.find((p) => p.path === path);
  const property = units.find(
    (u) => propertyPath(u) === path || path === `/property/${u.id}/`,
  );
  let title = "VashaSpace | Houses for Rent in Naivasha & Rental Guides";
  let description =
    "Plan your Naivasha rental search with VashaSpace. Explore neighbourhood guides, bedsitter and apartment advice, viewing checklists and move-in costs.";
  let eligible = path === "/";
  let image = `${site.origin}/media/naivasha-painted-1200.webp`;
  let imageAlt =
    "Painted interpretation of Lake Naivasha, papyrus and acacia trees; not a property photograph";
  let type = "website";
  let jsonLd: Record<string, unknown>[] = [];
  if (path === "/")
    jsonLd = [
      { "@context": "https://schema.org", "@graph": [organization, website] },
    ];
  if (page) {
    title = page.title;
    description = page.description;
    eligible = page.published;
    type = page.kind === "guide" ? "article" : "website";
    jsonLd = [
      breadcrumb([
        { name: "Home", path: "/" },
        ...(page.kind === "guide"
          ? [{ name: "Rental guides", path: "/guides/" }]
          : []),
        { name: page.title.split(" | ")[0], path: page.path },
      ]),
    ];
    jsonLd.push({
      "@context": "https://schema.org",
      "@type": page.kind === "guide" ? "Article" : "WebPage",
      "@id": `${canonical(page.path)}#content`,
      url: canonical(page.path),
      name: page.title.split(" | ")[0],
      ...(page.kind === "guide"
        ? {
            headline: page.title.split(" | ")[0],
            author: {
              "@type": "Organization",
              name: "VashaSpace",
              url: site.origin,
            },
            publisher: {
              "@type": "Organization",
              name: "VashaSpace",
              url: site.origin,
            },
            mainEntityOfPage: canonical(page.path),
          }
        : {}),
      description: page.description,
      inLanguage: "en-KE",
      about: { "@type": "Place", name: "Naivasha, Kenya" },
      ...(page.sources
        ? { citation: page.sources.map((source) => source.url) }
        : {}),
    });
  }
  if (property) {
    path = propertyPath(property);
    title =
      property.publication?.seo?.title ||
      `${property.beds === 0 ? "Studio" : `${property.beds}-bedroom ${property.type.toLowerCase()}`} in ${property.neighbourhood} — ${property.id} | VashaSpace`;
    description =
      property.publication?.seo?.description ||
      `${property.publication?.isSample === false ? "Rental" : "Fictional sample rental"} in ${property.neighbourhood}, Naivasha: KSh ${property.rent.toLocaleString("en-KE")} per month, ${property.beds} bedrooms, ${property.baths} bathrooms. ${property.availability.status}.`;
    eligible = isRealPublished(property) && !property.publication?.seo?.noindex;
    image = property.publication?.seo?.socialImage || property.media[0].url;
    imageAlt = property.media[0].alt;
    type = "website";
    jsonLd = [
      breadcrumb([
        { name: "Home", path: "/" },
        { name: "Rent in Naivasha", path: "/rent/naivasha/" },
        { name: property.title, path },
      ]),
    ];
    const schema = listingSchema(property);
    if (schema) jsonLd.push(schema);
  }
  if (path.startsWith("/explore")) {
    title = "Explore the Naivasha Rental Map | VashaSpace";
    description =
      "Explore VashaSpace’s interactive rental map, use filters and draw an area to compare spaces in Naivasha.";
    eligible = false;
  }
  if (path === "/spaces/") {
    title = "Upcoming Bedsitters, 1 & 2 Bedroom Spaces | VashaSpace";
    description =
      "Naivasha listing previews with images and building details coming soon. Prices are planned monthly rents; availability is not confirmed.";
    eligible = false;
    jsonLd = [];
  }
  for (const role of ["landlord", "tenant", "admin"])
    if (path.startsWith(`/${role}`)) {
      title = `${role === "admin" ? "Administration" : role === "landlord" ? "Landlord" : "Tenant"} Prototype Workspace | VashaSpace`;
      description = `VashaSpace local ${role} prototype workspace. This account interface is excluded from search indexing.`;
      eligible = false;
    }
  if (
    !page &&
    !property &&
    ![
      "/",
      "/spaces/",
      "/explore/",
      "/landlord/",
      "/tenant/",
      "/admin/",
    ].includes(path)
  ) {
    title = "Page not found | VashaSpace";
    description =
      "This VashaSpace page could not be found. Explore Naivasha rental guides or return to the property map.";
    eligible = false;
    jsonLd = [];
  }
  if (query) eligible = false;
  const override = (overrides.pages as SeoOverride[]).find(
    (p) => p.path === path,
  );
  let canonicalUrl = canonical(path);
  if (override) {
    title = override.title || title;
    description = override.description || description;
    if (override.socialImage?.startsWith("https://"))
      image = override.socialImage;
    if (override.noindex || override.published === false) eligible = false;
    if (override.canonical) {
      const candidate = new URL(override.canonical);
      if (
        candidate.origin !== site.origin ||
        candidate.search ||
        candidate.hash
      )
        throw new Error(`Invalid canonical override for ${path}`);
      canonicalUrl = candidate.href;
    }
  }

  return {
    path,
    title,
    description,
    canonical: canonicalUrl,
    robots:
      eligible && site.indexable
        ? "index,follow,max-image-preview:large"
        : "noindex,follow",
    image: image.startsWith("/") ? site.origin + image : image,
    imageAlt,
    type,
    jsonLd,
  };
}
export const escapeHtml = (s: string) =>
  s.replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ]!,
  );
export const safeJson = (value: unknown) =>
  JSON.stringify(value).replace(/</g, "\\u003c");
export function renderHead(m: PageMetadata) {
  return `<title>${escapeHtml(m.title)}</title><meta name="description" content="${escapeHtml(m.description)}"><meta name="robots" content="${m.robots}"><link rel="canonical" href="${m.canonical}"><meta property="og:site_name" content="VashaSpace"><meta property="og:locale" content="en_KE"><meta property="og:type" content="${m.type}"><meta property="og:title" content="${escapeHtml(m.title)}"><meta property="og:description" content="${escapeHtml(m.description)}"><meta property="og:url" content="${m.canonical}"><meta property="og:image" content="${escapeHtml(m.image)}"><meta property="og:image:alt" content="${escapeHtml(m.imageAlt)}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${escapeHtml(m.title)}"><meta name="twitter:description" content="${escapeHtml(m.description)}"><meta name="twitter:image" content="${escapeHtml(m.image)}"><meta name="twitter:image:alt" content="${escapeHtml(m.imageAlt)}">${m.jsonLd.map((v) => `<script type="application/ld+json" data-seo-json>${safeJson(v)}</script>`).join("")}`;
}
