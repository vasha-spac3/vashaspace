import { z } from "zod";
const status = z.enum([
  "Available",
  "Occupied",
  "Reserved",
  "Upcoming vacancy",
  "Unconfirmed",
]);
const schema = z.object({
  id: z.string().min(1),
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  title: z.string().min(5),
  buildingId: z.string().min(1),
  neighbourhood: z.string().min(2),
  coordinates: z.tuple([
    z.number().min(-180).max(180),
    z.number().min(-90).max(90),
  ]),
  rent: z.number().positive(),
  deposit: z.number().nonnegative(),
  beds: z.number().int().nonnegative(),
  baths: z.number().int().positive(),
  area: z.number().positive(),
  type: z.enum(["House", "Apartment", "Studio"]),
  description: z.string().min(50),
  amenities: z.array(
    z.enum([
      "Parking",
      "Water",
      "Internet",
      "Security",
      "Furnished",
      "Pet-friendly",
    ]),
  ),
  availability: z.object({
    status,
    confirmedAt: z.iso.datetime(),
    availableFrom: z.iso.date(),
    verified: z.boolean(),
    responsibleId: z.string().min(1),
    history: z.array(z.object({ status, at: z.iso.datetime() })),
  }),
  media: z
    .array(
      z.object({
        id: z.string(),
        url: z
          .url()
          .refine(
            (v) => v.startsWith("https://"),
            "Published media must use HTTPS.",
          ),
        alt: z.string().min(5),
        attribution: z.string().min(3),
        type: z.enum(["image", "video", "360"]),
      }),
    )
    .min(1),
  publication: z.object({
    status: z.enum(["draft", "published", "deleted"]),
    isSample: z.literal(false),
    contentVerified: z.boolean(),
    updatedAt: z.iso.datetime(),
    seo: z
      .object({
        title: z.string().optional(),
        description: z.string().optional(),
        socialImage: z.url().optional(),
        noindex: z.boolean().optional(),
      })
      .optional(),
  }),
});

export const validatePublishedSnapshot = (records: unknown) =>
  z.array(schema).parse(records);
