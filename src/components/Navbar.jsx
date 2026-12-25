import avatar from "../assets/avatar.svg";
import { useState } from "react";

const Navbar = ({ language, setLanguage, t }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const links = [
    ["#home", t.nav[0]],
    ["#about", t.nav[1]],
    ["#skills", t.nav[2]],
    ["#experience", t.nav[3]],
    ["#projects", t.nav[4]],
    ["#contact", t.nav[5]],
  ];

  return (
    <nav className="navbar" aria-label="Main navigation">
      <div className="navbar-inner">
        <a href="#home" className="navbar-brand">
          <img src={avatar} alt="Kimins avatar" className="navbar-avatar" />
          <span className="navbar-logo">
            KIM<span>INS</span>
          </span>
        </a>

        <div className="navbar-links">
          {links.map(([href, label]) => (
            <a key={href} href={href} className="navbar-link">
              {label}
            </a>
          ))}
        </div>

        <div className="language-switcher" role="group" aria-label="Language">
          {[
            ["en", "EN"],
            ["vi", "VI"],
            ["ja", "JA"],
          ].map(([code, label]) => (
            <button
              key={code}
              type="button"
              className={language === code ? "active" : ""}
              aria-pressed={language === code}
              onClick={() => setLanguage(code)}
            >
              {label}
            </button>
          ))}
        </div>

        <button
          className="navbar-menu-button"
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? "×" : "☰"}
        </button>

        {menuOpen && (
          <div className="navbar-mobile navbar-mobile-open">
            {links.map(([href, label]) => (
              <a key={href} href={href} onClick={() => setMenuOpen(false)}>
                {label}
              </a>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
