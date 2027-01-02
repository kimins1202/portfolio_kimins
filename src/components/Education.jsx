import { useEffect, useRef, useState } from "react";

const Education = ({ t }) => {
  const { score, maximum } = t.educationGpa;
  const [displayedGpa, setDisplayedGpa] = useState(() => (
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    !("IntersectionObserver" in window)
      ? score
      : 0
  ));
  const gpaRef = useRef(null);

  useEffect(() => {
    const gpaElement = gpaRef.current;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion || !("IntersectionObserver" in window)) return undefined;

    let frameId = 0;
    let startTime;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;

        observer.disconnect();

        const animate = (timestamp) => {
          if (startTime === undefined) startTime = timestamp;
          const progress = Math.min((timestamp - startTime) / 1400, 1);
          const easedProgress = 1 - (1 - progress) ** 3;

          setDisplayedGpa(score * easedProgress);

          if (progress < 1) {
            frameId = window.requestAnimationFrame(animate);
          } else {
            setDisplayedGpa(score);
          }
        };

        frameId = window.requestAnimationFrame(animate);
      },
      { threshold: 0.4 },
    );

    observer.observe(gpaElement);

    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(frameId);
    };
  }, [score]);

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
          <strong ref={gpaRef}>
            {displayedGpa.toFixed(2)} / {maximum.toFixed(1)}
          </strong>
        </p>
      </article>
    </section>
  );
};

export default Education;
