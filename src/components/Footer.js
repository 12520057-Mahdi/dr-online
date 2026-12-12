// =====================================================================
// Footer.js  —  Bottom of every page
// ---------------------------------------------------------------------
// Social icons (MUI), quick links, and a medical disclaimer.
// =====================================================================

import { Link } from "react-router-dom";
import InstagramIcon from "@mui/icons-material/Instagram";
import XIcon from "@mui/icons-material/X";
import FacebookIcon from "@mui/icons-material/Facebook";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import Logo from "./Logo";
import "../styles/Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footerGrid">
        <div className="footerBrand">
          <div className="footerLogo">
            <Logo size={36} />
            <span>
              Dr.<strong>Online</strong>
            </span>
          </div>
          <p>
            Trusted doctors share recent studies and talk with patients about
            their health, in simple words.
          </p>
          <div className="socialMedia">
            <InstagramIcon /> <XIcon /> <FacebookIcon /> <LinkedInIcon />
          </div>
        </div>

        <div>
          <h4>Explore</h4>
          <Link to="/studies">Latest studies</Link>
          <Link to="/forum">Discussion forum</Link>
          <Link to="/services">Services</Link>
        </div>

        <div>
          <h4>Platform</h4>
          <Link to="/about">About us</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/login">Login / Register</Link>
        </div>
      </div>

      <p className="disclaimer">
        Dr. Online shares general health information and is not a substitute
        for a visit to your doctor. In an emergency, call your local emergency
        number. Content on this site is sample data for a university project.
      </p>

      <p className="copyright">
        &copy; 2026 Dr. Online &middot; CSCI426 Advanced Web Programming &middot;
        Lebanese International University
      </p>
    </footer>
  );
};

export default Footer;
