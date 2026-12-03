import { lazy, Suspense, useEffect } from "react";
import {
  Routes,
  Route,
  useLocation,
  Navigate,
  useParams,
} from "react-router-dom";
import Header from "./components/Header";
import Home from "./pages/Home";
import ComingSoon from "./pages/ComingSoon";
import Editorial from "./pages/Editorial";
import NotFound from "./pages/NotFound";
import { editorialPages, areaRentalAliases } from "./seo/content";
import { propertyPath } from "./seo/config";
import { useStore } from "./state/store";
import Seo from "./seo/Seo";
const Explore = lazy(() => import("./pages/Explore"));
const Detail = lazy(() => import("./pages/Detail"));
const Portal = lazy(() => import("./pages/Portal"));
function ExploreRoute() {
  const { search } = useLocation();
  return <Explore key={search} />;
}
function LegacyProperty() {
  const { id } = useParams();
  const unit = useStore((s) => s.units.find((u) => u.id === id));
  return unit ? <Navigate to={propertyPath(unit)} replace /> : <NotFound />;
}
export default function App() {
  const location = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);
  return (
    <>
      <Seo />
      <Header />
      <Suspense
        fallback={
          <div className="loading">
            Finding your next space
            <span />
          </div>
        }
      >
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/spaces/" element={<ComingSoon />} />
          <Route path="/explore/*" element={<ExploreRoute />} />
          <Route path="/properties/:slug/*" element={<Detail />} />
          <Route path="/property/:id" element={<LegacyProperty />} />
          {editorialPages.map((p) => (
            <Route path={p.path} key={p.path} element={<Editorial />} />
          ))}
          {areaRentalAliases.map((p) => (
            <Route
              path={p.from}
              key={p.from}
              element={<Navigate replace to={p.to} />}
            />
          ))}
          <Route
            path="/landlord/*"
            element={<Portal key="landlord" role="landlord" />}
          />
          <Route
            path="/tenant/*"
            element={<Portal key="tenant" role="tenant" />}
          />
          <Route
            path="/admin/*"
            element={<Portal key="admin" role="admin" />}
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </>
  );
}
