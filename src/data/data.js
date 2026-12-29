// Static profile content. Icons for the skill list live in ./skills.js so the
// (large) icon package is only downloaded when the About Me window is opened.

const githubLink = "https://github.com/Shreyas850";

// Profile Description
export const profileDescription = [
  "Hello, I'm Shreyas, an experienced front-end & back-end web developer specializing in crafting seamless and dynamic user experiences. With expertise in HTML, CSS, JavaScript, and modern frameworks like React and Next.js. & app developing languages like kotlin, java, rust, c++, c#, objective c, c/c++, makefile. I bring innovative designs to life and ensure they perform flawlessly across all devices. Let's create exceptional web & app experiences together!",
];

// Work Experience Template
export const workExperienceTemplate = [
  {
    key: 1,
    company: "", // Add company name here
    description: [
      "", // Add description points here
    ],
    duration: "", // Add duration here
    designation: "", // Add designation here
    type: "work",
  },
];

// GitHub Repositories
export const githubRepos = [
{
    name: "Portfolio",
    techUsed: ["HTML", "CSS", "JavaScript"],
    description: "Uncover deeper insights into my journey and capabilities.",
    githubLink: `${githubLink}/Portfolio`,
    liveURL: `${githubLink}/Portfolio`,
  },
  {
    name: "Emoji-TicTacToe",
    techUsed: ["React", "TailwindCSS"],
    description:
      "Emoji TicTacToe adds a fun twist to the classic game with colorful emojis, offering single and local multiplayer modes, responsive design, and captivating animations.",
    githubLink: `${githubLink}/Emoji-TicTacToe`,
    liveURL: "https://emoji-tic-tac-toe.vercel.app/",
  },
  {
    name: "GTA-VI(Early Access)",
    techUsed: ["Python"],
    description:
      "Explore chaos in GTA VI(Early Access), a Python and Ursina-powered open-world adventure. Engage in a gripping narrative, experience dynamic gameplay, and unlock exclusive updates. Navigate the urban jungle and gear up for the thrill!",
    githubLink: `${githubLink}/GTA-VI-Early-Access-`,
    liveURL: "https://github.com/Shreyas850/GTA-VI-Early-access",
  },
  {
    name: "NYX",
    techUsed: ["HTML", "CSS", "JavaScript"],
    description:
      "NYX is a sleek Website Blocker that empowers users to block distracting websites for set durations, promoting productivity and focus.",
    githubLink: `${githubLink}/nyx`,
    liveURL: "https://github.com/Shreyas850/nyx-website-blocker",
  },
];

// Education Experience
export const educationExperience = [
  {
    key: 1,
    institution: "Alliance University",
    graduation: "August 2030",
    degree: "AI & ML",
    type: "education",
  },
  {
    key: 2,
    institution: "Mandavya Higher Primary High School & JSS Pre University College ",
    graduation: "April 2024 & May 2026",
    degree: "XI, XII",
    type: "education",
  },
];

const appsData = [
  {
    id: 1,
    name: "Google Chrome",
    icon: "/images/apps/chrome.png",
    action: "browser",
    size: "w-16 h-16",
  },
  {
    id: 2,
    name: "About Me",
    icon: "/images/apps/folder.png",
    action: "explorer",
    size: "w-16 h-16",
  },
  {
    id: 3,
    name: "Recycle Bin",
    icon: "/images/apps/recyclebin.png",
    action: "recycle",
    size: "w-14 h-14",
  },
  {
    id: 4,
    name: "Microsoft Edge",
    icon: "/images/apps/edge.png",
    action: "browser",
    size: "w-11 h-11",
  },
  {
    id: 5,
    name: "Calculator",
    icon: "/images/apps/calculator.png",
    action: "calculator",
    size: "w-11 h-11",
  },
  {
    id: 6,
    name: "VS Code",
    icon: "/images/apps/vscode.svg",
    action: "vscode",
    size: "w-10 h-10",
  },
  {
    id: 7,
    name: "Emoji TicTacToe",
    icon: "/images/apps/emoji.svg",
    action: "app",
    subAction: "emoji",
    size: "w-10 h-10",
  },
  {
    id: 8,
    name: "Spotify",
    icon: "/images/apps/spotify.svg",
    action: "app",
    subAction: "spotify",
    size: "w-10 h-10",
  },
  {
    id: 9,
    name: "Terminal",
    icon: "/images/apps/terminal.png",
    action: "app",
    subAction: "terminal",
    size: "w-10 h-10",
  },
];

// Apps listed in the Start menu "Pinned" grid. Every entry launches a real window.
export const pinnedApps = [
  { id: 1, name: "Google Chrome", icon: "/images/apps/chrome.png", action: "browser" },
  { id: 2, name: "Microsoft Edge", icon: "/images/apps/edge.png", action: "browser" },
  { id: 3, name: "About Me", icon: "/images/apps/folder.png", action: "explorer" },
  { id: 4, name: "VS Code", icon: "/images/apps/vscode.svg", action: "vscode" },
  { id: 5, name: "Calculator", icon: "/images/apps/calculator.png", action: "calculator" },
  { id: 6, name: "Terminal", icon: "/images/apps/terminal.png", action: "app", subAction: "terminal" },
  { id: 7, name: "Emoji TicTacToe", icon: "/images/apps/emoji.svg", action: "app", subAction: "emoji" },
  { id: 8, name: "Spotify", icon: "/images/apps/spotify.svg", action: "app", subAction: "spotify" },
  { id: 9, name: "Recycle Bin", icon: "/images/apps/recyclebin.png", action: "recycle" },
];

// "Recommended" tiles in the Start menu.
export const recommendedApps = [
  {
    id: 1,
    name: "About Me",
    description: "Read the full story",
    icon: "/images/apps/folder.png",
    action: "explorer",
  },
  {
    id: 2,
    name: "My Stuffs",
    description: "Projects & experiments",
    icon: "/images/folders/projects.png",
    action: "explorer",
    subAction: { page: "My Stuffs" },
  },
  {
    id: 3,
    name: "Calculator",
    description: "It does maths now",
    icon: "/images/apps/calculator.png",
    action: "calculator",
  },
  {
    id: 4,
    name: "Terminal",
    description: "Try `help`",
    icon: "/images/apps/terminal.png",
    action: "app",
    subAction: "terminal",
  },
];

// Export default data
export default appsData;

// Social Media Links
export const socialMediaLinks = {
  github: githubLink,
};
