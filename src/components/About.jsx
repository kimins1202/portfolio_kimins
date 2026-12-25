import Education from "./Education";

const About = ({ t }) => {
  return (
    <section className="about-section" id="about" data-scroll-reveal>
      <div className="section-label">{t.aboutLabel}</div>

      <div className="about-content">
        <div>
          <h2 className="about-title">
            {t.aboutTitle[0]}
            {t.aboutTitle[1] && <span>{t.aboutTitle[1]}</span>}
          </h2>
        </div>

        <div className="about-text">
          {t.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>

      <div className="about-info">
        {t.aboutInfo.map(([label, value]) => (
          <div key={label}>
            <span>{label}</span>
            <strong>{value}</strong>
          </div>
        ))}
      </div>

      <Education t={t} />
    </section>
  );
};

export default About;
