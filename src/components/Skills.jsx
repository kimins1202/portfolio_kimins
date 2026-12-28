import TechnologyLogo from "./TechnologyLogo";

const Skills = ({ t }) => {
  return (
    <section className="skills-section" id="skills" data-scroll-reveal>
      <div className="skills-header">
        <div className="section-label">{t.skillsLabel}</div>

        <h2 className="skills-title section-title">
          {t.skillsTitle[0] && <span className="title-base">{t.skillsTitle[0]}</span>}
          {t.skillsTitle[1] && <span className="title-accent">{t.skillsTitle[1]}</span>}
        </h2>
      </div>

      <div className="skills-grid">
        {t.skills.map((skill, index) => (
          <div className="skill-card" key={skill[0]}>
            <div className="skill-card-top">
              <span>{String(index + 1).padStart(2, "0")}</span>
              <span className="skill-line"></span>
            </div>

            <h3>{skill[0]}</h3>

            <ul>
              {skill.slice(1).map((item) => (
                <li key={item}>
                  <TechnologyLogo name={item} reserveSpace />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
