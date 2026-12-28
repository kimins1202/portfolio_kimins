import avatar from "../assets/avatar.svg";

const Hero = ({ t }) => {
  return (
    <section className="hero-section" id="home">
      <div className="hero-glow"></div>

      <div className="hero-grid">
        {/* =========================
            LEFT CONTENT
        ========================== */}
        <div className="hero-content">
          <div className="hero-main">
            <p className="hero-eyebrow">{t.eyebrow}</p>

            {/* MAIN NAME */}
            <h1 className="hero-title" aria-label="KIMINS">
              <span className="hero-title-word" aria-hidden="true">
                {["K", "I", "M"].map((letter, index) => (
                  <span
                    className="hero-title-letter"
                    key={letter}
                    style={{ "--letter-order": index }}
                  >
                    {letter}
                  </span>
                ))}
              </span>
              <span className="hero-title-word hero-title-accent" aria-hidden="true">
                {["I", "N", "S"].map((letter, index) => (
                  <span
                    className="hero-title-letter"
                    key={letter}
                    style={{ "--letter-order": index + 3 }}
                  >
                    {letter}
                  </span>
                ))}
              </span>
            </h1>

            {/* REAL NAME */}
            <p className="hero-real-name">Nguyễn Kim Yến</p>

            {/* ROLE */}
            <div className="hero-role">
              <span className="hero-role-line"></span>

              <span>{t.role}</span>

              <span className="hero-role-divider">{t.divider}</span>
              <span>{t.roleSecond}</span>
            </div>

            {/* DESCRIPTION */}
            {t.description && (
              <p className="hero-description">{t.description}</p>
            )}

            {/* BUTTONS */}
            <div className="hero-actions">
              <a href="#projects" className="hero-button hero-button-primary">
                {t.viewProjects}
              </a>

              <a href="#contact" className="hero-button hero-button-secondary">
                {t.contactMe}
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
            {t.side.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>
      </div>

    </section>
  );
};

export default Hero;
