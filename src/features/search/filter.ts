import { booleanPointInPolygon, point, distance } from "@turf/turf";
import type { Polygon } from "geojson";
import type { Amenity, RentalUnit } from "../../models";
export interface Filters {
  query: string;
  min: number;
  max: number;
  beds: string;
  baths: string;
  type: string;
  neighbourhood: string;
  status: string;
  amenities: Amenity[];
  landmarkKm: number;
}
export const defaults: Filters = {
  query: "",
  min: 0,
  max: 60000,
  beds: "",
  baths: "",
  type: "",
  neighbourhood: "",
  status: "Available",
  amenities: [],
  landmarkKm: 0,
};
export function filterUnits(
  units: RentalUnit[],
  f: Filters,
  polygon?: Polygon | null,
  bounds?: number[] | null,
) {
  return units.filter(
    (u) =>
      (!f.query ||
        `${u.title} ${u.neighbourhood} ${u.type}`
          .toLowerCase()
          .includes(f.query.toLowerCase())) &&
      u.rent >= f.min &&
      u.rent <= f.max &&
      (!f.beds || u.beds === Number(f.beds)) &&
      (!f.baths || u.baths >= Number(f.baths)) &&
      (!f.type || u.type === f.type) &&
      (!f.neighbourhood || u.neighbourhood === f.neighbourhood) &&
      (!f.status || u.availability.status === f.status) &&
      f.amenities.every((a) => u.amenities.includes(a)) &&
      (!f.landmarkKm ||
        distance(point(u.coordinates), point([36.432, -0.716])) <=
          f.landmarkKm) &&
      (!polygon || booleanPointInPolygon(point(u.coordinates), polygon)) &&
      (!bounds ||
        (u.coordinates[0] >= bounds[0] &&
          u.coordinates[0] <= bounds[2] &&
          u.coordinates[1] >= bounds[1] &&
          u.coordinates[1] <= bounds[3])),
  );
}
export const recentlyConfirmed = (u: RentalUnit, days = 7, now = Date.now()) =>
  u.availability.status === "Available" &&
  now - new Date(u.availability.confirmedAt).getTime() <= days * 86400000;
export const money = (n: number) => new Intl.NumberFormat("en-KE").format(n);
