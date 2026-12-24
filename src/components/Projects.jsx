const projects = [
  {
    number: "01",
    category: "WEB APPLICATION",
    title: "NUTRIMATE",
    description:
      "A nutrition-focused food e-commerce website with AI-powered recommendations and NutriBot.",
    tech: ["Vue 3", "Vite", "Tailwind", "Pinia", "MySQL"],
  },
  {
    number: "02",
    category: "MOBILE APPLICATION",
    title: "MEKOEDU",
    description:
      "A Moodle-based mobile learning application with courses, quizzes, exam sessions and results.",
    tech: ["React Native", "Expo", "Moodle API", "Axios"],
  },
];

const Projects = () => {
  return (
    <section className="projects-section" id="projects">
      <div className="projects-header">
        <div className="section-label">03 / MISSIONS</div>

        <h2 className="projects-title">
          SELECTED <span>PROJECTS</span>
        </h2>
      </div>

      <div className="projects-list">
        {projects.map((project) => (
          <article className="project-card" key={project.number}>
            <div className="project-number">{project.number}</div>

            <div className="project-main">
              <span className="project-category">{project.category}</span>

              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <div className="project-tech">
                {project.tech.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </div>

            <div className="project-footer">
              <span>VIEW PROJECT</span>

              <span className="project-arrow">↗</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Projects;
