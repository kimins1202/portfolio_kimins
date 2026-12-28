const Education = ({ t }) => {
  return (
    <section className="about-education" id="education" aria-labelledby="education-title">
      <div className="education-header">
        <h3 className="education-title section-title" id="education-title">
          {t.educationTitle[0] && <span className="title-base">{t.educationTitle[0]}</span>}
          {t.educationTitle[1] && <span className="title-accent">{t.educationTitle[1]}</span>}
        </h3>
      </div>

      <article className="education-card">
        <div className="education-period">{t.educationPeriod}</div>
        <div className="education-details">
          <h4>{t.educationSchool}</h4>
          <strong>{t.educationDegree}</strong>
        </div>
        <p className="education-gpa">
          <span>{t.educationGpaLabel}</span>
          <strong>{t.educationGpa}</strong>
        </p>
      </article>
    </section>
  );
};

export default Education;
