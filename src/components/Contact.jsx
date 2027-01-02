import { ArrowUp, ArrowUpRight, Mail, Phone, Send } from "lucide-react";
import duckCursor from "../assets/duck-cursor.svg";
import TechnologyLogo from "./TechnologyLogo";

const Contact = ({ t }) => {
  const handleContactSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = formData.get("name").toString().trim();
    const email = formData.get("email").toString().trim();
    const subject = formData.get("subject").toString().trim() || t.contactFormTitle;
    const message = formData.get("message").toString().trim();
    const body = `${t.contactNameLabel}: ${name}\n${t.contactEmailLabel}: ${email}\n\n${message}`;
    const mailto = `mailto:nguyenkimyen120205@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;
  };

  return (
    <section className="contact-section" id="contact" data-scroll-reveal>
      <div className="contact-content">
        <div className="contact-info">
        <div className="section-label">{t.contactLabel}</div>

        <h2 className="contact-title section-title">
          {t.contactTitle[0] && <span className="title-base">{t.contactTitle[0]}</span>}
          {t.contactTitle[1] && <span className="title-accent">{t.contactTitle[1]}</span>}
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
          <a href="tel:+84867169414" className="contact-card">
            <span className="contact-card-icon">
              <Phone size={19} aria-hidden="true" />
            </span>
            <span className="contact-card-copy">
              <span>{t.phoneLabel}</span>
              <strong>+84 867 169 414</strong>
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

      <form className="contact-form" onSubmit={handleContactSubmit}>
        <h3 className="contact-form-title">{t.contactFormTitle}</h3>
        <label className="contact-field">
          <span>{t.contactNameLabel}</span>
          <input type="text" name="name" autoComplete="name" required />
        </label>
        <label className="contact-field">
          <span>{t.contactEmailLabel}</span>
          <input type="email" name="email" autoComplete="email" required />
        </label>
        <label className="contact-field contact-field-wide">
          <span>{t.contactSubjectLabel}</span>
          <input type="text" name="subject" />
        </label>
        <label className="contact-field contact-field-wide">
          <span>{t.contactMessageLabel}</span>
          <textarea name="message" rows="5" required />
        </label>
        <button className="contact-form-submit" type="submit">
          <Send size={15} aria-hidden="true" />
          {t.contactSendLabel}
        </button>
      </form>
      </div>

      <footer className="contact-footer">
        <span>© 2026 KIMINS • All rights reserved</span>
        <button
          className="back-to-top"
          type="button"
          aria-label={t.backToTop}
          title={t.backToTop}
          onClick={() => {
            const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches
              ? "auto"
              : "smooth";
            window.scrollTo({ top: 0, behavior });
          }}
        >
          <ArrowUp className="back-to-top-arrow" size={18} aria-hidden="true" />
          <img className="back-to-top-duck" src={duckCursor} alt="" />
        </button>
      </footer>
    </section>
  );
};

export default Contact;
