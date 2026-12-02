import { Link, NavLink } from "react-router-dom";
import { ArrowUpRight, Heart, Menu, X } from "lucide-react";
import { useState } from "react";
export function Wordmark() {
  return (
    <Link to="/" className="wordmark" aria-label="VashaSpace home">
      <span className="brand-icon">
        <i />
        <i />
        <i />
      </span>
      vasha<span>space</span>
      <sup>®</sup>
    </Link>
  );
}
export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="header">
      <Wordmark />
      <nav className={open ? "nav open" : "nav"} onClick={() => setOpen(false)}>
        <NavLink to="/" end>
          Discover
        </NavLink>
        <NavLink to="/explore">Find a space</NavLink>
        <Link to="/rent/naivasha/">Rentals</Link>
        <NavLink to="/guides/">Rental guides</NavLink>
        <NavLink to="/landlord">
          For landlords <ArrowUpRight size={13} />
        </NavLink>
      </nav>
      <div className="header-actions">
        <Link to="/tenant" className="icon-button" aria-label="Saved spaces">
          <Heart size={18} />
        </Link>
        <Link className="account-link" to="/tenant">
          <span className="avatar">J</span>
          <span>My space</span>
        </Link>
        <button
          className="icon-button mobile-menu"
          aria-label="Toggle menu"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
