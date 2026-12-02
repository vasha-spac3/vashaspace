import { readdir, readFile } from "node:fs/promises";
import { join, extname, resolve } from "node:path";
const exclude = new Set([
  "node_modules",
  ".git",
  "dist",
  ".ssr",
  "artifacts",
  "test-results",
  "playwright-report",
]);
const patterns = [
  ["private key", /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/],
  [
    "GitHub credential",
    /\bgh[pousr]_[A-Za-z0-9]{30,}\b|\bgithub_pat_[A-Za-z0-9_]{40,}\b/,
  ],
  ["AWS access ID", /\b(?:AKIA|ASIA)[A-Z0-9]{16}\b/],
  ["Google API key", /\bAIza[A-Za-z0-9_-]{30,}\b/],
  ["Stripe secret", /\bsk_(?:live|test)_[A-Za-z0-9]{20,}\b/],
  [
    "assigned credential",
    /(?:password|client_secret|service_role_key|access_token)\s*[:=]\s*["'][^"'\s]{16,}["']/i,
  ],
];
let count = 0;
const findings = [];
async function walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (exclude.has(entry.name)) continue;
    const path = join(dir, entry.name);
    if (entry.isDirectory()) {
      await walk(path);
      continue;
    }
    if (entry.name.startsWith(".env") && entry.name !== ".env.example") {
      findings.push({ path, reason: "Environment file must remain untracked" });
      continue;
    }
    if (/\.(?:pem|key|p12|pfx)$/.test(entry.name)) {
      findings.push({
        path,
        reason: "Private credential/certificate container",
      });
      continue;
    }
    if (
      ![
        ".ts",
        ".tsx",
        ".js",
        ".mjs",
        ".json",
        ".md",
        ".yml",
        ".yaml",
        ".html",
        ".css",
        ".example",
        "",
      ].includes(extname(path)) ||
      path.endsWith("pnpm-lock.yaml") ||
      resolve(path) === resolve("scripts/security-check.mjs")
    )
      continue;
    const text = await readFile(path, "utf8");
    count++;
    for (const [name, regex] of patterns)
      if (regex.test(text)) findings.push({ path, reason: name });
    if (
      /\b(?:src|href)=["']http:\/\//i.test(text) ||
      /(?:fetch|tiles)\s*\(?\s*\[?\s*["']http:\/\//i.test(text)
    )
      findings.push({ path, reason: "Insecure asset or API URL" });
  }
}
await walk(process.argv.includes("--dist") ? "dist" : ".");
console.log(
  JSON.stringify(
    {
      checkedTextFiles: count,
      findings,
      limitations:
        "Pattern scan, not proof of absence. No real tenant or landlord data is included; published snapshot is empty.",
    },
    null,
    2,
  ),
);
if (findings.length) process.exitCode = 1;
