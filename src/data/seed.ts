import type { Building, Neighbourhood, RentalUnit } from "../models";
export const neighbourhoods: Neighbourhood[] = [
  ["Naivasha Town", 36.4333, -0.7167, "The connected heart of Naivasha."],
  ["Kabati", 36.443, -0.701, "Everyday convenience, close to town."],
  ["Kayole", 36.455, -0.729, "Space for a slower pace."],
  ["Kihoto", 36.429, -0.742, "Lakeside living, closer to nature."],
  ["Karagita", 36.417, -0.775, "A lively community near the lake."],
  ["Mirera", 36.449, -0.783, "Room to grow and settle."],
  ["South Lake", 36.376, -0.814, "Open skies and green surroundings."],
  ["Kinamba", 36.48, -0.673, "A quieter corner of Naivasha."],
  ["Maraigushu", 36.526, -0.799, "Countryside on your doorstep."],
  ["Mai Mahiu", 36.587, -0.981, "At the gateway to the Rift Valley."],
].map(([name, lng, lat, description]) => ({
  name: String(name),
  coordinates: [Number(lng), Number(lat)],
  approximate: name !== "Naivasha Town",
  description: String(description),
}));
export const photos = [
  "photo-1600210492486-724fe5c67fb0",
  "photo-1600607687920-4e2a09cf159d",
  "photo-1600566753086-00f18fb6b3ea",
  "photo-1600047509807-ba8f99d2cdde",
  "photo-1600585154340-be6161a56a0c",
  "photo-1600607687939-ce8a6c25118c",
];
export const photo = (n: number, w = 1000) =>
  `${import.meta.env.BASE_URL}media/property-${n % photos.length}-${w <= 480 ? 480 : w <= 800 ? 800 : w <= 1200 ? 1200 : 1800}.webp`;
export const buildings: Building[] = neighbourhoods.map((n, i) => ({
  id: `b${i}`,
  name: `${n.name} sample residences`,
  neighbourhood: n.name,
  landlordId: "demo-landlord",
}));
const titles = [
  "A little more room to live.",
  "Light, space & a fresh start.",
  "Your quiet corner of Naivasha.",
  "A place to put down roots.",
  "Slow mornings start here.",
  "Made for everyday living.",
];
export const seedUnits: RentalUnit[] = Array.from({ length: 24 }, (_, i) => {
  const n = neighbourhoods[i % 10];
  const beds = [2, 1, 3, 0, 2, 1][i % 6];
  const rent =
    [18500, 12000, 32000, 7500, 24000, 15000][i % 6] +
    Math.floor(i / 10) * 1000;
  const status =
    i === 8
      ? "Occupied"
      : i === 13
        ? "Reserved"
        : i === 17
          ? "Upcoming vacancy"
          : i === 21
            ? "Unconfirmed"
            : "Available";
  return {
    id: `unit-${i + 1}`,
    slug: `${beds === 0 ? "studio" : `${beds}-bedroom`}-${beds === 0 ? "studio" : i % 3 === 2 ? "house" : "apartment"}-${n.name.toLowerCase().replace(/ /g, "-")}-unit-${i + 1}`,
    publication: {
      status: "draft",
      isSample: true,
      contentVerified: false,
      updatedAt: "2026-12-02",
    },
    buildingId: `b${i % 10}`,
    title: titles[i % 6],
    neighbourhood: n.name,
    coordinates: [
      n.coordinates[0] + ((i % 3) - 1) * 0.003,
      n.coordinates[1] + ((i % 4) - 1.5) * 0.002,
    ],
    rent,
    deposit: rent,
    beds,
    baths: beds > 2 ? 2 : 1,
    area: 38 + beds * 21,
    type: beds === 0 ? "Studio" : i % 3 === 2 ? "House" : "Apartment",
    amenities: [
      "Water",
      "Security",
      ...(i % 2 === 0 ? ["Parking" as const, "Internet" as const] : []),
      ...(i % 3 === 0 ? ["Pet-friendly" as const] : []),
      ...(i % 5 === 0 ? ["Furnished" as const] : []),
    ],
    description:
      "Thoughtfully proportioned spaces, generous natural light and room to make it your own. This illustrative rental shows how VashaSpace brings availability, location and the details that matter into one place. Photographs are international architectural references, not this property.",
    availability: {
      status,
      confirmedAt: new Date(
        Date.now() - (i === 22 ? 9 : i % 5) * 86400000,
      ).toISOString(),
      availableFrom: new Date().toISOString().slice(0, 10),
      verified: i % 4 !== 0,
      responsibleId: "demo-landlord",
      history: [],
    },
    media: [0, 1, 2].map((v) => ({
      id: `img-${i}-${v}`,
      url: photo(i + v),
      alt: "Illustrative architectural interior — not an actual listing",
      type: "image",
      attribution: "Unsplash reference photography",
    })),
  };
});
