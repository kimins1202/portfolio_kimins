import { useState } from "react";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import duckCursor from "../assets/duck-cursor.svg";
import TechnologyLogo from "./TechnologyLogo";

const Contact = ({ t }) => {
  const [duckEggFound, setDuckEggFound] = useState(false);

  return (
    <section className="contact-section" id="contact" data-scroll-reveal>
      <div className="contact-content">
        <div className="section-label">{t.contactLabel}</div>

        <h2 className="contact-title">
          {t.contactTitle[0]}
          {t.contactTitle[1] && <span>{t.contactTitle[1]}</span>}
        </h2>

        <p className="contact-description">
          {t.contactDescription}
        </p>

        <div className="contact-cards">
          <a
            href="mailto:nguyenkimyen120205@gmail.com"
            className="contact-card"
          >
            <span className="contact-card-icon">
              <Mail size={19} aria-hidden="true" />
            </span>
            <span className="contact-card-copy">
              <span>{t.emailLabel}</span>
              <strong>nguyenkimyen120205@gmail.com</strong>
            </span>
            <ArrowUpRight className="contact-card-arrow" size={18} aria-hidden="true" />
          </a>
          <a href="tel:0867169414" className="contact-card">
            <span className="contact-card-icon">
              <Phone size={19} aria-hidden="true" />
            </span>
            <span className="contact-card-copy">
              <span>{t.phoneLabel}</span>
              <strong>0867169414</strong>
            </span>
            <ArrowUpRight className="contact-card-arrow" size={18} aria-hidden="true" />
          </a>
          <a
            href="https://github.com/kimins1202"
            target="_blank"
            rel="noreferrer"
            className="contact-card"
          >
            <span className="contact-card-icon">
              <TechnologyLogo name="GitHub" />
            </span>
            <span className="contact-card-copy">
              <span>{t.githubLabel}</span>
              <strong>@kimins1202</strong>
            </span>
            <ArrowUpRight className="contact-card-arrow" size={18} aria-hidden="true" />
          </a>
          <a
            href="https://www.facebook.com/kim.yen.120205/?locale=vi_VN"
            target="_blank"
            rel="noreferrer"
            className="contact-card"
          >
            <span className="contact-card-icon">
              <TechnologyLogo name="Facebook" />
            </span>
            <span className="contact-card-copy">
              <span>{t.facebookLabel}</span>
              <strong>kim.yen.120205</strong>
            </span>
            <ArrowUpRight className="contact-card-arrow" size={18} aria-hidden="true" />
          </a>
        </div>
      </div>

      <footer className="contact-footer">
        <span>© 2026 KIM YẾN</span>
        <button
          type="button"
          className="footer-duck"
          aria-label={t.duckEggLabel}
          aria-pressed={duckEggFound}
          onClick={() => setDuckEggFound(true)}
        >
          <img src={duckCursor} alt="" />
          <span className="footer-duck-egg" aria-hidden="true" />
        </button>
      </footer>
    </section>
  );
};

export default Contact;
