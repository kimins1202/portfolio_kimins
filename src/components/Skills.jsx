const skills = [
  {
    number: "01",
    title: "TESTING",
    items: [
      "Manual Testing",
      "Test Case Design",
      "Bug Reporting",
      "Regression Testing",
    ],
  },
  {
    number: "02",
    title: "API & DATA",
    items: ["Postman", "REST API", "SQL", "Database Testing"],
  },
  {
    number: "03",
    title: "FRONTEND",
    items: ["HTML / CSS", "JavaScript", "React", "Vue.js"],
  },
  {
    number: "04",
    title: "TOOLS",
    items: ["Git / GitHub", "Jira", "Figma", "VS Code"],
  },
];

const Skills = () => {
  return (
    <section className="skills-section" id="skills">
      <div className="skills-header">
        <div className="section-label">02 / ARSENAL</div>

        <h2 className="skills-title">
          MY <span>SKILLS</span>
        </h2>
      </div>

      <div className="skills-grid">
        {skills.map((skill) => (
          <div className="skill-card" key={skill.number}>
            <div className="skill-card-top">
              <span>{skill.number}</span>
              <span className="skill-line"></span>
            </div>

            <h3>{skill.title}</h3>

            <ul>
              {skill.items.map((item) => (
                <li key={item}>
                  <span className="skill-dot"></span>
                  {item}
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
