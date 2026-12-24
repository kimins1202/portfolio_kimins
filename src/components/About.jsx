const About = () => {
  return (
    <section className="about-section" id="about">
      <div className="section-label">01 / ABOUT</div>

      <div className="about-content">
        <div>
          <h2 className="about-title">
            MORE THAN
            <span>JUST CODE.</span>
          </h2>
        </div>

        <div className="about-text">
          <p>
            I'm <strong>Kim Yến</strong>, a Software Engineering student who is
            interested in Software Testing, Quality Assurance and Frontend
            Development.
          </p>

          <p>
            I enjoy understanding how a product works, finding problems, testing
            different scenarios and improving the experience for users.
          </p>

          <p>
            Currently, I'm building my skills in
            <span className="about-highlight">
              Manual Testing, API Testing, SQL
            </span>
            and modern Frontend development.
          </p>
        </div>
      </div>

      <div className="about-info">
        <div>
          <span>LOCATION</span>
          <strong>CAN THO, VIETNAM</strong>
        </div>

        <div>
          <span>FIELD</span>
          <strong>SOFTWARE ENGINEERING</strong>
        </div>

        <div>
          <span>FOCUS</span>
          <strong>QA / TESTING / FRONTEND</strong>
        </div>
      </div>
    </section>
  );
};

export default About;
