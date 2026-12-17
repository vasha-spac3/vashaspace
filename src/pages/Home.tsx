import OptimizedImage from "../components/OptimizedImage";
import { useRef, useState, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowUpRight,
  ArrowRight,
  Search,
  MapPin,
  MoveUpRight,
} from "lucide-react";

import { useStore } from "../state/store";
import { photo, neighbourhoods } from "../data/seed";
import { recentlyConfirmed } from "../features/search/filter";
import PropertyCard from "../components/PropertyCard";
import UpcomingSpaces from "../components/UpcomingSpaces";
import { Wordmark } from "../components/Header";
import { useLandingMotion } from "./useLandingMotion";
import "./landing.css";
import { asset, publicUnits, propertyPath } from "../seo/config";

export default function Home() {
  const root = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const [area, setArea] = useState("");
  const [type, setType] = useState("");
  const allUnits = useStore((s) => s.units);
  const units = useMemo(() => publicUnits(allUnits), [allUnits]);
  const days = useStore((s) => s.reconfirmDays);
  useLandingMotion(root);
  return (
    <div ref={root} className="home-page noma-landing">
      <main>
        <div className="landing-journey" id="top">
          <div className="landing-pin">
            <section
              className="landing-destinations"
              id="neighbourhoods"
              aria-label="Explore Naivasha neighbourhoods"
            >
              <h2>
                Find your <em>neighbourhood.</em>
              </h2>
              <div className="landing-deck">
                {[0, 4, 6].map((idx, i) => (
                  <Link
                    key={idx}
                    className="landing-postcard"
                    style={{ "--card-index": i - 1 } as React.CSSProperties}
                    to={`/neighbourhoods/${neighbourhoods[idx].name.toLowerCase().replace(/ /g, "-")}/`}
                  >
                    <OptimizedImage
                      src={photo(i + 2, 700)}
                      alt=""
                      loading="lazy"
                    />
                    <span>{neighbourhoods[idx].name}</span>
                    <ArrowUpRight size={22} />
                  </Link>
                ))}
              </div>
              <p>Get to know the places you could call home.</p>
            </section>
            <section
              className="hero reference-hero landing-hero"
              aria-label="Find a home in Naivasha"
            >
              <OptimizedImage
                className="hero-image"
                src={asset("media/naivasha-painted-1800.webp")}
                width={1800}
                height={1000}
                sizes="100vw"
                srcSet={[480, 800, 1200, 1800]
                  .map(
                    (w) => `${asset(`media/naivasha-painted-${w}.webp`)} ${w}w`,
                  )
                  .join(", ")}
                alt="Painted interpretation of Lake Naivasha with papyrus, acacia trees and distant hills"
                fetchPriority="high"
              />
              <div className="hero-shade" />
              <div className="hero-copy">
                <span className="eyebrow light">
                  <span className="landing-sun" aria-hidden="true" />
                  ROOTED IN NAIVASHA. MADE FOR YOU.
                </span>
                <h1>
                  <span>A new place.</span>
                  <em>A Naivasha beginning.</em>
                </h1>
                <p>
                  Find a space that feels like you.
                  <br />
                  Real availability. Local insight. A better way home.
                </p>
                <a className="landing-find" href="#home-finder">
                  <Search size={18} />
                  Find my space <ArrowUpRight size={18} />
                </a>
              </div>
              <div className="landing-rail">
                <div>
                  <span>01 — A DIFFERENT WAY TO FIND HOME</span>
                  <strong>
                    <MapPin size={16} />
                    Naivasha, Kenya
                  </strong>
                </div>
                <button
                  type="button"
                  className="landing-scroll"
                  onClick={() => {
                    const journey =
                      root.current?.querySelector(".landing-journey");
                    if (journey)
                      window.scrollTo({
                        top:
                          journey.getBoundingClientRect().top +
                          window.scrollY +
                          (matchMedia("(prefers-reduced-motion: reduce)")
                            .matches
                            ? innerHeight
                            : journey.clientHeight - innerHeight),
                        behavior: matchMedia("(prefers-reduced-motion: reduce)")
                          .matches
                          ? "instant"
                          : "smooth",
                      });
                  }}
                >
                  <span aria-hidden="true" />
                  Scroll to explore
                </button>
                <span className="landing-art-credit">
                  Naivasha-inspired illustration · AI-generated artwork
                </span>
              </div>
            </section>
          </div>
        </div>
        <div className="landing-catalog">
          <div className="search-wrap" id="home-finder">
            <form
              className="home-search"
              onSubmit={(e) => {
                e.preventDefault();
                navigate(
                  `/explore?neighbourhood=${encodeURIComponent(area)}&type=${type}`,
                );
              }}
            >
              <div className="search-intro">
                <span className="small-label">YOUR NEXT CHAPTER</span>
                <strong>Where feels like home?</strong>
              </div>
              <label>
                <span>LOCATION</span>
                <select
                  aria-label="Search neighbourhood"
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                >
                  <option value="">All of Naivasha</option>
                  {neighbourhoods.map((n) => (
                    <option key={n.name}>{n.name}</option>
                  ))}
                </select>
              </label>
              <label>
                <span>PROPERTY TYPE</span>
                <select
                  aria-label="Search property type"
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                >
                  <option value="">Any space</option>
                  <option>Apartment</option>
                  <option>House</option>
                  <option>Studio</option>
                </select>
              </label>
              <button className="button primary">
                <Search size={17} /> Find my space <ArrowUpRight size={16} />
              </button>
            </form>

            <p className="landing-search-note">
              {units.length === 0
                ? "Building listings are being collected. Explore our rental guides below."
                : "An interactive prototype. All properties are samples."}
            </p>
          </div>
          <section className="section rental-intro">
            <span className="eyebrow">NAIVASHA RENTAL GUIDES</span>
            <h2>
              Houses for rent in Naivasha: start with the right questions.
            </h2>
            <p>
              VashaSpace helps you plan a rental search in Naivasha, Nakuru
              County. Compare neighbourhoods, prepare for a viewing and
              understand move-in costs before committing to a home. The platform
              is in development; no verified building listings are published
              yet.
            </p>
            <div className="rental-topic-links">
              <Link to="/rent/naivasha/">Renting in Naivasha</Link>
              <Link to="/rent/naivasha/bedsitters/">Bedsitters</Link>
              <Link to="/rent/naivasha/one-bedroom/">One-bedroom houses</Link>
              <Link to="/rent/naivasha/two-bedroom/">Two-bedroom houses</Link>
              <Link to="/rent/naivasha/affordable-apartments/">
                Apartment budgets
              </Link>
              <Link to="/guides/">Viewing checklists and rental guides</Link>
            </div>
            <p>
              Start with our guides to{" "}
              <Link to="/neighbourhoods/naivasha-town/">Naivasha Town</Link>,{" "}
              <Link to="/neighbourhoods/kabati/">Kabati</Link>,{" "}
              <Link to="/neighbourhoods/karagita/">Karagita</Link> and{" "}
              <Link to="/neighbourhoods/south-lake/">South Lake</Link>.
              Geographic references are linked on each neighbourhood page;
              confirm water, transport, security and exact access directly when
              viewing.
            </p>
            <p>
              Own or manage a building?{" "}
              <a
                href="https://wa.me/254728239324"
                target="_blank"
                rel="noopener noreferrer"
              >
                Contact VashaSpace on WhatsApp
              </a>{" "}
              to provide authorised photographs, location, rent and vacancy
              details for review before publication.
            </p>
          </section>
          <section className="section reveal">
            <div className="section-heading">
              <div>
                <span className="eyebrow">GOOD SPACES. NEW BEGINNINGS.</span>
                <h2>
                  Find your kind of <em>home.</em>
                </h2>
              </div>
              <Link
                className="text-link"
                to={units.length ? "/explore" : "/spaces/"}
              >
                Explore all spaces <ArrowUpRight size={17} />
              </Link>
            </div>
            {units.length === 0 ? (
              <UpcomingSpaces preview />
            ) : (
              <div className="property-grid">
                {units
                  .filter((u) => recentlyConfirmed(u, days))
                  .slice(0, 3)
                  .map((unit) => (
                    <PropertyCard
                      key={unit.id}
                      unit={unit}
                      onSelect={(id) =>
                        navigate(propertyPath(units.find((u) => u.id === id)!))
                      }
                    />
                  ))}
              </div>
            )}
          </section>
          <section className="neighbourhood-section section reveal">
            <div className="section-heading">
              <div>
                <span className="eyebrow">
                  A PLACE IS MORE THAN FOUR WALLS.
                </span>
                <h2>
                  Find your <em>neighbourhood.</em>
                </h2>
              </div>
              <p>
                From the energy of town to the calm of the lake.
                <br />
                Get to know the places you could call home.
              </p>
            </div>
            <div className="neighbourhood-grid">
              {[0, 4, 6, 1].map((idx, i) => (
                <Link
                  key={idx}
                  to={`/neighbourhoods/${neighbourhoods[idx].name.toLowerCase().replace(/ /g, "-")}/`}
                  className="neighbourhood-card"
                >
                  <OptimizedImage
                    src={photo(i + 2, 700)}
                    alt={`Illustrative atmosphere for ${neighbourhoods[idx].name}`}
                    loading="lazy"
                  />
                  <div>
                    <span>0{i + 1} / NAIVASHA</span>
                    <h3>{neighbourhoods[idx].name}</h3>
                    <p>{neighbourhoods[idx].description}</p>
                  </div>
                  <ArrowUpRight />
                </Link>
              ))}
            </div>
          </section>
        </div>
        <section
          className="landing-story"
          aria-labelledby="landing-story-title"
        >
          <div className="landing-story-frame">
            <div className="landing-ribbon" aria-hidden="true">
              <span>
                Naivasha <b>✳</b> Find your next space <b>✳</b> Naivasha{" "}
                <b>✳</b> Find your next space <b>✳</b>
              </span>
            </div>
            <img
              src={asset("media/naivasha-painted-1800.webp")}
              alt=""
              loading="lazy"
            />
            <div className="landing-story-copy">
              <span className="eyebrow light">
                <span className="landing-sun" aria-hidden="true" />
                MADE FOR NAIVASHA
              </span>
              <h2 id="landing-story-title">
                Find a space.
                <br />
                <em>Feel at home.</em>
              </h2>
              <p>
                From the energy of town to the calm of the lake. Get to know the
                places you could call home.
              </p>
              <Link className="landing-find" to="/spaces/">
                Explore all spaces <ArrowUpRight size={18} />
              </Link>
            </div>
          </div>
        </section>
        <div className="landing-lower">
          <section className="map-story reveal">
            <div className="map-story-art">
              <div className="map-grid" />
              <span className="lake-shape">
                LAKE
                <br />
                NAIVASHA
              </span>
              <span className="preview-label pl1">KSh 5,000</span>
              <span className="preview-label pl2">KSh 10,000</span>
              <span className="preview-label pl3">KSh 18,000</span>
              <span className="town-label">NAIVASHA</span>
              <Link to="/explore" className="button primary">
                Open interactive map <ArrowUpRight size={16} />
              </Link>
            </div>
            <div className="map-story-copy">
              <span className="eyebrow">LOOK AROUND. FEEL AT HOME.</span>
              <h2>
                Your search.
                <br />
                <em>Your boundaries.</em>
              </h2>
              <p>
                Some places just feel right. Explore the map, draw around an
                area you love, and discover the available spaces inside it.
              </p>
              <Link className="text-link" to="/explore">
                Find home on the map <ArrowRight size={17} />
              </Link>
              <div className="map-benefit">
                <MapPin />
                <span>
                  Local perspective.
                  <small>
                    Built for Naivasha, one neighbourhood at a time.
                  </small>
                </span>
              </div>
            </div>
          </section>
          <section className="section reveal">
            <div className="section-heading">
              <div>
                <span className="eyebrow">
                  LESS GUESSWORK. MORE POSSIBILITY.
                </span>
                <h2>
                  A simpler way <em>home.</em>
                </h2>
              </div>
            </div>
            <div className="steps">
              {[
                [
                  "01",
                  "Explore your possibilities",
                  "Search the map. Get to know the neighbourhood. Find what fits your life.",
                ],
                [
                  "02",
                  "Find a genuinely open door",
                  "See the availability status and when it was last confirmed.",
                ],
                [
                  "03",
                  "Make your next move",
                  "Save your favourites and request a viewing when you’re ready.",
                ],
              ].map(([n, t, d]) => (
                <div key={n}>
                  <span>
                    {n}
                    <MoveUpRight size={20} />
                  </span>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </div>
              ))}
            </div>
          </section>
          <section
            className={units.length ? "section fresh-section reveal" : "hidden"}
          >
            <div className="section-heading">
              <div>
                <span className="eyebrow">OPEN DOORS, RECENTLY CONFIRMED.</span>
                <h2>
                  Ready for your <em>next move.</em>
                </h2>
              </div>
              <span className="confirmation-note">
                <i /> Reconfirmation every {days} days
              </span>
            </div>
            <div className="property-grid">
              {units
                .filter((u) => recentlyConfirmed(u, days))
                .slice(3, 6)
                .map((unit) => (
                  <PropertyCard key={unit.id} unit={unit} />
                ))}
            </div>
          </section>
        </div>
      </main>
      <footer>
        <div className="landing-footer-links">
          <Link to="/spaces/">Find a space</Link>
          <Link to="/rent/naivasha/">Rent in Naivasha</Link>
          <Link to="/guides/">Rental guides</Link>
          <a href="#top">Back to top ↑</a>
        </div>
        <div className="landing-signature" aria-hidden="true">
          {"vashaspace".split("").map((letter, i) => (
            <span key={i}>{letter}</span>
          ))}
          <span className="landing-sun" />
        </div>
        <div className="footer-top">
          <Wordmark />
          <p>
            Find your next space.
            <br />
            Made for Naivasha.
          </p>
          <div>
            <Link to="/rent/naivasha/">Rent in Naivasha</Link>
            <Link to="/guides/">Rental guides</Link>
            <Link to="/admin">Admin prototype</Link>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} VashaSpace</span>
          <span>
            Naivasha-inspired artwork · Reference photos are not property
            listings
          </span>
          <span>NAIVASHA, KENYA ↗</span>
        </div>
      </footer>
    </div>
  );
}
