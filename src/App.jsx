import { useEffect, useLayoutEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Hobbies from "./components/Hobbies";
import Contact from "./components/Contact";
import Experience from "./components/Experience";
import RollingBanner from "./components/RollingBanner";
import { translations } from "./i18n";

function App() {
  const [language, setLanguage] = useState("en");
  const [theme, setTheme] = useState(() => (
    window.localStorage.getItem("portfolio-theme") === "light" ? "light" : "dark"
  ));
  const t = translations[language];

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = t.pageTitle;

    const metadata = [
      ["name", "description", t.pageDescription],
      ["property", "og:title", t.pageTitle],
      ["property", "og:description", t.pageDescription],
      ["property", "og:locale", { en: "en_US", vi: "vi_VN", ja: "ja_JP" }[language]],
    ];

    metadata.forEach(([attribute, name, content]) => {
      const tag = document.head.querySelector(`meta[${attribute}="${name}"]`);
      if (tag) tag.setAttribute("content", content);
    });
  }, [language, t.pageDescription, t.pageTitle]);

  useEffect(() => {
    let frameId = 0;
    const root = document.documentElement;

    const updateProgress = () => {
      if (frameId) return;

      frameId = window.requestAnimationFrame(() => {
        const scrollableHeight = root.scrollHeight - window.innerHeight;
        const progress =
          scrollableHeight > 0 ? Math.min(window.scrollY / scrollableHeight, 1) : 0;

        root.style.setProperty("--scroll-progress", String(progress));
        frameId = 0;
      });
    };

    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    updateProgress();

    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
      window.cancelAnimationFrame(frameId);
      root.style.removeProperty("--scroll-progress");
    };
  }, []);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return undefined;

    let frameId = 0;
    const root = document.documentElement;

    const updatePointer = (event) => {
      if (frameId) return;

      frameId = window.requestAnimationFrame(() => {
        root.style.setProperty("--pointer-x", `${event.clientX}px`);
        root.style.setProperty("--pointer-y", `${event.clientY}px`);
        frameId = 0;
      });
    };

    window.addEventListener("pointermove", updatePointer, { passive: true });

    return () => {
      window.removeEventListener("pointermove", updatePointer);
      window.cancelAnimationFrame(frameId);
      root.style.removeProperty("--pointer-x");
      root.style.removeProperty("--pointer-y");
    };
  }, []);

  useEffect(() => {
    const targets = document.querySelectorAll("[data-scroll-reveal]");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion || !("IntersectionObserver" in window)) {
      targets.forEach((target) => target.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            currentObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );

    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Navbar
        language={language}
        setLanguage={setLanguage}
        theme={theme}
        toggleTheme={() => setTheme((current) => (current === "dark" ? "light" : "dark"))}
        t={t}
      />
      <div className="scroll-progress" aria-hidden="true" />

      <main>
        <Hero t={t} />
        <RollingBanner />
        <About t={t} />
        <Skills t={t} />
        <Experience t={t} />
        <Projects t={t} />
        <Hobbies t={t} />
        <Contact t={t} />
      </main>
    </>
  );
}

export default App;
