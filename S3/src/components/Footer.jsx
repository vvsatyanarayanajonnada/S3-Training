import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

const Footer = () => {
  return (
    <footer className="footer">

      <div className="footer-main">

        <div className="footer-brand">
          <h2>S3 DATACOM SOLUTIONS</h2>
          <span>CONNECT · INTEGRATE · TRANSFORM</span>

          <p>
            AI-driven applications that simplify everyday life
            and help local businesses thrive.
          </p>
        </div>

        <div className="footer-links">
          <h3>Company</h3>
          <Link to="/about">About Us</Link>
          <Link to="/services">Solutions</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="footer-links">
          <h3>Explore</h3>
          <Link to="/training">Training</Link>
          <Link to="/careers">Careers</Link>
          <a href="https://www.s3datacomsolutions.com/">
            Official Website <ArrowUpRight size={14} />
          </a>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 S3 DataCom Solutions. All rights reserved.</p>
        <p>Built with innovation in Hyderabad, India.</p>
      </div>

    </footer>
  );
};

export default Footer;