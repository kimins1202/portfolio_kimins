const steps = [
  {
    number: "01",
    title: "FIND",
    description: "Understand requirements and identify possible problems.",
  },
  {
    number: "02",
    title: "REPRODUCE",
    description: "Create clear steps to reproduce the issue.",
  },
  {
    number: "03",
    title: "REPORT",
    description: "Document bugs with expected and actual results.",
  },
  {
    number: "04",
    title: "VERIFY",
    description: "Retest fixes and make sure the issue is resolved.",
  },
];

const QASection = () => {
  return (
    <section className="qa-section" id="qa">
      <div className="qa-header">
        <div className="section-label">04 / BUG HUNT</div>

        <h2 className="qa-title">
          I DON'T JUST
          <span>FIND BUGS.</span>
        </h2>

        <p className="qa-intro">
          I follow a structured testing process to understand, reproduce,
          document and verify software issues.
        </p>
      </div>

      <div className="qa-process">
        {steps.map((step, index) => (
          <div className="qa-step" key={step.number}>
            <div className="qa-step-number">{step.number}</div>

            <div className="qa-step-content">
              <h3>{step.title}</h3>

              <p>{step.description}</p>
            </div>

            {index < steps.length - 1 && <div className="qa-step-line"></div>}
          </div>
        ))}
      </div>

      <div className="qa-bottom">
        <div className="qa-message">
          <span>MY APPROACH</span>

          <p>Curious about how things break. Careful about how things work.</p>
        </div>

        <div className="qa-skills">
          <span className="qa-skill">
            <span className="qa-skill-dot"></span>
            TEST CASES
          </span>

          <span className="qa-skill">
            <span className="qa-skill-dot"></span>
            BUG REPORTS
          </span>

          <span className="qa-skill">
            <span className="qa-skill-dot"></span>
            API TESTING
          </span>

          <span className="qa-skill">
            <span className="qa-skill-dot"></span>
            SQL
          </span>
        </div>
      </div>
    </section>
  );
};

export default QASection;
