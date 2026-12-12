// =====================================================================
// NavBar.js  —  Top navigation, shown on every page
// ---------------------------------------------------------------------
// - NavLink (from react-router-dom) adds the "active" class to the link
//   of the current page, so we can highlight it in CSS.
// - openLinks state shows / hides the menu on mobile (hamburger button),
//   like the Week 4 exercise.
// - If a user is logged in, we show their name and a Logout button.
// - Props: theme + toggleTheme come from App.js
// =====================================================================

import { useState, useContext } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import LogoutIcon from "@mui/icons-material/Logout";
import Logo from "./Logo";
import { AuthContext } from "../context/AuthContext";
import Avatar from "./Avatar";
import "../styles/NavBar.css";

const links = [
  { to: "/", label: "Home" },
  { to: "/studies", label: "Studies" },
  { to: "/forum", label: "Forum" },
  { to: "/services", label: "Services" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

const NavBar = ({ theme, toggleTheme }) => {
  const [openLinks, setOpenLinks] = useState(false);
  const { currentUser, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const closeMenu = () => setOpenLinks(false);

  const handleLogout = () => {
    logout();
    closeMenu();
    navigate("/");
  };

  // Doctors are shown as "Dr. Name"
  const displayName = currentUser
    ? (currentUser.role === "doctor" ? "Dr. " : "") + currentUser.name.split(" ")[0]
    : "";

  return (
    <header className="navbar">
      <Link to="/" className="brand" onClick={closeMenu}>
        <Logo size={40} />
        <span>
          Dr.<strong>Online</strong>
        </span>
      </Link>

      {/* "open" class is added only when the mobile menu is open */}
      <nav className={openLinks ? "links open" : "links"}>
        {links.map((link) => (
          <NavLink key={link.to} to={link.to} end={link.to === "/"} onClick={closeMenu}>
            {link.label}
          </NavLink>
        ))}

        <div className="userArea">
          {currentUser ? (
            <>
              <span className="userChip">
                <Avatar name={currentUser.name} role={currentUser.role} size="small" />
                Hi, {displayName}
              </span>
              <button className="iconBtn" onClick={handleLogout} title="Logout">
                <LogoutIcon fontSize="small" />
                <span className="mobileOnly">Logout</span>
              </button>
            </>
          ) : (
            <Link to="/login" className="btn btn-primary btn-small" onClick={closeMenu}>
              Login / Join
            </Link>
          )}
        </div>
      </nav>

      <div className="navActions">
        <button
          className="iconBtn"
          onClick={toggleTheme}
          title={theme === "light" ? "Dark mode" : "Light mode"}
          aria-label="Toggle theme"
        >
          {theme === "light" ? <DarkModeIcon /> : <LightModeIcon />}
        </button>

        <button
          className="iconBtn menuBtn"
          onClick={() => setOpenLinks(!openLinks)}
          aria-label="Open menu"
        >
          {openLinks ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>
    </header>
  );
};

export default NavBar;
