import avatar from "../assets/avatar.svg";
import { useEffect, useRef, useState } from "react";
import { Moon, Sun } from "lucide-react";

const Navbar = ({ language, setLanguage, theme, toggleTheme, t }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const navbarRef = useRef(null);
  const ThemeIcon = theme === "dark" ? Sun : Moon;
  const themeAction = theme === "dark" ? t.switchToLightTheme : t.switchToDarkTheme;
  const links = [
    ["#home", t.nav[0]],
    ["#about", t.nav[1]],
    ["#skills", t.nav[2]],
    ["#experience", t.nav[3]],
    ["#projects", t.nav[4]],
    ["#hobbies", t.nav[5]],
    ["#contact", t.nav[6]],
  ];

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    const handleOutsideClick = (event) => {
      if (navbarRef.current && !navbarRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };

    document.addEventListener("keydown", handleEscape);
    document.addEventListener("pointerdown", handleOutsideClick);

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.removeEventListener("pointerdown", handleOutsideClick);
    };
  }, []);

  return (
    <nav className="navbar" aria-label="Main navigation" ref={navbarRef}>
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

        <div className="navbar-controls">
          <button
            className="theme-toggle"
            type="button"
            aria-label={themeAction}
            title={themeAction}
            aria-pressed={theme === "light"}
            onClick={toggleTheme}
          >
            <ThemeIcon size={16} aria-hidden="true" />
          </button>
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
        </div>

        <button
          className="navbar-menu-button"
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          aria-controls="navbar-mobile-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? "×" : "☰"}
        </button>

        {menuOpen && (
          <div
            id="navbar-mobile-menu"
            className="navbar-mobile navbar-mobile-open"
          >
            {links.map(([href, label]) => (
              <a key={href} href={href} onClick={() => setMenuOpen(false)}>
                {label}
              </a>
            ))}
            <div className="navbar-mobile-controls">
              <button
                className="navbar-mobile-theme"
                type="button"
                aria-label={themeAction}
                aria-pressed={theme === "light"}
                onClick={toggleTheme}
              >
                <ThemeIcon size={16} aria-hidden="true" />
                {themeAction}
              </button>
              <div className="navbar-mobile-language" role="group" aria-label="Language">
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
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
