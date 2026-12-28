import TechnologyLogo from "./TechnologyLogo";

const Experience = ({ t }) => {
  return (
    <section className="experience-section" id="experience" data-scroll-reveal>
      <div className="section-label">{t.experienceLabel}</div>

      <div className="experience-header">
        <h2 className="experience-title section-title">
          {t.experienceTitle[0] && <span className="title-base">{t.experienceTitle[0]}</span>}
          {t.experienceTitle[1] && <span className="title-accent">{t.experienceTitle[1]}</span>}
        </h2>
      </div>

      <article className="experience-card">
        <div className="experience-main">
          <div className="experience-heading">
            <h3>{t.experienceRole}</h3>
            <div className="experience-period">{t.experiencePeriod}</div>
          </div>
          <strong>
            {t.experienceCompany} · {t.experienceLocation}
          </strong>
          <p>{t.experienceIntro}</p>
          <h4 className="experience-contributions-title">
            {t.experienceContributionsLabel}
          </h4>
          <ul>
            {t.experienceItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <div className="experience-tech">
            {t.experienceTech.map((technology) => (
              <span key={technology}>
                <TechnologyLogo name={technology} />
                {technology}
              </span>
            ))}
          </div>
        </div>
      </article>
    </section>
  );
};

export default Experience;
