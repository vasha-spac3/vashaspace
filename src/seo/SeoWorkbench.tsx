import { useState } from "react";
import { editorialPages } from "./content";
import { site, type SeoOverride } from "./config";
import { getMetadata } from "./metadata";
import { seedUnits } from "../data/seed";
import { Button } from "../components/ui";
interface Drafts {
  pages: SeoOverride[];
  redirects: { from: string; to: string }[];
}
function initial(): Drafts {
  try {
    return (
      JSON.parse(localStorage.getItem("vashaspace-seo-drafts") || "null") || {
        pages: [],
        redirects: [],
      }
    );
  } catch {
    return { pages: [], redirects: [] };
  }
}
export default function SeoWorkbench() {
  const [drafts, setDrafts] = useState<Drafts>(initial);
  const [path, setPath] = useState("/guides/");
  const [notice, setNotice] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const meta = getMetadata(path, seedUnits);
  const draft = drafts.pages.find((p) => p.path === path) || {
    path,
    title: meta.title,
    description: meta.description,
    canonical: meta.canonical,
    socialImage: meta.image,
    noindex: true,
    published: false,
  };
  const update = (change: Partial<SeoOverride>) => {
    const next = {
      ...drafts,
      pages: [
        ...drafts.pages.filter((p) => p.path !== path),
        { ...draft, ...change },
      ],
    };
    setDrafts(next);
    localStorage.setItem("vashaspace-seo-drafts", JSON.stringify(next));
  };
  const exportDrafts = () => {
    const blob = new Blob([JSON.stringify(drafts, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "vashaspace-seo-drafts.json";
    a.click();
    URL.revokeObjectURL(url);
    setNotice(
      "Draft export downloaded. Review and merge it into the source before rebuilding.",
    );
  };
  const [preview, setPreview] = useState("");
  return (
    <div className="panel seo-workbench">
      <h2>Editorial & search settings</h2>
      <p>
        Local drafts only. These controls do not publish a page or change the
        deployed sitemap. The build remains the reviewed source of truth.
      </p>
      <div className="prototype-banner">
        Canonical origin: {site.origin} · Public indexing:{" "}
        {site.indexable
          ? "enabled for approved content"
          : "disabled for prototype"}
      </div>
      {notice && (
        <p role="status" className="inline-notice">
          {notice}
        </p>
      )}
      <form
        className="stack-form"
        onSubmit={(e) => {
          e.preventDefault();
          setNotice(
            "SEO draft saved locally. Export it for review and a source-controlled rebuild.",
          );
        }}
      >
        <label>
          Editorial page
          <select
            aria-label="SEO page"
            value={path}
            onChange={(e) => setPath(e.target.value)}
          >
            {editorialPages.map((p) => (
              <option value={p.path} key={p.path}>
                {p.title.split(" | ")[0]}
              </option>
            ))}
          </select>
        </label>
        <label>
          SEO title
          <input
            required
            maxLength={120}
            value={draft.title || ""}
            onChange={(e) => update({ title: e.target.value })}
          />
        </label>
        <label>
          Meta description
          <textarea
            required
            maxLength={300}
            value={draft.description || ""}
            onChange={(e) => update({ description: e.target.value })}
          />
        </label>
        <label>
          Canonical URL
          <input
            required
            type="url"
            pattern="https://vashaspace\.co\.ke/.*"
            value={draft.canonical || ""}
            onChange={(e) => update({ canonical: e.target.value })}
          />
        </label>
        <label>
          Social sharing image URL
          <input
            type="url"
            value={draft.socialImage || ""}
            onChange={(e) => update({ socialImage: e.target.value })}
          />
        </label>
        <div className="amenity-options">
          <label>
            <input
              type="checkbox"
              checked={Boolean(draft.noindex)}
              onChange={(e) => update({ noindex: e.target.checked })}
            />
            Noindex draft
          </label>
          <label>
            <input
              type="checkbox"
              checked={Boolean(draft.published)}
              onChange={(e) => update({ published: e.target.checked })}
            />
            Ready for editorial review
          </label>
        </div>
        <Button>Save SEO draft</Button>
      </form>
      <h3 style={{ marginTop: 30 }}>Redirect drafts</h3>
      <form
        className="stack-form"
        onSubmit={(e) => {
          e.preventDefault();
          const next = {
            ...drafts,
            redirects: [...drafts.redirects, { from, to }],
          };
          setDrafts(next);
          localStorage.setItem("vashaspace-seo-drafts", JSON.stringify(next));
          setFrom("");
          setTo("");
        }}
      >
        <div className="filter-form">
          <label>
            Old path
            <input
              required
              pattern="/[^?#]*"
              placeholder="/old-guide/"
              value={from}
              onChange={(e) => setFrom(e.target.value)}
            />
          </label>
          <label>
            New path
            <input
              required
              pattern="/[^?#]*"
              placeholder="/guides/"
              value={to}
              onChange={(e) => setTo(e.target.value)}
            />
          </label>
        </div>
        <Button variant="outline">Add redirect draft</Button>
      </form>
      {drafts.redirects.map((r, i) => (
        <p key={`${r.from}-${i}`}>
          {r.from} → {r.to}
        </p>
      ))}
      <div className="modal-actions">
        <Button variant="outline" onClick={exportDrafts}>
          Export editorial drafts
        </Button>
        <Button
          onClick={() =>
            setPreview(
              `<?xml version="1.0"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${drafts.pages
                .filter((p) => p.published && !p.noindex)
                .map(
                  (p) =>
                    `<url><loc>${p.canonical || site.origin + p.path}</loc></url>`,
                )
                .join("")}</urlset>`,
            )
          }
        >
          Preview draft sitemap
        </Button>
      </div>
      {preview && (
        <>
          <p className="muted">
            Preview only; production indexing still depends on reviewed source
            and the release setting.
          </p>
          <pre className="sitemap-preview">{preview}</pre>
        </>
      )}
    </div>
  );
}
