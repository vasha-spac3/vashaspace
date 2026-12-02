import OptimizedImage from "../components/OptimizedImage";
import { useMemo, useState, useRef } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  Search,
  SlidersHorizontal,
  X,
  MapPin,
  ArrowUpRight,
  BedDouble,
  Bath,
  Heart,
  Check,
  Map as MapIcon,
  List,
  ChevronDown,
} from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";
import type { Polygon } from "geojson";
import { useQuery } from "@tanstack/react-query";
import { repository } from "../services/repository";
import { useStore } from "../state/store";
import PropertyMap from "../features/map/PropertyMap";
import {
  filterUnits,
  defaults,
  money,
  type Filters,
} from "../features/search/filter";
import { neighbourhoods } from "../data/seed";
import { Modal, Button } from "../components/ui";
import PropertyCard from "../components/PropertyCard";
import type { Amenity } from "../models";
import { publicUnits, propertyPath } from "../seo/config";
export default function Explore() {
  const [params] = useSearchParams();
  const savedSearch = useStore((s) =>
    s.searches.find((v) => v.id === params.get("search")),
  );
  const [filters, setFilters] = useState<Filters>({
    ...defaults,
    neighbourhood: params.get("neighbourhood") || "",
    type: params.get("type") || "",
    query: params.get("q") || "",
    beds: params.get("beds") || "",
    ...(savedSearch ? (JSON.parse(savedSearch.query) as Filters) : {}),
  });
  const [selected, setSelected] = useState("unit-1");
  const [polygon, setPolygon] = useState<Polygon | null>(null);
  const [bounds, setBounds] = useState<number[] | null>(null);
  const [filterOpen, setFilterOpen] = useState(false);
  const [mobileList, setMobileList] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [notice, setNotice] = useState("");
  const sheetY = useRef(0);
  const [mapVersion, setMapVersion] = useState(0);
  const [embla] = useEmblaCarousel({ align: "start", dragFree: true });
  const allUnits = useStore((s) => s.units);
  const units = useMemo(() => publicUnits(allUnits), [allUnits]);
  const saved = useStore((s) => s.saved);
  const toggle = useStore((s) => s.toggleSave);
  const saveSearch = useStore((s) => s.saveSearch);
  useQuery({ queryKey: ["units"], queryFn: () => repository.listUnits() });
  const results = useMemo(
    () => filterUnits(units, filters, polygon, bounds),
    [units, filters, polygon, bounds],
  );
  const unit = results.find((u) => u.id === selected) || results[0];
  const set = <K extends keyof Filters>(key: K, value: Filters[K]) =>
    setFilters((f) => ({ ...f, [key]: value }));
  return (
    <main
      className={`discovery ${mobileList ? "show-list" : ""} ${collapsed ? "panel-collapsed" : ""}`}
    >
      <div className="discovery-top">
        <div>
          <span className="eyebrow">FIND YOUR NEXT SPACE</span>
          <h1>
            Somewhere that feels <em>like you.</em>
          </h1>
        </div>
        <p>
          <i className="status-dot" /> {results.length} sample spaces to explore
          in Naivasha
        </p>
      </div>
      <div className="discovery-workspace">
        <section className="map-column" aria-label="Property map and search">
          <div className="map-filters">
            <label className="map-search">
              <Search size={17} />
              <input
                aria-label="Search properties"
                placeholder="Where in Naivasha?"
                value={filters.query}
                onChange={(e) => set("query", e.target.value)}
              />
              {filters.query && (
                <button
                  aria-label="Clear search"
                  onClick={() => set("query", "")}
                >
                  <X size={15} />
                </button>
              )}
            </label>
            <div className="filter-chips">
              <button onClick={() => setFilterOpen(true)}>
                KSh {money(filters.min)}–{money(filters.max)}{" "}
                <ChevronDown size={12} />
              </button>
              <select
                aria-label="Property type"
                value={filters.type}
                onChange={(e) => set("type", e.target.value)}
              >
                <option value="">Property type</option>
                <option>Apartment</option>
                <option>House</option>
                <option>Studio</option>
              </select>
              <select
                aria-label="Bedrooms"
                value={filters.beds}
                onChange={(e) => set("beds", e.target.value)}
              >
                <option value="">Bedrooms</option>
                {[0, 1, 2, 3].map((n) => (
                  <option value={n} key={n}>
                    {n === 0 ? "Studio" : `${n} beds`}
                  </option>
                ))}
              </select>
              <button onClick={() => setFilterOpen(true)}>
                <SlidersHorizontal size={14} /> Filters
              </button>
            </div>
          </div>
          <PropertyMap
            key={mapVersion}
            autoFitKey={JSON.stringify(filters)}
            units={results}
            selected={unit?.id || ""}
            onSelect={setSelected}
            onPolygon={setPolygon}
            onBounds={setBounds}
          />
          {bounds && (
            <button className="clear-area" onClick={() => setBounds(null)}>
              Clear visible-area filter <X size={12} />
            </button>
          )}
          <button
            className="collapse-panel"
            aria-label="Toggle property panel"
            onClick={() => setCollapsed(!collapsed)}
          >
            {collapsed ? "Show spaces ←" : "→"}
          </button>
        </section>
        <section className="results-panel">
          <button
            className="sheet-handle"
            aria-label={
              mobileList
                ? "Collapse property results"
                : "Expand property results"
            }
            onClick={() => setMobileList(!mobileList)}
            onTouchStart={(e) => {
              sheetY.current = e.touches[0].clientY;
            }}
            onTouchEnd={(e) => {
              const dy = e.changedTouches[0].clientY - sheetY.current;
              if (Math.abs(dy) > 25) setMobileList(dy < 0);
            }}
          >
            <span />
          </button>
          <div className="results-heading">
            <span>{results.length} spaces. Endless possibilities.</span>
            <button
              onClick={() => {
                saveSearch("My Naivasha search", JSON.stringify(filters));
                setNotice("Search saved in My space.");
              }}
            >
              Save search <Heart size={14} />
            </button>
          </div>
          {notice && (
            <p role="status" className="inline-notice">
              {notice}
            </p>
          )}
          {unit ? (
            <>
              <article className="selected-property">
                <div className="selected-image">
                  <Link to={propertyPath(unit)}>
                    <OptimizedImage
                      src={unit.media[0].url}
                      alt={unit.media[0].alt}
                    />
                  </Link>
                  <span className="availability">
                    <i />
                    {unit.availability.status}
                  </span>
                  <button
                    className={`save ${saved.includes(unit.id) ? "saved" : ""}`}
                    aria-label="Save selected property"
                    onClick={() => toggle(unit.id)}
                  >
                    <Heart
                      size={18}
                      fill={saved.includes(unit.id) ? "currentColor" : "none"}
                    />
                  </button>
                  <span className="image-counter">1 / {unit.media.length}</span>
                </div>
                <div className="selected-copy">
                  <span className="small-label">
                    YOUR NEXT CHAPTER STARTS HERE
                  </span>
                  <Link to={propertyPath(unit)}>
                    <h2>{unit.title}</h2>
                  </Link>
                  <p className="location">
                    <MapPin size={13} />
                    {unit.neighbourhood}, Naivasha · Approx. location
                  </p>
                  <div className="specs">
                    <span>
                      <BedDouble size={16} />
                      {unit.beds || "Studio"} beds
                    </span>
                    <span>
                      <Bath size={16} />
                      {unit.baths} bath
                    </span>
                    <span>{unit.area} m²</span>
                  </div>
                  <p className="selected-description">
                    Natural light. Thoughtful spaces. A little room to make it
                    yours.
                  </p>
                  <div className="selected-price">
                    <strong>
                      KSh {money(unit.rent)}
                      <small> / month</small>
                    </strong>
                    <span>Sample rental</span>
                  </div>
                  <Link to={propertyPath(unit)} className="button primary">
                    Take a closer look <ArrowUpRight size={17} />
                  </Link>
                  <p className="confirmed">
                    <Check size={12} /> Last confirmed{" "}
                    {new Date(unit.availability.confirmedAt).toLocaleDateString(
                      "en-KE",
                      { day: "numeric", month: "short" },
                    )}{" "}
                    · sample data
                  </p>
                </div>
              </article>
              <div className="more-spaces">
                <h3>
                  A few more possibilities <span>Drag to explore →</span>
                </h3>
                <div className="embla" ref={embla}>
                  <div className="embla-container">
                    {results.map((u) => (
                      <div className="embla-slide" key={u.id}>
                        <PropertyCard
                          unit={u}
                          onSelect={setSelected}
                          selected={unit.id === u.id}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="empty-state">
              <Search size={30} />
              <h2>A little too specific?</h2>
              <p>Try a wider area or adjust your filters.</p>
              <Button
                onClick={() => {
                  setFilters(defaults);
                  setPolygon(null);
                  setMapVersion((v) => v + 1);
                  setBounds(null);
                }}
              >
                Reset search filters
              </Button>
            </div>
          )}
        </section>
      </div>
      <button
        className="mobile-view-toggle button primary"
        onClick={() => setMobileList(!mobileList)}
      >
        {mobileList ? <MapIcon size={17} /> : <List size={17} />}{" "}
        {mobileList ? "Show map" : `Show ${results.length} spaces`}
      </button>
      <Modal
        open={filterOpen}
        onOpenChange={setFilterOpen}
        title="Make room for what matters."
      >
        <p className="muted">
          Refine your search. Every filter uses the sample inventory.
        </p>
        <div className="filter-form">
          <label>
            Minimum rent (KSh)
            <input
              type="number"
              min="0"
              value={filters.min}
              onChange={(e) => set("min", Number(e.target.value))}
            />
          </label>
          <label>
            Maximum rent (KSh)
            <input
              type="number"
              min="0"
              value={filters.max}
              onChange={(e) => set("max", Number(e.target.value))}
            />
          </label>
          <label>
            Neighbourhood
            <select
              value={filters.neighbourhood}
              onChange={(e) => set("neighbourhood", e.target.value)}
            >
              <option value="">All neighbourhoods</option>
              {neighbourhoods.map((n) => (
                <option key={n.name}>{n.name}</option>
              ))}
            </select>
          </label>
          <label>
            Bathrooms
            <select
              value={filters.baths}
              onChange={(e) => set("baths", e.target.value)}
            >
              <option value="">Any</option>
              <option value="1">1+</option>
              <option value="2">2+</option>
            </select>
          </label>
          <label>
            Availability
            <select
              value={filters.status}
              onChange={(e) => set("status", e.target.value)}
            >
              <option value="">Any status</option>
              {[
                "Available",
                "Occupied",
                "Reserved",
                "Upcoming vacancy",
                "Unconfirmed",
              ].map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>
          <label>
            Distance from Naivasha town
            <select
              value={filters.landmarkKm}
              onChange={(e) => set("landmarkKm", Number(e.target.value))}
            >
              <option value="0">Any distance</option>
              {[1, 3, 5, 10, 25, 50].map((n) => (
                <option value={n} key={n}>
                  Within {n} km
                </option>
              ))}
            </select>
          </label>
        </div>
        <h3>The everyday essentials</h3>
        <div className="amenity-options">
          {(
            [
              "Parking",
              "Water",
              "Internet",
              "Security",
              "Furnished",
              "Pet-friendly",
            ] as Amenity[]
          ).map((a) => (
            <label key={a}>
              <input
                type="checkbox"
                checked={filters.amenities.includes(a)}
                onChange={() =>
                  set(
                    "amenities",
                    filters.amenities.includes(a)
                      ? filters.amenities.filter((v) => v !== a)
                      : [...filters.amenities, a],
                  )
                }
              />
              {a}
            </label>
          ))}
        </div>
        <div className="modal-actions">
          <Button variant="ghost" onClick={() => setFilters(defaults)}>
            Reset filters
          </Button>
          <Button onClick={() => setFilterOpen(false)}>
            Show {results.length} spaces <ArrowRightIcon />
          </Button>
        </div>
      </Modal>
    </main>
  );
}
function ArrowRightIcon() {
  return <ArrowUpRight size={17} />;
}
