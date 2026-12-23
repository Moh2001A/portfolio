/**
 * All site content lives here.
 * Optional values left as "" (or empty lists) are hidden from the site.
 */
export const profile = {
  name: "Mohammed Ramadan Yasser Alkafarna",
  shortName: "Mohammed Alkafarna",
  initials: "MA",
  role: "Full Stack Developer",
  greeting: "Hi, There!",
  bio: "I build modern, responsive web applications from end to end: clean, accessible interfaces with React and Next.js, backed by reliable server-side code with Node.js and Laravel.",
  location: "Gaza, Palestine",
  university: "Al-Azhar University",
  major: "Computer Systems Engineering",
  educationStatus: "Graduate",
  email: "mohammedalkafarna2001@gmail.com",
  phone: "+970 599 739 985",
  phoneDigits: "970599739985",
  image: "/images/profile.png", // file in public/images
  cv: "", // e.g. "/cv.pdf" (put the file in public)
  github: "https://github.com/Moh2001A",
  linkedin: "", // e.g. "https://www.linkedin.com/in/username"
};

export const about = [
  "I'm a full stack developer and a Computer Systems Engineering graduate from Al-Azhar University. I enjoy turning ideas into fast, easy-to-use web applications and taking care of every layer, from the user interface to the server.",
  "I write typed, readable and maintainable code, and I pay attention to the details that users notice: performance, responsiveness and consistency. I'm looking to join a team where I can contribute, keep learning and build products that matter.",
];

export const mailtoHref = `mailto:${profile.email}?subject=${encodeURIComponent(
  "Job Opportunity - From Your Portfolio",
)}`;

export const telHref = `tel:+${profile.phoneDigits}`;

export const whatsappHref = (text?: string) =>
  `https://wa.me/${profile.phoneDigits}${
    text ? `?text=${encodeURIComponent(text)}` : ""
  }`;

export const skillGroups = [
  {
    title: "Languages",
    description: "The core I build on",
    skills: ["TypeScript", "JavaScript", "PHP"],
  },
  {
    title: "Frontend",
    description: "Responsive, accessible interfaces",
    skills: ["React.js", "Next.js", "HTML5", "CSS3", "Tailwind CSS", "Bootstrap"],
  },
  {
    title: "Backend",
    description: "Server-side logic and APIs",
    skills: ["Node.js", "Laravel"],
  },
] as const;

export type SkillName = (typeof skillGroups)[number]["skills"][number];

export type Project = {
  title: string;
  description: string;
  tech: string[];
  image?: string; // e.g. "/images/projects/shop.png"
  github?: string;
  demo?: string;
};

/**
 * The Projects section and its menu link appear once this list has an item:
 * {
 *   title: "Online Store",
 *   description: "What it does and what you built.",
 *   tech: ["Next.js", "Laravel"],
 *   image: "/images/projects/store.png",
 *   github: "https://github.com/...",
 *   demo: "https://...",
 * },
 */
export const projects: Project[] = [];

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  ...(projects.length > 0 ? [{ id: "projects", label: "Projects" }] : []),
  { id: "contact", label: "Contact" },
];
