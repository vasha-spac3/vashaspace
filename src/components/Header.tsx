import { Link, NavLink, useLocation } from "react-router-dom";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";
import { asset } from "../seo/config";
export function Wordmark() {
  return (
    <Link to="/" className="wordmark" aria-label="VashaSpace home">
      <img
        className="vs-monogram"
        src={asset("brand/vs-mark.svg")}
        width={54}
        height={44}
        alt=""
      />
      <span className="brand-type">
        <span>VASHASPACE</span>
        <small>NAIVASHA</small>
      </span>
    </Link>
  );
}
export default function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  return (
    <div
      className={
        pathname === "/" ? "site-masthead home-masthead" : "site-masthead"
      }
    >
      <div className="development-strip">
        <span>In development</span>
        <a
          href="https://wa.me/254728239324"
          target="_blank"
          rel="noopener noreferrer"
        >
          Contact WhatsApp +254728239324 for listing your building{" "}
          <ArrowUpRight size={13} aria-hidden="true" />
        </a>
      </div>
      <header className="header">
        <Wordmark />
        <nav
          className={open ? "nav open" : "nav"}
          onClick={() => setOpen(false)}
        >
          <NavLink to="/" end>
            Discover
          </NavLink>
          <NavLink to="/spaces/">Find a space</NavLink>
          <Link to="/rent/naivasha/">Rentals</Link>
          <NavLink to="/guides/">Rental guides</NavLink>
        </nav>
        <div className="header-actions">
          <button
            className="icon-button mobile-menu"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </header>
    </div>
  );
}
