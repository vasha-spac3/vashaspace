import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
export default function NotFound() {
  return (
    <main className="not-found">
      <span className="eyebrow">404 / A DIFFERENT DIRECTION</span>
      <h1>
        This space hasn’t
        <br />
        been found.
      </h1>
      <p>
        The address may have changed, or the page may no longer be published.
      </p>
      <Link className="button primary" to="/rent/naivasha/">
        Explore rentals in Naivasha <ArrowUpRight size={16} />
      </Link>
      <Link className="text-link" to="/guides/">
        Read the rental guides
      </Link>
    </main>
  );
}
