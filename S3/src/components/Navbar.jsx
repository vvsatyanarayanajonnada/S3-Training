import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const closeMenu = () => setOpen(false);

  return (
    <header className="navbar">
      <Link to="/" className="brand" onClick={closeMenu}>
        <div className="brand-symbol">S3</div>
        <div className="brand-name">
          <strong>S3 DATACOM</strong>
          <span>SOLUTIONS</span>
        </div>
      </Link>

      <button
        className="mobile-menu"
        onClick={() => setOpen(!open)}
        aria-label="Toggle navigation"
      >
        {open ? <X /> : <Menu />}
      </button>

      <nav className={open ? "nav-links show" : "nav-links"}>
        <NavLink to="/" end onClick={closeMenu}>Home</NavLink>
        <NavLink to="/about" onClick={closeMenu}>About</NavLink>
        <NavLink to="/services" onClick={closeMenu}>Solutions</NavLink>
        <NavLink to="/training" onClick={closeMenu}>Training</NavLink>
        <NavLink to="/careers" onClick={closeMenu}>Careers</NavLink>
        <NavLink to="/contact" onClick={closeMenu}>Contact</NavLink>

        <Link
          to="/contact"
          className="nav-button"
          onClick={closeMenu}
        >
          Let's Talk <span>↗</span>
        </Link>
      </nav>
    </header>
  );
};

export default Navbar;