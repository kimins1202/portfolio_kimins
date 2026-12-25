import { ClipboardCheck, Network, UserCheck } from "lucide-react";
import { mdiMicrosoftVisualStudioCode } from "@mdi/js";
import {
  siCss,
  siDocker,
  siExpo,
  siExpress,
  siFacebook,
  siFigma,
  siGit,
  siGithub,
  siGooglegemini,
  siHtml5,
  siJavascript,
  siMongodb,
  siMoodle,
  siNodedotjs,
  siOpensearch,
  siPostgresql,
  siPostman,
  siPython,
  siReact,
  siTailwindcss,
  siTypescript,
  siVite,
  siVuedotjs,
} from "simple-icons";

const iconsByTechnology = {
  html: [siHtml5],
  css: [siCss],
  javascript: [siJavascript],
  typescript: [siTypescript],
  vue: [siVuedotjs],
  "vue 3": [siVuedotjs],
  "vue.js": [siVuedotjs],
  react: [siReact],
  "react native": [siReact],
  "tailwind css": [siTailwindcss],
  "node.js": [siNodedotjs],
  "express.js": [siExpress],
  python: [siPython],
  mongodb: [siMongodb],
  postgresql: [siPostgresql],
  git: [siGit],
  github: [siGithub],
  moodle: [siMoodle],
  docker: [siDocker],
  facebook: [siFacebook],
  figma: [siFigma],
  postman: [siPostman],
  vite: [siVite],
  expo: [siExpo],
  opensearch: [siOpensearch],
  "gemini ai": [siGooglegemini],
};

const semanticIconsByTechnology = {
  "manual testing": ClipboardCheck,
  uat: UserCheck,
};

const TechnologyLogo = ({ name, reserveSpace = false }) => {
  const technology = name.trim().toLowerCase();
  const icons = iconsByTechnology[technology];
  const SemanticIcon = semanticIconsByTechnology[technology];

  if (technology === "vs code") {
    return (
      <svg
        className="technology-logo"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path d={mdiMicrosoftVisualStudioCode} fill="currentColor" />
      </svg>
    );
  }

  if (technology === "groq ai") {
    return (
      <svg
        className="technology-logo"
        viewBox="0 0 33 33"
        aria-hidden="true"
      >
        <path fill="currentColor" d="M.54.39h32v32h-32z" />
        <path
          fill="#0f3d38"
          d="m18.445 4.406-9.468 13.74 7.341.665-1.69 9.578 9.469-13.74-7.342-.664 1.69-9.579Z"
        />
      </svg>
    );
  }

  if (SemanticIcon) {
    return <SemanticIcon className="technology-logo" aria-hidden="true" />;
  }

  if (
    ["rest api", "rest api integration", "tích hợp rest api", "rest api連携"].includes(
      technology,
    )
  ) {
    return (
      <Network
        className="technology-logo technology-logo-api"
        aria-hidden="true"
      />
    );
  }

  if (!icons?.length) {
    return reserveSpace ? (
      <span className="technology-logo-group technology-logo-placeholder" aria-hidden="true" />
    ) : null;
  }

  return (
    <span className="technology-logo-group" aria-hidden="true">
      {icons.map((icon) => (
        <svg
          key={icon.title}
          className="technology-logo"
          viewBox="0 0 24 24"
        >
          <path d={icon.path} fill="currentColor" />
        </svg>
      ))}
    </span>
  );
};

export default TechnologyLogo;
