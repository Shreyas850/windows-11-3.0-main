import {
  SiJavascript,
  SiPython,
  SiHtml5,
  SiCss3,
  SiExpress,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiBootstrap,
  SiNodedotjs,
  SiMongodb,
  SiPostman,
  SiC,
  SiDjango,
  SiMysql,
  SiPostgresql,
  SiAdobephotoshop,
  SiFigma,
  SiBlender,
} from "react-icons/si";

// Icon components (not elements) keep this file plain data, and react-icons
// ships one module per icon, so only the icons listed here end up in the bundle.
const icons = {
  javascript: [SiJavascript, "#F7DF1E"],
  python: [SiPython, "#3776AB"],
  html: [SiHtml5, "#E34F26"],
  css: [SiCss3, "#1572B6"],
  react: [SiReact, "#61DAFB"],
  next: [SiNextdotjs, "#FFFFFF"],
  tailwind: [SiTailwindcss, "#06B6D4"],
  bootstrap: [SiBootstrap, "#7952B3"],
  node: [SiNodedotjs, "#5FA04E"],
  mongodb: [SiMongodb, "#47A248"],
  postman: [SiPostman, "#FF6C37"],
  c: [SiC, "#A8B9CC"],
  express: [SiExpress, "#FFFFFF"],
  django: [SiDjango, "#44B78B"],
  mysql: [SiMysql, "#4479A1"],
  postgresql: [SiPostgresql, "#4169E1"],
  blender: [SiBlender, "#E87D0D"],
  photoshop: [SiAdobephotoshop, "#31A8FF"],
  figma: [SiFigma, "#F24E1E"],
};

const skill = (key, name, type, iconKey) => {
  const [Icon, color] = icons[iconKey];
  return { key, name, type, Icon, color };
};

export const skills = [
  skill(1, "Python", "language", "python"),
  skill(2, "JavaScript", "language", "javascript"),
  skill(3, "HTML", "language", "html"),
  skill(4, "CSS", "language", "css"),
  skill(5, "React", "framework", "react"),
  skill(6, "Next.js", "framework", "next"),
  skill(7, "TailwindCSS", "framework", "tailwind"),
  skill(8, "Bootstrap", "framework", "bootstrap"),
  skill(9, "Node.JS", "framework", "node"),
  skill(10, "MongoDB", "database", "mongodb"),
  skill(11, "Postman", "tool", "postman"),
  skill(12, "C", "language", "c"),
  skill(13, "Express", "framework", "express"),
  skill(14, "Django", "framework", "django"),
  skill(15, "MySQL", "database", "mysql"),
  skill(16, "PostgreSQL", "database", "postgresql"),
  skill(17, "Blender", "tool", "blender"),
  skill(18, "Photoshop", "tool", "photoshop"),
  skill(19, "Figma", "tool", "figma"),
];

export default skills;
