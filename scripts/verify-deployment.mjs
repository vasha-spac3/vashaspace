import { connect } from "node:tls";
import { mkdir, writeFile } from "node:fs/promises";
const domain = process.argv[2];
if (!domain || !/^[a-z0-9][a-z0-9.-]+\.[a-z]{2,}$/i.test(domain))
  throw new Error(
    "Usage: node scripts/verify-deployment.mjs your-confirmed-domain",
  );
const dns = await Promise.all(
  ["A", "AAAA", "NS", "MX", "TXT", "CAA"].map(async (type) => {
    try {
      const r = await fetch(
        `https://dns.google/resolve?name=${domain}&type=${type}`,
        { signal: AbortSignal.timeout(8000) },
      );
      const j = await r.json();
      return { type, status: j.Status, answers: j.Answer || [] };
    } catch (e) {
      return { type, error: e.message };
    }
  }),
);
const wwwDns = await fetch(
  `https://dns.google/resolve?name=www.${domain}&type=CNAME`,
  { signal: AbortSignal.timeout(8000) },
)
  .then((r) => r.json())
  .catch((e) => ({ error: e.message }));
async function certificate(host) {
  return await new Promise((resolve) => {
    const socket = connect(
      { host, port: 443, servername: host, rejectUnauthorized: true },
      () => {
        const cert = socket.getPeerCertificate();
        resolve({
          host,
          valid: socket.authorized,
          subject: cert.subject,
          issuer: cert.issuer,
          subjectAlternativeName: cert.subjectaltname,
          validFrom: cert.valid_from,
          validTo: cert.valid_to,
        });
        socket.end();
      },
    );
    socket.setTimeout(8000, () => {
      resolve({ host, valid: false, error: "TLS timeout" });
      socket.destroy();
    });
    socket.on("error", (e) =>
      resolve({ host, valid: false, error: e.code || e.message }),
    );
  });
}
const paths = [
  "/",
  "/rent/naivasha/two-bedroom/",
  "/neighbourhoods/kabati/",
  "/guides/",
  "/sitemap.xml",
  "/robots.txt",
];
const pages = await Promise.all(
  paths.map(async (path) => {
    try {
      const r = await fetch(`https://${domain}${path}`, {
        signal: AbortSignal.timeout(8000),
      });
      const body = await r.text();
      return {
        path,
        status: r.status,
        finalUrl: r.url,
        mixedContentMarkup: /\b(?:src|href)=["']http:\/\//i.test(body),
        secureContextTransport: r.url.startsWith("https://"),
      };
    } catch (e) {
      return { path, error: e.cause?.code || e.message };
    }
  }),
);
const redirects = await Promise.all(
  [`http://${domain}/`, `http://www.${domain}/`, `https://www.${domain}/`].map(
    async (url) => {
      try {
        const r = await fetch(url, {
          redirect: "manual",
          signal: AbortSignal.timeout(8000),
        });
        return { url, status: r.status, location: r.headers.get("location") };
      } catch (e) {
        return { url, error: e.cause?.code || e.message };
      }
    },
  ),
);
const certificates = await Promise.all([
  certificate(domain),
  certificate(`www.${domain}`),
]);
const report = {
  checkedAt: new Date().toISOString(),
  domain,
  mode: "read-only; no DNS or hosting changes",
  dns,
  wwwDns,
  certificates,
  redirects,
  pages,
  limits:
    "Browser secure indicator, actual map tiles, permission-controlled geolocation, full redirect chains and network mixed-content checks require a working deployment and browser pass.",
};
await mkdir("artifacts/deployment", { recursive: true });
await writeFile(
  "artifacts/deployment/verification.json",
  JSON.stringify(report, null, 2),
);
console.log(JSON.stringify(report, null, 2));
