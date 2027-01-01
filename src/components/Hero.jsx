import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import avatar from "../assets/avatar.svg";
import avatarPhoto from "../assets/avatar-photo.jpg";

const Hero = ({ t }) => {
  const [isPhotoShown, setIsPhotoShown] = useState(false);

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
                <ArrowUpRight className="hero-button-arrow" size={12} aria-hidden="true" />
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

            <button
              type="button"
              className={`hero-avatar-toggle${isPhotoShown ? " is-flipped" : ""}`}
              aria-label={isPhotoShown ? t.switchToIllustratedAvatar : t.switchToPhotoAvatar}
              aria-pressed={isPhotoShown}
              onClick={() => setIsPhotoShown((shown) => !shown)}
            >
              <span className="hero-avatar-reveal">
                <span className="hero-avatar-flipper">
                  <img className="hero-avatar-face hero-avatar-front" src={avatar} alt="" />
                  <img className="hero-avatar-face hero-avatar-back" src={avatarPhoto} alt="" />
                </span>
              </span>
            </button>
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
