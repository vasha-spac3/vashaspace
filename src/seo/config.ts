import type { RentalUnit } from "../models";
export const site = {
  name: "VashaSpace",
  origin: "https://vashaspace.co.ke",
  indexable: import.meta.env.VITE_PUBLIC_INDEXING === "true",
  base: import.meta.env.BASE_URL || "/",
};
export const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
export function propertySlug(u: RentalUnit) {
  return (
    u.slug ||
    `${u.beds === 0 ? "studio" : `${u.beds}-bedroom`}-${slugify(u.type)}-${slugify(u.neighbourhood)}-${u.id}`
  );
}
export const propertyPath = (u: RentalUnit) =>
  `/properties/${propertySlug(u)}/`;
export const isRealPublished = (u: RentalUnit) =>
  u.publication?.status === "published" &&
  u.publication.isSample === false &&
  u.publication.contentVerified === true;
export const publicUnits = (units: RentalUnit[]) =>
  site.indexable ? units.filter(isRealPublished) : units;
export const canonical = (path: string) =>
  `${site.origin}${path === "/" ? "/" : `/${path.replace(/^\/+|\/+$/g, "")}/`}`;
export const asset = (path: string) => `${site.base}${path.replace(/^\//, "")}`;
export interface SeoOverride {
  path: string;
  title?: string;
  description?: string;
  canonical?: string;
  socialImage?: string;
  noindex?: boolean;
  published?: boolean;
}
