import React from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import App from "./App";
import "@fontsource-variable/dm-sans/wght.css";
import "@fontsource-variable/manrope/wght.css";
import "./styles.css";
const base = import.meta.env.BASE_URL.replace(/\/$/, "");
function migrateHash() {
  if (location.hash.startsWith("#/")) {
    history.replaceState(null, "", `${base}${location.hash.slice(1)}`);
    window.dispatchEvent(new PopStateEvent("popstate"));
  }
}
migrateHash();
window.addEventListener("hashchange", migrateHash);
const client = new QueryClient();
const tree = (
  <React.StrictMode>
    <QueryClientProvider client={client}>
      <BrowserRouter basename={base || "/"}>
        <App />
      </BrowserRouter>
    </QueryClientProvider>
  </React.StrictMode>
);
const root = document.getElementById("root")!;
const interactive = /^\/(explore|admin|tenant|landlord)(\/|$)/.test(
  location.pathname.slice(base.length),
);
if (
  root.hasChildNodes() &&
  !interactive &&
  !localStorage.getItem("vashaspace-data")
)
  hydrateRoot(root, tree);
else createRoot(root).render(tree);

import "./seo/editorial.css";
