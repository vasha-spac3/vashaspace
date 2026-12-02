import OptimizedImage from "./OptimizedImage";
import { Heart, BedDouble, Bath, ArrowUpRight, MapPin } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useStore } from "../state/store";
import { money, recentlyConfirmed } from "../features/search/filter";
import type { RentalUnit } from "../models";
import { propertyPath } from "../seo/config";
export default function PropertyCard({
  unit,
  onSelect,
  selected = false,
}: {
  unit: RentalUnit;
  onSelect?: (id: string) => void;
  selected?: boolean;
}) {
  const saved = useStore((s) => s.saved.includes(unit.id));
  const toggle = useStore((s) => s.toggleSave);
  const navigate = useNavigate();
  const policy = useStore((s) => s.reconfirmDays);
  return (
    <article className={`property-card ${selected ? "selected" : ""}`}>
      <div className="card-photo">
        <button
          className="photo-select"
          onClick={() =>
            onSelect ? onSelect(unit.id) : navigate(propertyPath(unit))
          }
          aria-label={`Select ${unit.title}`}
        >
          <OptimizedImage
            src={unit.media[0].url}
            srcSet={
              unit.media[0].url.includes("images.unsplash.com")
                ? `${unit.media[0].url.replace(/w=\d+/, "w=480")} 480w, ${unit.media[0].url} 1000w`
                : undefined
            }
            sizes="(max-width:760px) 90vw, 33vw"
            alt={unit.media[0].alt}
            loading="lazy"
          />
        </button>
        <span className="availability">
          <i />
          {recentlyConfirmed(unit, policy)
            ? "Recently confirmed"
            : unit.availability.status}
        </span>
        <button
          className={`save ${saved ? "saved" : ""}`}
          aria-label={saved ? "Unsave property" : "Save property"}
          onClick={() => toggle(unit.id)}
        >
          <Heart size={17} fill={saved ? "currentColor" : "none"} />
        </button>
      </div>
      <div className="card-body">
        <div className="price">
          KSh {money(unit.rent)}
          <small> / month</small>
        </div>
        <Link to={propertyPath(unit)} className="card-title">
          {unit.title}
          <ArrowUpRight size={16} />
        </Link>
        <p className="location">
          <MapPin size={12} />
          {unit.neighbourhood}, Naivasha
        </p>
        <div className="specs">
          <span>
            <BedDouble size={14} />
            {unit.beds || "Studio"}
          </span>
          <span>
            <Bath size={14} />
            {unit.baths}
          </span>
          <span>{unit.area} m²</span>
          <span>{unit.type}</span>
        </div>
      </div>
    </article>
  );
}
