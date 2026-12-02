import { describe, it, expect } from "vitest";
import { seedUnits } from "../../data/seed";
import { filterUnits, defaults, recentlyConfirmed } from "./filter";
import { useStore } from "../../state/store";
describe("rental discovery", () => {
  it("combines rent, neighbourhood, bedroom and amenity criteria", () => {
    const u = seedUnits[0];
    const result = filterUnits(seedUnits, {
      ...defaults,
      min: u.rent,
      max: u.rent,
      beds: String(u.beds),
      neighbourhood: u.neighbourhood,
      amenities: ["Parking"],
    });
    expect(result).toContain(u);
    expect(
      result.every(
        (v) =>
          v.rent === u.rent &&
          v.beds === u.beds &&
          v.neighbourhood === u.neighbourhood &&
          v.amenities.includes("Parking"),
      ),
    ).toBe(true);
  });
  it("restricts results to an actual geographic polygon", () => {
    const u = seedUnits[0],
      x = u.coordinates[0],
      y = u.coordinates[1];
    const result = filterUnits(seedUnits, defaults, {
      type: "Polygon",
      coordinates: [
        [
          [x - 0.0001, y - 0.0001],
          [x + 0.0001, y - 0.0001],
          [x + 0.0001, y + 0.0001],
          [x - 0.0001, y + 0.0001],
          [x - 0.0001, y - 0.0001],
        ],
      ],
    });
    expect(result.map((v) => v.id)).toEqual([u.id]);
  });
  it("filters visible bounds and landmark distances", () => {
    expect(filterUnits(seedUnits, defaults, null, [0, 0, 1, 1])).toHaveLength(
      0,
    );
    expect(
      filterUnits(seedUnits, { ...defaults, landmarkKm: 1 }).every(
        (u) => u.neighbourhood === "Naivasha Town",
      ),
    ).toBe(true);
  });
  it("expires stale confirmations and excludes occupied units", () => {
    expect(
      recentlyConfirmed(
        {
          ...seedUnits[0],
          availability: {
            ...seedUnits[0].availability,
            confirmedAt: new Date(Date.now() - 8 * 86400000).toISOString(),
          },
        },
        7,
      ),
    ).toBe(false);
    expect(recentlyConfirmed(seedUnits[8])).toBe(false);
  });
  it("propagates a landlord vacancy change into public search", () => {
    const previousUnits = useStore.getState().units;
    const original = seedUnits[0];
    useStore.setState({ units: [original] });
    useStore.getState().updateUnit({
      ...original,
      availability: { ...original.availability, status: "Occupied" },
    });
    expect(
      filterUnits(useStore.getState().units, defaults).some(
        (u) => u.id === original.id,
      ),
    ).toBe(false);
    useStore.setState({ units: previousUnits });
  });
});
