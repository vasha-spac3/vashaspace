import { Link } from "react-router-dom";
import UpcomingSpaces from "../components/UpcomingSpaces";

export default function ComingSoon() {
  return (
    <main className="section coming-soon-page">
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <span>Upcoming spaces</span>
      </nav>
      <span className="eyebrow">YOUR NEXT PLACE IN NAIVASHA</span>
      <h1>Spaces taking shape.</h1>
      <p className="coming-soon-intro">
        Explore bedsitters, one-bedroom and two-bedroom listing previews.
        Photographs and verified building details will follow.
      </p>
      <UpcomingSpaces />
    </main>
  );
}
