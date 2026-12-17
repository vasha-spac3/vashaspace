import { useState } from "react";
import { BedDouble } from "lucide-react";
import { asset } from "../seo/config";

const categories = [
  { label: "Bedsitter", beds: 0, rent: 5000, image: "bedsitter" },
  { label: "One-bedroom", beds: 1, rent: 10000, image: "one-bedroom" },
  { label: "Two-bedroom", beds: 2, rent: 18000, image: "two-bedroom" },
];
export const upcomingSpaces = Array.from({ length: 50 }, (_, index) => ({
  ...categories[index % 3],
  id: `upcoming-${index + 1}`,
  number: String(Math.floor(index / 3) + 1).padStart(2, "0"),
}));

export default function UpcomingSpaces({
  preview = false,
}: {
  preview?: boolean;
}) {
  const [beds, setBeds] = useState<number | null>(null);
  const spaces = upcomingSpaces.filter(
    (space) => beds === null || space.beds === beds,
  );
  return (
    <div className="upcoming-spaces">
      <p className="prototype-copy">
        Listing previews · Images are illustrative placeholders. Actual photos
        and building details are being added. Prices shown are planned monthly
        rents; availability is not confirmed.
      </p>
      {!preview && (
        <div className="upcoming-filters" aria-label="Filter listing previews">
          <button
            type="button"
            aria-pressed={beds === null}
            onClick={() => setBeds(null)}
          >
            All spaces (50)
          </button>
          {categories.map((category) => (
            <button
              type="button"
              key={category.beds}
              aria-pressed={beds === category.beds}
              onClick={() => setBeds(category.beds)}
            >
              {category.label} (
              {
                upcomingSpaces.filter((space) => space.beds === category.beds)
                  .length
              }
              )
            </button>
          ))}
        </div>
      )}
      <div className="property-grid upcoming-grid">
        {(preview ? spaces.slice(0, 6) : spaces).map((space) => (
          <article className="property-card upcoming-card" key={space.id}>
            <div className="upcoming-image has-placeholder-image">
              <img
                src={asset(`media/placeholder-${space.image}-800.webp`)}
                srcSet={[480, 800, 1200]
                  .map(
                    (width) =>
                      `${asset(`media/placeholder-${space.image}-${width}.webp`)} ${width}w`,
                  )
                  .join(", ")}
                sizes={
                  preview
                    ? "(max-width:760px) 88vw, 44vw"
                    : "(max-width:760px) 90vw, 33vw"
                }
                width={1200}
                height={800}
                loading="lazy"
                decoding="async"
                alt={`Illustrative ${space.label.toLowerCase()} interior; actual property photos coming soon`}
              />
              <span>Illustrative image</span>
            </div>
            <div className="card-body">
              <div className="price">
                KSh {space.rent.toLocaleString("en-KE")}
                <small> / month</small>
              </div>
              <h3 className="card-title">
                {space.label} · {space.number}
              </h3>
              <p className="location">Naivasha · Location coming soon</p>
              <div className="specs">
                <span>
                  <BedDouble size={14} aria-hidden="true" />
                  {space.label}
                </span>
                <span>Details coming soon</span>
              </div>
              <p className="upcoming-status">Availability to be confirmed</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
