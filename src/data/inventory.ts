import records from "./published-units.json";
import { seedUnits } from "./seed";
import { site, isRealPublished } from "../seo/config";
import type { RentalUnit } from "../models";
export const publishedSnapshot: RentalUnit[] = records as RentalUnit[];
if (
  new Set(publishedSnapshot.map((u) => u.slug)).size !==
  publishedSnapshot.length
)
  throw new Error("Published property slugs must be unique.");
if (
  new Set(publishedSnapshot.map((u) => u.id)).size !== publishedSnapshot.length
)
  throw new Error("Published property identifiers must be unique.");
export const initialUnits: RentalUnit[] = site.indexable
  ? publishedSnapshot.filter(isRealPublished)
  : [...seedUnits, ...publishedSnapshot.filter(isRealPublished)];
