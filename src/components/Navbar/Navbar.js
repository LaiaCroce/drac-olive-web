import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import SECCIONS from "../../config/seccions";
import XARXES from "../../data/xarxes";
import "./Navbar.css";

function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
  if (isMenuOpen) {
    document.body.style.overflow = "hidden";
  } else {
    document.body.style.overflow = "";
  }

  return () => {
    document.body.style.overflow = "";
  };
}, [isMenuOpen]);

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <nav className={`navbar ${isScrolled ? "navbar--scrolled" : ""}`}>
      {/* ESQUERRA: LOGO */}
      <div className="navbar-left">
        <Link
          to="/"
          className="navbar-logo"
          aria-label="Anar a la pàgina d'inici"
          onClick={closeMenu}
        >
          <img
            src="/imatges/Logo.png"
            alt="Logo del Drac Olivé"
          />
        </Link>
      </div>
      {/* CENTRE: MENÚ */}
      <div
        id="navbar-navigation"
        className={`navbar-center ${isMenuOpen ? "navbar-center--open" : ""}`}
      >
        <div className="navbar-links">
          <NavLink to="/qui-som" onClick={closeMenu}>
            Qui som
          </NavLink>
          <NavLink to="/historia" onClick={closeMenu}>
            Història
          </NavLink>
          <NavLink to="/drac" onClick={closeMenu}>
            El Drac
          </NavLink>
          <div className="navbar-dropdown">
            <NavLink
              to="/colla"
              className={`navbar-dropdown-trigger ${
                location.pathname.startsWith("/colla") ? "active" : ""
              }`}
              onClick={closeMenu}
            >
              La colla
              <span className="navbar-dropdown-arrow" aria-hidden="true">
                ▾
              </span>
            </NavLink>
            <div className="navbar-dropdown-menu">
              <NavLink to="/colla/piro" onClick={closeMenu}>
                Piro
              </NavLink>
              <NavLink to="/colla/fogosons" onClick={closeMenu}>
                Fogosons
              </NavLink>
            </div>
          </div>
          <NavLink to="/events" onClick={closeMenu}>
            Agenda
          </NavLink>
          <NavLink to="/galeria" onClick={closeMenu}>
            Galeria
          </NavLink>
          {SECCIONS.merch && (
            <NavLink to="/merch" onClick={closeMenu}>
              Merchan
            </NavLink>
          )}
          {SECCIONS.noticies && (
            <NavLink to="/noticies" onClick={closeMenu}>
              Notícies
            </NavLink>
          )}
          <NavLink to="/recursos" onClick={closeMenu}>
            Recursos
          </NavLink>
          <NavLink to="/contacte" onClick={closeMenu}>
            Contacte
          </NavLink>
        </div>
        {/* En mòbil, les xarxes apareixen dins del menú */}
        <div className="navbar-mobile-socials">
          <SocialLinks />
        </div>
      </div>
      <div className="navbar-right">
        <div className="navbar-socials">
          <SocialLinks />
        </div>
        <button
          type="button"
          className={`navbar-toggle ${isMenuOpen ? "navbar-toggle--open" : ""}`}
          onClick={() => setIsMenuOpen((current) => !current)}
          aria-label={isMenuOpen ? "Tancar el menú" : "Obrir el menú"}
          aria-expanded={isMenuOpen}
          aria-controls="navbar-navigation"
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </nav>
  );
}

function SocialLinks() {
  return (
    <>
      {XARXES.map(({ id, nom, ariaLabel, url, Icona, classe }) => (
        <a
          key={id}
          href={url}
          target="_blank"
          rel="noreferrer"
          className={`social-link ${classe}`}
          aria-label={ariaLabel}
          title={nom}
        >
          <Icona />
        </a>
      ))}
    </>
  );
}
export default Navbar;