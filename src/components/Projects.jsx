import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import TechnologyLogo from "./TechnologyLogo";

const projectCoverImages = [
  [
    {
      src: `${import.meta.env.BASE_URL}images/mekoedu-screen.webp`,
      className: "project-cover-image-1",
    },
    {
      src: `${import.meta.env.BASE_URL}images/mekoedu-splash.webp`,
      className: "project-cover-image-1-secondary",
    },
  ],
  [
    {
      src: `${import.meta.env.BASE_URL}images/spacesoul-home.webp`,
      className: "project-cover-image-2",
    },
  ],
  [
    {
      src: `${import.meta.env.BASE_URL}images/nutrimate-home.webp`,
      className: "project-cover-image-3",
    },
  ],
];

const Projects = ({ t }) => {
  const [selectedProjectIndex, setSelectedProjectIndex] = useState(null);
  const projectDialogRef = useRef(null);
  const selectedProject =
    selectedProjectIndex === null ? null : t.projects[selectedProjectIndex];

  useEffect(() => {
    if (selectedProject && projectDialogRef.current && !projectDialogRef.current.open) {
      projectDialogRef.current.showModal();
    }
  }, [selectedProject]);

  return (
    <section className="projects-section" id="projects" data-scroll-reveal>
      <div className="projects-header">
        <div className="section-label">{t.projectsLabel}</div>

        <h2 className="projects-title section-title">
          {t.projectsTitle[0] && <span className="title-base">{t.projectsTitle[0]}</span>}
          {t.projectsTitle[1] && <span className="title-accent">{t.projectsTitle[1]}</span>}
        </h2>
      </div>

      <div className="projects-list">
        {t.projects.map((project, index) => (
          <article className="project-card" key={project[1]}>
            <div className="project-number">{String(index + 1).padStart(2, "0")}</div>

            <div className="project-main">
              <button
                className={`project-cover project-cover-${index + 1} project-cover-has-image`}
                type="button"
                aria-label={`${t.viewProjectDetails}: ${project[1]}`}
                onClick={() => setSelectedProjectIndex(index)}
              >
                {projectCoverImages[index]?.map((image) => (
                  <img
                    className={`project-cover-image ${image.className}`}
                    src={image.src}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    decoding="async"
                    key={image.src}
                  />
                ))}
                <span className="project-cover-content">
                  <span className="project-cover-hint">
                    {t.openProjectDetails}
                    <ArrowUpRight size={12} aria-hidden="true" />
                  </span>
                </span>
              </button>
              <span className="project-category">{project[0]}</span>

              <h3>{project[1]}</h3>
              <span className="project-card-label">{t.projectRoleLabel}</span>
              <span className="project-role">{t.projectRoles[index]}</span>

              <span className="project-card-label">{t.projectOverviewLabel}</span>
              <p>{project[2]}</p>

              <span className="project-card-label">{t.projectTechLabel}</span>
              <div className="project-tech">
                {project[3].map((item) => (
                  <span key={item}>
                    <TechnologyLogo name={item} />
                    {item}
                  </span>
                ))}
              </div>

              {(t.projectLinks[index] || t.projectDemoLinks[index]) && (
                <div className="project-card-actions">
                  {t.projectLinks[index] && (
                    <a
                      className="project-card-action"
                      href={t.projectLinks[index]}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {t.projectLinkLabels[index]}
                      <span aria-hidden="true">
                        <ArrowUpRight size={14} />
                      </span>
                    </a>
                  )}
                  {t.projectDemoLinks[index] && (
                    <a
                      className="project-card-action project-card-action-secondary"
                      href={t.projectDemoLinks[index]}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {t.projectDemoLabel}
                      <span aria-hidden="true">
                        <ArrowUpRight size={14} />
                      </span>
                    </a>
                  )}
                </div>
              )}
            </div>

          </article>
        ))}
      </div>

      {selectedProject && (
        <dialog
          ref={projectDialogRef}
          className="project-dialog"
          aria-labelledby="project-dialog-title"
          aria-describedby="project-dialog-description"
          onClose={() => setSelectedProjectIndex(null)}
          onCancel={(event) => {
            event.preventDefault();
            projectDialogRef.current?.close();
          }}
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              event.preventDefault();
              projectDialogRef.current?.close();
            }
          }}
          onClick={(event) => {
            if (event.target === event.currentTarget) event.currentTarget.close();
          }}
        >
          <div className="project-dialog-content">
            <div className="project-dialog-heading">
              <span>{t.projectDetailsLabel}</span>
              <button
                className="project-dialog-close"
                type="button"
                aria-label={t.closeDetails}
                onClick={() => projectDialogRef.current?.close()}
              >
                ×
              </button>
            </div>

            <div className="project-dialog-body">
              <div
                className={`project-dialog-gallery project-dialog-gallery-${selectedProjectIndex + 1}`}
              >
                {projectCoverImages[selectedProjectIndex]?.map((image) => (
                  <img
                    key={image.src}
                    src={image.src}
                    alt={selectedProject[1]}
                    loading="lazy"
                    decoding="async"
                  />
                ))}
              </div>

              <div className="project-dialog-details">
                <span className="project-dialog-category">
                  {selectedProject[0]}
                </span>
                <h2 id="project-dialog-title">{selectedProject[1]}</h2>
                <div className="project-dialog-role-block">
                  <span className="project-dialog-role-label">
                    {t.projectRoleLabel}
                  </span>
                  <p className="project-dialog-role">
                    {t.projectRoles[selectedProjectIndex]}
                  </p>
                  {t.projectTeamSizes[selectedProjectIndex] && (
                    <p className="project-dialog-team">
                      <span>{t.projectTeamSizeLabel}</span>
                      <strong>{t.projectTeamSizes[selectedProjectIndex]}</strong>
                    </p>
                  )}
                </div>
                <h3 className="project-dialog-section-title">
                  {t.projectOverviewLabel}
                </h3>
                <p
                  id="project-dialog-description"
                  className="project-dialog-description"
                >
                  {selectedProject[2]}
                </p>

                <h3 className="project-dialog-section-title">
                  {t.projectHighlightsLabel}
                </h3>
                <ul className="project-dialog-highlights">
                  {t.projectHighlights[selectedProjectIndex].map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>

                <h3 className="project-dialog-section-title">
                  {t.projectTechLabel}
                </h3>
                <div className="project-dialog-tech">
                  {selectedProject[3].map((technology) => (
                    <span key={technology}>
                      <TechnologyLogo name={technology} />
                      {technology}
                    </span>
                  ))}
                </div>

                {(t.projectLinks[selectedProjectIndex] ||
                  t.projectDemoLinks[selectedProjectIndex]) && (
                  <div className="project-dialog-actions">
                    {t.projectLinks[selectedProjectIndex] && (
                      <a
                        className="project-dialog-link"
                        href={t.projectLinks[selectedProjectIndex]}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {t.projectLinkLabels[selectedProjectIndex]}
                        <span aria-hidden="true">
                          <ArrowUpRight size={15} />
                        </span>
                      </a>
                    )}
                    {t.projectDemoLinks[selectedProjectIndex] && (
                      <a
                        className="project-dialog-link project-dialog-link-secondary"
                        href={t.projectDemoLinks[selectedProjectIndex]}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {t.projectDemoLabel}
                        <span aria-hidden="true">
                          <ArrowUpRight size={15} />
                        </span>
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </dialog>
      )}
    </section>
  );
};

export default Projects;
