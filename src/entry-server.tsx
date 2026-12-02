import { renderToPipeableStream } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Writable } from "node:stream";
import App from "./App";
import Header from "./components/Header";
import { editorialPages, areaRentalAliases } from "./seo/content";
import { initialUnits as seedUnits } from "./data/inventory";
import { site, propertyPath } from "./seo/config";
import { getMetadata, renderHead } from "./seo/metadata";
import snapshot from "./data/published-units.json";
import { validatePublishedSnapshot } from "./data/inventory-schema";
validatePublishedSnapshot(snapshot);
export {
  editorialPages,
  areaRentalAliases,
  seedUnits,
  site,
  propertyPath,
  getMetadata,
  renderHead,
};
export async function render(path: string) {
  const client = new QueryClient();
  const privateRoute = /^\/(explore|landlord|tenant|admin)(\/|$)/.test(path);
  const app = (
    <StaticRouter basename={site.base.replace(/\/$/,'')||'/'} location={`${site.base.replace(/\/$/,'')}${path}`}>
      <QueryClientProvider client={client}>
        {privateRoute ? (
          <>
            <Header />
            <main className="loading">
              <h1>
                {path.startsWith("/explore")
                  ? "Explore Naivasha"
                  : "VashaSpace prototype workspace"}
              </h1>
              <p>
                This interactive interface requires JavaScript. It is excluded
                from search indexing.
              </p>
            </main>
          </>
        ) : (
          <App />
        )}
      </QueryClientProvider>
    </StaticRouter>
  );
  return await new Promise<string>((resolve, reject) => {
    let result = "";
    const writable = new Writable({
      write(chunk, _encoding, next) {
        result += chunk.toString();
        next();
      },
    });
    writable.on("finish", () => resolve(result));
    writable.on("error", reject);
    const { pipe } = renderToPipeableStream(app, {
      onAllReady() {
        pipe(writable);
      },
      onError: reject,
    });
  });
}
