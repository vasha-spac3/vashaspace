import sharp from "sharp";
import { mkdir, writeFile } from "node:fs/promises";
const ids = [
  "photo-1600210492486-724fe5c67fb0",
  "photo-1600607687920-4e2a09cf159d",
  "photo-1600566753086-00f18fb6b3ea",
  "photo-1600047509807-ba8f99d2cdde",
  "photo-1600585154340-be6161a56a0c",
  "photo-1600607687939-ce8a6c25118c",
];
await mkdir("public/media", { recursive: true });
for (const [i, id] of ids.entries()) {
  const response = await fetch(
    `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1800&q=90`,
  );
  if (!response.ok) throw new Error(`Image ${id}: ${response.status}`);
  const original = Buffer.from(await response.arrayBuffer());
  for (const width of [480, 800, 1200, 1800]) {
    const input = sharp(original).resize({ width, withoutEnlargement: true });
    await input
      .clone()
      .webp({ quality: 75 })
      .toFile(`public/media/property-${i}-${width}.webp`);
    await input
      .clone()
      .avif({ quality: 45, effort: 4 })
      .toFile(`public/media/property-${i}-${width}.avif`);
  }
  console.log(`Optimized reference photograph ${i + 1}/6`);
}
await writeFile(
  "public/media/credits.json",
  JSON.stringify(
    ids.map((id, i) => ({
      asset: `property-${i}`,
      source: `https://images.unsplash.com/${id}`,
      usage:
        "Unsplash architectural reference, not a photograph of a verified listing",
    })),
    null,
    2,
  ),
);
