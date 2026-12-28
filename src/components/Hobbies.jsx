import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import HobbyIllustration from "./HobbyIllustration";

const Hobbies = ({ t }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const hobbiesGridRef = useRef(null);

  useEffect(() => {
    const grid = hobbiesGridRef.current;
    if (!grid || !("IntersectionObserver" in window)) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.3 },
    );

    observer.observe(grid);

    return () => {
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isVisible || reduceMotion || t.hobbies.length < 2) return undefined;

    const intervalId = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % t.hobbies.length);
    }, 5200);

    return () => window.clearInterval(intervalId);
  }, [isVisible, t.hobbies.length]);

  return (
    <section className="hobbies-section" id="hobbies" data-scroll-reveal>
      <div className="hobbies-header">
        <div className="section-label">{t.hobbiesLabel}</div>
        <h2 className="hobbies-title section-title">
          {t.hobbiesTitle[0] && <span className="title-base">{t.hobbiesTitle[0]}</span>}
          <span className="title-accent">{t.hobbiesTitle[1]}</span>
        </h2>
      </div>

      <div className="hobby-deck">
        <div className="hobbies-grid" ref={hobbiesGridRef}>
          {t.hobbies.map(([title, description], index) => {
            const stackPosition = (index - activeIndex + t.hobbies.length) % t.hobbies.length;
            const carouselClass = ["is-active", "is-next", "is-hidden", "is-previous"][
              stackPosition
            ];

            return (
              <article
                className={`hobby-card ${carouselClass || "is-hidden"}`}
                aria-hidden={stackPosition !== 0}
                key={title}
              >
                <div className="hobby-illustration">
                  <HobbyIllustration variant={index} />
                </div>
                <span className="hobby-card-number" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            );
          })}
        </div>
        <div className="hobby-deck-controls">
          <div className="hobby-deck-progress" aria-hidden="true">
            {t.hobbies.map(([title], index) => (
              <span className={index === activeIndex ? "is-active" : ""} key={title} />
            ))}
          </div>
          <div className="hobby-deck-navigation">
            <span className="hobby-deck-count" aria-hidden="true">
              <span>{String(activeIndex + 1).padStart(2, "0")}</span>
              <span>/ {String(t.hobbies.length).padStart(2, "0")}</span>
            </span>
            <button
              type="button"
              aria-label={t.previousHobby}
              onClick={() => setActiveIndex((index) => (index - 1 + t.hobbies.length) % t.hobbies.length)}
            >
              <ChevronLeft size={17} aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label={t.nextHobby}
              onClick={() => setActiveIndex((index) => (index + 1) % t.hobbies.length)}
            >
              <ChevronRight size={17} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hobbies;
