const QASection = ({ t }) => {
  return (
    <section className="qa-section" id="workflow">
      <div className="qa-header">
        <div className="section-label">{t.workflowLabel}</div>

        <h2 className="qa-title">
          {t.workflowTitle[0]}
          <span>{t.workflowTitle[1]}</span>
        </h2>

        <p className="qa-intro">{t.workflowIntro}</p>
      </div>

      <div className="qa-process">
        {t.workflowSteps.map((step, index) => (
          <div className="qa-step" key={step[0]}>
            <div className="qa-step-number">{step[0]}</div>

            <div className="qa-step-content">
              <h3>{step[1]}</h3>
              <p>{step[2]}</p>
            </div>

            {index < t.workflowSteps.length - 1 && <div className="qa-step-line"></div>}
          </div>
        ))}
      </div>

      <div className="qa-bottom">
        <div className="qa-message">
          <span>{t.workflowLabel}</span>
          <p>{t.workflowIntro}</p>
        </div>

        <div className="qa-skills">
          {t.workflowFocus.map((item) => (
            <span className="qa-skill" key={item}>
              <span className="qa-skill-dot"></span>
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default QASection;
