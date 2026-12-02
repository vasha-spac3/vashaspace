import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useStore } from "../state/store";
import { getMetadata, safeJson } from "./metadata";
import { initializeMonitoring, trackPublicPage } from "../services/telemetry";
export default function Seo() {
  const { pathname, search } = useLocation();
  const units = useStore((s) => s.units);
  useEffect(() => {
    const m = getMetadata(pathname, units, search);
    document.title = m.title;
    void initializeMonitoring().then(() => trackPublicPage(pathname));
    function meta(key: string, value: string, property = false) {
      const attr = property ? "property" : "name";
      let el = document.head.querySelector<HTMLMetaElement>(
        `meta[${attr}="${key}"]`,
      );
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, key);
        document.head.append(el);
      }
      el.content = value;
    }
    meta("description", m.description);
    meta("robots", m.robots);
    let link = document.head.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]',
    );
    if (!link) {
      link = document.createElement("link");
      link.rel = "canonical";
      document.head.append(link);
    }
    link.href = m.canonical;
    for (const [key, value] of Object.entries({
      title: m.title,
      description: m.description,
      url: m.canonical,
      image: m.image,
      "image:alt": m.imageAlt,
      type: m.type,
      site_name: "VashaSpace",
      locale: "en_KE",
    }))
      meta(`og:${key}`, value, true);
    for (const [key, value] of Object.entries({
      card: "summary_large_image",
      title: m.title,
      description: m.description,
      image: m.image,
      "image:alt": m.imageAlt,
    }))
      meta(`twitter:${key}`, value);
    document
      .querySelectorAll("script[data-seo-json]")
      .forEach((el) => el.remove());
    m.jsonLd.forEach((value) => {
      const el = document.createElement("script");
      el.type = "application/ld+json";
      el.dataset.seoJson = "";
      el.textContent = safeJson(value);
      document.head.append(el);
    });
  }, [pathname, search, units]);
  return null;
}
