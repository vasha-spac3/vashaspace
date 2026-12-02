import OptimizedImage from "../components/OptimizedImage";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import PhotoSwipeLightbox from "photoswipe/lightbox";
import "photoswipe/style.css";
import {
  ArrowLeft,
  ArrowUpRight,
  Heart,
  Share2,
  MapPin,
  BedDouble,
  Bath,
  Check,
  Expand,
  ShieldCheck,
} from "lucide-react";
import { useStore } from "../state/store";
import { money } from "../features/search/filter";
import { Modal, Button } from "../components/ui";
import { publicUnits, propertySlug } from "../seo/config";
const schema = z.object({
  name: z.string().min(2, "Enter at least two characters."),
  date: z
    .string()
    .min(1, "Choose a date.")
    .refine(
      (s) => s >= new Date().toISOString().slice(0, 10),
      "Choose today or a future date.",
    ),
});
export default function Detail() {
  const { slug, id: legacyId } = useParams();
  const unit = useStore((s) =>
    publicUnits(s.units).find(
      (u) => propertySlug(u) === slug || u.id === legacyId,
    ),
  );
  const id = unit?.id;
  const saved = useStore((s) => s.saved);
  const toggle = useStore((s) => s.toggleSave);
  const view = useStore((s) => s.view);
  const book = useStore((s) => s.book);
  const enquire = useStore((s) => s.enquire);
  const [open, setOpen] = useState(false);
  const [contact, setContact] = useState(false);
  const [message, setMessage] = useState("");
  const [notice, setNotice] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<z.infer<typeof schema>>({ resolver: zodResolver(schema) });
  useEffect(() => {
    if (id) view(id);
  }, [id, view]);
  useEffect(() => {
    const l = new PhotoSwipeLightbox({
      gallery: "#property-gallery",
      children: "a",
      pswpModule: () => import("photoswipe"),
    });
    l.init();
    return () => l.destroy();
  }, [id]);
  if (!unit)
    return (
      <main className="section">
        <h1>Space not found.</h1>
        <Link to="/explore">Return to the map</Link>
      </main>
    );
  return (
    <main className="detail-page">
      <nav aria-label="Breadcrumb" className="breadcrumbs">
        <Link to="/">Home</Link>
        <span>/</span>
        <Link to="/rent/naivasha/">Rent in Naivasha</Link>
        <span>/</span>
        <span aria-current="page">{unit.title}</span>
      </nav>
      <div className="detail-toolbar">
        <Link to="/explore">
          <ArrowLeft size={16} /> Back to discovery
        </Link>
        <span>
          {unit.publication?.isSample === false
            ? "PUBLISHED RENTAL UNIT"
            : "ILLUSTRATIVE SAMPLE LISTING"}
        </span>
        <div>
          <button onClick={() => toggle(unit.id)}>
            <Heart
              size={16}
              fill={saved.includes(unit.id) ? "currentColor" : "none"}
            />{" "}
            Save
          </button>
          <button
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(location.href);
                setNotice("Link copied.");
              } catch {
                setNotice(`Share this link: ${location.href}`);
              }
            }}
          >
            <Share2 size={16} /> Share
          </button>
        </div>
      </div>
      <div id="property-gallery" className="detail-gallery">
        {unit.media.map((m, i) => (
          <a
            key={m.id}
            href={m.url}
            data-pswp-width="1600"
            data-pswp-height="1067"
          >
            <OptimizedImage src={m.url} alt={m.alt} />
            {i === 0 && (
              <span className="gallery-expand">
                <Expand size={15} /> View gallery
              </span>
            )}
          </a>
        ))}
      </div>
      <div className="detail-content">
        <section>
          <span className="eyebrow">
            {unit.type.toUpperCase()} · {unit.neighbourhood.toUpperCase()}
          </span>
          <h1>{unit.title}</h1>
          <p className="location">
            <MapPin size={16} /> {unit.neighbourhood}, Naivasha · Approximate
            location
          </p>
          <div className="detail-specs">
            <span>
              <BedDouble />
              {unit.beds || "Studio"} bedrooms
            </span>
            <span>
              <Bath />
              {unit.baths} bathroom
            </span>
            <span>{unit.area} m² of possibility</span>
          </div>
          <h2>Room for your everyday.</h2>
          <p className="body-copy">{unit.description}</p>
          <h3>The essentials, considered.</h3>
          <div className="detail-amenities">
            {unit.amenities.map((a) => (
              <span key={a}>
                <Check size={17} />
                {a}
              </span>
            ))}
          </div>
          <div className="availability-box">
            <ShieldCheck size={25} />
            <div>
              <strong>{unit.availability.status}</strong>
              <p>
                Last confirmed{" "}
                {new Date(unit.availability.confirmedAt).toLocaleDateString()} ·{" "}
                {unit.availability.verified
                  ? "Sample verification recorded"
                  : "Unverified sample"}
              </p>
              <small>
                Available from {unit.availability.availableFrom}. Availability
                is illustrative.
              </small>
              {unit.publication?.updatedAt && (
                <p>
                  Listing updated{" "}
                  {new Date(unit.publication.updatedAt).toLocaleDateString(
                    "en-KE",
                  )}
                </p>
              )}
            </div>
          </div>
          <h2>Around the neighbourhood.</h2>
          <p className="body-copy">
            Explore {unit.neighbourhood} and the surrounding Naivasha area on
            the map. Nearby services and exact addresses need to be verified
            before a real viewing.
          </p>
          <Link
            className="text-link"
            to={`/explore?neighbourhood=${unit.neighbourhood}`}
          >
            Explore this neighbourhood <ArrowUpRight size={17} />
          </Link>
          <p className="photo-credit">
            Reference photographs from Unsplash. These images do not depict a
            verified Kenyan rental. No exact address is supplied.
          </p>
        </section>
        <aside className="booking-card">
          <span className="small-label">YOUR NEXT SPACE</span>
          <h2>
            KSh {money(unit.rent)}
            <small> / month</small>
          </h2>
          <div>
            <span>First month’s rent</span>
            <strong>KSh {money(unit.rent)}</strong>
          </div>
          <div>
            <span>Refundable deposit</span>
            <strong>KSh {money(unit.deposit)}</strong>
          </div>
          <div className="move-in">
            <span>Estimated move-in</span>
            <strong>KSh {money(unit.rent + unit.deposit)}</strong>
          </div>
          <small>
            Excludes utilities and any charges agreed with a landlord.
          </small>
          <Button
            disabled={unit.availability.status !== "Available"}
            onClick={() => setOpen(true)}
          >
            Request a viewing <ArrowUpRight size={17} />
          </Button>
          <Button variant="outline" onClick={() => setContact(true)}>
            Contact landlord
          </Button>
          <p>Local prototype only. No request is sent to a real landlord.</p>
          {notice && (
            <p className="inline-notice" role="status">
              {notice}
            </p>
          )}
        </aside>
      </div>
      <Modal
        open={open}
        onOpenChange={setOpen}
        title="Come see the possibilities."
      >
        <p className="muted">Save a sample viewing request on this device.</p>
        <form
          className="stack-form"
          onSubmit={handleSubmit((v) => {
            book({
              id: crypto.randomUUID(),
              unitId: unit.id,
              ...v,
              status: "Requested",
            });
            setNotice("Sample viewing saved. Find it in My space.");
            setOpen(false);
            reset();
          })}
        >
          <label>
            Your name
            <input {...register("name")} />
            <span className="field-error">{errors.name?.message}</span>
          </label>
          <label>
            Preferred date
            <input
              type="date"
              min={new Date().toISOString().slice(0, 10)}
              {...register("date")}
            />
            <span className="field-error">{errors.date?.message}</span>
          </label>
          <Button>Save sample request</Button>
        </form>
      </Modal>
      <Modal
        open={contact}
        onOpenChange={setContact}
        title="Start a conversation."
      >
        <p className="muted">
          This sample enquiry stays on this device. Contact information is not
          fabricated.
        </p>
        <form
          className="stack-form"
          onSubmit={(e) => {
            e.preventDefault();
            enquire(unit.id, message);
            setContact(false);
            setNotice("Sample enquiry saved in My space.");
            setMessage("");
          }}
        >
          <label>
            Your enquiry
            <textarea
              required
              minLength={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </label>
          <Button>Save sample enquiry</Button>
        </form>
      </Modal>
    </main>
  );
}
