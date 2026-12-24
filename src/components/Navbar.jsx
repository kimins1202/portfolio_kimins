import avatar from "../assets/avatar.svg";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-inner">
        {/* Logo */}
        <a href="#home" className="navbar-brand">
          <img src={avatar} alt="Kimins avatar" className="navbar-avatar" />

          <span className="navbar-logo">
            KIM<span>INS</span>
          </span>
        </a>

        {/* Desktop navigation */}
        <div className="navbar-links">
          <a href="#about" className="navbar-link">
            ABOUT
          </a>

          <a href="#skills" className="navbar-link">
            SKILLS
          </a>

          <a href="#projects" className="navbar-link">
            PROJECTS
          </a>

          <a href="#qa" className="navbar-link">
            QA / TESTING
          </a>

          <a href="#contact" className="navbar-link">
            CONTACT
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          className="navbar-menu-button"
          type="button"
          aria-label="Open navigation menu"
        >
          ☰
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
