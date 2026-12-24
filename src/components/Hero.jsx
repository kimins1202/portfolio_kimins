import avatar from "../assets/avatar.svg";

const Hero = () => {
  return (
    <section className="hero-section" id="home">
      <div className="hero-glow"></div>

      <div className="hero-grid">
        {/* =========================
            LEFT CONTENT
        ========================== */}
        <div className="hero-content">
          <div className="hero-top">
            <span className="hero-status-dot"></span>

            <span>AVAILABLE FOR INTERNSHIP</span>
          </div>

          <div className="hero-main">
            <p className="hero-eyebrow">SOFTWARE ENGINEERING STUDENT</p>

            {/* MAIN NAME */}
            <h1 className="hero-title">KIMINS</h1>

            {/* REAL NAME */}
            <p className="hero-real-name">Nguyễn Kim Yến</p>

            {/* ROLE */}
            <div className="hero-role">
              <span className="hero-role-line"></span>

              <span>QA / TESTER</span>

              <span className="hero-role-divider">×</span>

              <span>FRONTEND</span>
            </div>

            {/* DESCRIPTION */}
            <p className="hero-description">
              I find bugs before users do.
              <br />I build interfaces that people enjoy using.
            </p>

            {/* BUTTONS */}
            <div className="hero-actions">
              <a href="#projects" className="hero-button hero-button-primary">
                VIEW PROJECTS
              </a>

              <a href="#contact" className="hero-button hero-button-secondary">
                CONTACT ME
              </a>
            </div>
          </div>
        </div>

        {/* =========================
            RIGHT AVATAR
        ========================== */}
        <div className="hero-visual">
          <div className="hero-character">
            <div className="hero-avatar-glow"></div>

            <div className="hero-avatar-ring"></div>

            <img
              src={avatar}
              alt="Kimins anime avatar"
              className="hero-avatar"
            />
          </div>

          <div className="hero-side-text">
            <span>TEST</span>
            <span>CREATE</span>
            <span>IMPROVE</span>
          </div>
        </div>
      </div>

      {/* =========================
          BOTTOM
      ========================== */}
      <div className="hero-bottom">
        <span>SCROLL TO EXPLORE</span>

        <span className="hero-number">01</span>
      </div>
    </section>
  );
};

export default Hero;
