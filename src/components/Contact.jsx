const Contact = () => {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-content">
        <div className="section-label">05 / CONTACT</div>

        <h2 className="contact-title">
          LET'S CREATE
          <span>SOMETHING GOOD.</span>
        </h2>

        <p className="contact-description">
          Looking for an internship opportunity, collaboration or simply want to
          talk about software and testing?
        </p>

        <a href="mailto:your-email@gmail.com" className="contact-email">
          your-email@gmail.com
          <span className="contact-arrow">↗</span>
        </a>

        <div className="contact-socials">
          <a
            href="https://github.com/"
            target="_blank"
            rel="noreferrer"
            className="social-icon"
          >
            GH
          </a>

          <a
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noreferrer"
            className="social-icon"
          >
            IN
          </a>
        </div>
      </div>

      <footer className="contact-footer">
        <span>© 2026 KIM YẾN</span>
        <span>BUILT WITH REACT</span>
      </footer>
    </section>
  );
};

export default Contact;
