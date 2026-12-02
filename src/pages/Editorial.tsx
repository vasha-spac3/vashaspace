import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight, ArrowRight, BookOpen, MapPin } from "lucide-react";
import {
  editorialPages,
  guides,
  neighbourhoodPages,
  rentalPages,
} from "../seo/content";
import { useStore } from "../state/store";
import { publicUnits } from "../seo/config";
import PropertyCard from "../components/PropertyCard";
export default function Editorial() {
  const location = useLocation();
  const path = location.pathname.replace(/\/?$/, "/");
  const page = editorialPages.find((p) => p.path === path);
  const units = useStore((s) => s.units);
  if (!page)
    return (
      <main className="section">
        <h1>Guide not found.</h1>
      </main>
    );
  const filtered = publicUnits(units).filter(
    (u) =>
      u.availability.status === "Available" &&
      (!page.area || u.neighbourhood === page.area) &&
      (page.beds === undefined || u.beds === page.beds) &&
      (!page.type || u.type === page.type),
  );
  return (
    <>
      <main className="editorial-page">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <Link
            to={
              page.kind === "guide" || page.kind === "guide-index"
                ? "/guides/"
                : "/rent/naivasha/"
            }
          >
            {page.kind === "guide" || page.kind === "guide-index"
              ? "Rental guides"
              : "Rent in Naivasha"}
          </Link>
          {page.path !== "/guides/" && page.path !== "/rent/naivasha/" && (
            <>
              <span>/</span>
              <span aria-current="page">
                {page.area || page.title.split(" | ")[0]}
              </span>
            </>
          )}
        </nav>
        <header className="editorial-hero">
          <span className="eyebrow">{page.eyebrow}</span>
          <h1>{page.heading}</h1>
          <p>{page.intro}</p>
          <small>Reviewed {page.reviewed} · VashaSpace editorial</small>
        </header>
        <div className="editorial-layout">
          <article>
            {page.sections.map((section) => (
              <section key={section.heading}>
                <h2>{section.heading}</h2>
                {section.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
                {section.checklist && (
                  <ul>
                    {section.checklist.map((v) => (
                      <li key={v}>{v}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
            {page.sources && (
              <section className="editorial-sources">
                <h2>Geographic references</h2>
                <p>
                  These sources establish broad geographic context, not the
                  availability, exact location or condition of a rental.
                </p>
                {page.sources.map((s) => (
                  <a
                    key={s.url}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {s.label}
                    <ArrowUpRight size={14} />
                  </a>
                ))}
              </section>
            )}
            {page.kind === "guide-index" && (
              <div className="journal-grid">
                {guides.map((g, i) => (
                  <Link key={g.path} to={g.path} className="journal-card">
                    <span className="small-label">RENTAL GUIDE / 0{i + 1}</span>
                    <h2>{g.title.split(" | ")[0]}</h2>
                    <p>{g.intro}</p>
                    <span className="text-link">
                      Read the guide <ArrowUpRight size={16} />
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </article>
          <aside className="editorial-aside">
            <BookOpen size={22} />
            <h2>Make your next move a considered one.</h2>
            <p>
              Explore the map, compare spaces and keep useful questions close
              by.
            </p>
            <Link
              to={`/explore/${page.area ? `?neighbourhood=${encodeURIComponent(page.area)}` : page.beds !== undefined ? `?beds=${page.beds}` : page.type ? `?type=${page.type}` : ""}`}
              className="button primary"
            >
              Open discovery <ArrowUpRight size={16} />
            </Link>
            <h3>Explore Naivasha</h3>
            {neighbourhoodPages.map((p) => (
              <Link to={p.path} key={p.path}>
                {p.area}
                <ArrowRight size={12} />
              </Link>
            ))}
          </aside>
        </div>
        {page.kind !== "guide" && page.kind !== "guide-index" && (
          <section className="editorial-listings">
            <div className="section-heading">
              <div>
                <span className="eyebrow">EXPLORE THE POSSIBILITIES</span>
                <h2>
                  {filtered.some((u) => u.publication?.isSample === false)
                    ? "Published spaces."
                    : "An honest look at the prototype."}
                </h2>
              </div>
              <Link to="/explore/" className="text-link">
                Open the map <MapPin size={15} />
              </Link>
            </div>
            <p className="prototype-copy">
              {filtered.length
                ? "Illustrative inventory is labelled sample. Sample rentals, prices and availability are fictional and must not inform a real rental decision."
                : "No verified live rental units have been published here yet. Use the guides to prepare your search; availability will appear only after real listings are reviewed and published."}
            </p>
            <div className="property-grid">
              {filtered.slice(0, 6).map((u) => (
                <PropertyCard key={u.id} unit={u} />
              ))}
            </div>
          </section>
        )}
        <section className="related-content">
          <h2>Keep exploring.</h2>
          <div>
            {(page.kind === "guide" || page.kind === "guide-index"
              ? rentalPages
              : guides
            )
              .filter((p) => p.path !== page.path)
              .map((p) => (
                <Link key={p.path} to={p.path}>
                  {p.title.split(" | ")[0]} <ArrowUpRight size={15} />
                </Link>
              ))}
          </div>
        </section>
      </main>
      <footer className="editorial-footer">
        <Link to="/">VashaSpace · Find your next space.</Link>
        <Link to="/guides/">Rental guides</Link>
        <Link to="/rent/naivasha/">Rent in Naivasha</Link>
        <span>© {new Date().getFullYear()} VashaSpace</span>
      </footer>
    </>
  );
}
