import { useState } from "react";
import { BedDouble, ImageIcon } from "lucide-react";

const categories = [
  { label: "Bedsitter", beds: 0, rent: 5000 },
  { label: "One-bedroom", beds: 1, rent: 10000 },
  { label: "Two-bedroom", beds: 2, rent: 18000 },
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
        Listing previews · Photos and building details are being added. Prices
        shown are planned monthly rents; availability is not confirmed.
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
            <div className="upcoming-image">
              <ImageIcon size={32} strokeWidth={1} aria-hidden="true" />
              <span>Image coming soon</span>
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
