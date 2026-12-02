declare global {
  interface Window {
    dataLayer?: unknown[][];
    gtag?: (...args: unknown[]) => void;
  }
}
const gaId = import.meta.env.VITE_GA_MEASUREMENT_ID || "";
const consent = () =>
  typeof localStorage !== "undefined" &&
  localStorage.getItem("vashaspace-analytics-consent") === "granted";
let initialized = false;
export async function initializeMonitoring() {
  if (initialized || !/^G-[A-Z0-9]+$/.test(gaId) || !consent()) return;
  initialized = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = (...args: unknown[]) => window.dataLayer!.push(args);
  window.gtag("js", new Date());
  window.gtag("config", gaId, { send_page_view: false, anonymize_ip: true });
  const tag = document.createElement("script");
  tag.async = true;
  tag.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;
  document.head.append(tag);
  const { onCLS, onINP, onLCP } = await import("web-vitals");
  const report = ({
    name,
    value,
    id,
  }: {
    name: string;
    value: number;
    id: string;
  }) => {
    if (!consent()) return;
    window.gtag?.("event", "web_vital", {
      metric_name: name,
      value: name === "CLS" ? Math.round(value * 1000) : Math.round(value),
      metric_id: id,
    });
  };
  onCLS(report);
  onINP(report);
  onLCP(report);
}
export function setAnalyticsConsent(granted: boolean) {
  localStorage.setItem(
    "vashaspace-analytics-consent",
    granted ? "granted" : "denied",
  );
  (window as unknown as Record<string, unknown>)[`ga-disable-${gaId}`] =
    !granted;
  window.gtag?.("consent", "update", {
    analytics_storage: granted ? "granted" : "denied",
  });
  if (granted) void initializeMonitoring();
}
export function trackPropertyEnquiry(unitId: string, isSample: boolean) {
  if (!initialized || !consent() || isSample) return;
  window.gtag?.("event", "generate_lead", {
    unit_id: unitId,
    lead_type: "property_enquiry",
  });
}
export function trackPublicPage(path: string) {
  if (!initialized || !consent() || /^\/(admin|tenant|landlord)/.test(path))
    return;
  window.gtag?.("event", "page_view", {
    page_location: location.origin + path,
    page_title: document.title,
  });
}
