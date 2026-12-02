import lighthouse from "lighthouse";
import { launch } from "chrome-launcher";
import { chromium } from "@playwright/test";
import { mkdir, writeFile } from "node:fs/promises";
const pages = [
  "/",
  "/rent/naivasha/two-bedroom/",
  "/guides/what-to-check-before-renting/",
];
await mkdir("artifacts/lighthouse", { recursive: true });
const chrome = await launch({
  chromePath: chromium.executablePath(),
  chromeFlags: ["--headless", "--no-sandbox", "--disable-dev-shm-usage"],
});
const results = [];
try {
  for (const path of pages) {
    const result = await lighthouse(`http://127.0.0.1:4173${path}`, {
      port: chrome.port,
      output: ["html", "json"],
      onlyCategories: ["performance", "seo", "accessibility", "best-practices"],
      formFactor: "mobile",
      screenEmulation: {
        mobile: true,
        width: 390,
        height: 844,
        deviceScaleFactor: 1,
        disabled: false,
      },
      throttlingMethod: "simulate",
    });
    const slug = path === "/" ? "home" : path.split("/").filter(Boolean).at(-1);
    await writeFile(`artifacts/lighthouse/${slug}.html`, result.report[0]);
    await writeFile(`artifacts/lighthouse/${slug}.json`, result.report[1]);
    const r = result.lhr;
    const summary = {
      path,
      performance: r.categories.performance.score * 100,
      seo: r.categories.seo.score * 100,
      accessibility: r.categories.accessibility.score * 100,
      lcp: r.audits["largest-contentful-paint"].numericValue,
      cls: r.audits["cumulative-layout-shift"].numericValue,
      tbt: r.audits["total-blocking-time"].numericValue,
      failedSeo: Object.entries(r.audits)
        .filter(
          ([k, a]) =>
            r.categories.seo.auditRefs.some(
              (ref) => ref.id === k && ref.weight > 0,
            ) && a.score !== 1,
        )
        .map(([k, a]) => ({ id: k, title: a.title, score: a.score })),
      failedPerformance: Object.entries(r.audits)
        .filter(
          ([, a]) => a.details?.type === "opportunity" && a.numericValue > 100,
        )
        .map(([k, a]) => ({ id: k, title: a.title, savings: a.numericValue })),
    };
    results.push(summary);
    console.log(JSON.stringify(summary));
  }
} finally {
  await chrome.kill();
}
await writeFile(
  "artifacts/lighthouse/summary.json",
  JSON.stringify(
    {
      conditions:
        "Lighthouse mobile, simulated throttling, 390x844, local production static server, cold browser run. Field INP is not measurable from a navigation audit.",
      results,
    },
    null,
    2,
  ),
);
