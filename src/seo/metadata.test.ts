import { describe, it, expect } from "vitest";
import { seedUnits } from "../data/seed";
import { getMetadata, listingSchema, safeJson } from "./metadata";
import { propertyPath, site } from "./config";
import { editorialPages } from "./content";
describe("SEO safety and domain contracts", () => {
  it("provides unique editorial metadata and HTTPS canonicals", () => {
    const metadata = editorialPages.map((p) => getMetadata(p.path, seedUnits));
    expect(new Set(metadata.map((p) => p.title)).size).toBe(metadata.length);
    expect(new Set(metadata.map((p) => p.description)).size).toBe(
      metadata.length,
    );
    expect(
      metadata.every(
        (p) =>
          p.canonical.startsWith(site.origin + "/") &&
          !p.canonical.includes("#"),
      ),
    ).toBe(true);
  });
  it("never adds offer markup to fictional units", () => {
    for (const u of seedUnits) {
      expect(listingSchema(u)).toBeNull();
      const m = getMetadata(propertyPath(u), seedUnits);
      expect(m.robots).toBe("noindex,follow");
      expect(JSON.stringify(m.jsonLd)).not.toContain("RealEstateListing");
    }
  });
  it("keeps account routes, filter combinations and 404s out of the index", () => {
    for (const path of [
      "/admin/",
      "/tenant/",
      "/landlord/",
      "/explore/",
      "/does-not-exist/",
    ])
      expect(getMetadata(path, seedUnits).robots).toBe("noindex,follow");
    expect(getMetadata("/rent/naivasha/", seedUnits, "?beds=2").robots).toBe(
      "noindex,follow",
    );
  });
  it("connects a real published unit to an accurate accommodation and monthly offer", () => {
    const u = {
      ...seedUnits[0],
      publication: {
        status: "published" as const,
        isSample: false,
        contentVerified: true,
        updatedAt: "2026-12-02T12:00:00Z",
      },
    };
    const schema = listingSchema(u)!;
    expect(schema["@type"]).toBe("RealEstateListing");
    const offered = schema.mainEntity as Record<string, unknown>;
    const offer = schema.offers as Record<string, unknown>;
    expect((offer.itemOffered as Record<string, unknown>)["@id"]).toBe(
      offered["@id"],
    );
    expect(offer.price).toBe(u.rent);
    expect(offer.priceCurrency).toBe("KES");
    expect(offer.availability).toBe("https://schema.org/InStock");
    expect(JSON.stringify(schema)).not.toMatch(/aggregateRating|reviewRating/);
    expect(
      listingSchema({
        ...u,
        publication: { ...u.publication, status: "deleted" },
      }),
    ).toBeNull();
    expect(
      (
        listingSchema({
          ...u,
          availability: { ...u.availability, status: "Occupied" },
        })!.offers as Record<string, unknown>
      ).availability,
    ).toBe("https://schema.org/OutOfStock");
  });
  it("keeps an assigned property slug stable and escapes script terminators", () => {
    const u = seedUnits[0];
    expect(propertyPath({ ...u, title: "A changed title", rent: 99999 })).toBe(
      propertyPath(u),
    );
    expect(
      safeJson({ text: "</script><script>alert(1)</script>" }),
    ).not.toContain("<");
  });
});
