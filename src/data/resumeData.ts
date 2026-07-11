import type {
  EducationItem,
  ExperienceItem,
  LanguageItem,
  ProjectItem,
  SkillGroup,
} from "../types";

export const heroContent = {
  eyebrow: "IT Specialist • Software Engineer",
  headline: "Building reliable systems with modern technology.",
  copy: "I design and deliver scalable IT solutions, automate operational workflows, and create user-friendly software that helps teams move faster.",
  actions: {
    projects: "#projects",
    contact: "mailto:arnab.dey@email.com",
    resume: "resume.pdf",
  },
  contacts: [
    { label: "dev.deyarnab@gmail.com", href: null },
    {
      label: "💼 LinkedIn",
      href: "https://www.linkedin.com/in/greymine/",
    },
    {
      label: "🐙 GitHub",
      href: "https://github.com/greymine-hub/",
    },
  ],
};

export const aboutContent = {
  eyebrow: "About Me",
  title: "Professional focused on performance, security, and clean delivery.",
  paragraphs: [
    "I am an IT professional with experience spanning infrastructure support, cloud operations, and software development. My work combines hands-on troubleshooting with a strong interest in building efficient, scalable systems and improving user experience.",
    "I enjoy turning complex technical challenges into practical solutions, collaborating with cross-functional teams, and continuing to grow through modern tools, automation, and cloud-native practices.",
  ],
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Front-End",
    items: ["Angular", "JavaScript", "TypeScript"],
  },
  {
    title: "Back-End",
    items: ["Spring Boot", "Python", "PHP"],
  },
  { title: "Databases", items: ["MySQL", "SQL"] },
  {
    title: "Leadership & Architecture",
    items: ["UI Architecture", "Team Leadership", "System Design"],
  },
  {
    title: "Domain Expertise",
    items: ["BFSI", "Banking", "Financial Services", "Insurance"],
  },
];

export const experiences: ExperienceItem[] = [
  {
    title: "Software Engineer",
    company: "Tata Consultancy Services (TCS)",
    period: "Apr 2024 - Present",
    bullets: [
      "UI Lead and Architect in the BFSI domain.",
      "Driving front-end architecture, design decisions, and team delivery for enterprise financial solutions.",
    ],
    projects: [
      {
        name: "TCS BaNCS",
        period: "Apr 2024 - Present",
        bullets: [
          "Contributed to banking and financial platform development.",
          "Focused on scalable UI solutions and product stability.",
        ],
      },
      {
        name: "Scandic Hotels AB",
        period: "Sep 2022 - Mar 2024",
        bullets: [
          "Worked on enterprise systems and application improvements.",
          "Collaborated across engineering and product teams to enhance reliability and delivery.",
        ],
      },
    ],
  },
  {
    title: "Software Developer",
    company: "Ivan Infotech Pvt. Ltd.",
    period: "Feb 2022 - Aug 2022",
    bullets: [
      "Developed and maintained software features for business applications.",
      "Improved code quality and application performance.",
    ],
  },
  {
    title: "Junior Software Engineer",
    company: "SynerG Technology",
    period: "Sep 2021 - Jan 2022",
    bullets: [
      "Supported feature implementation and defect resolution.",
      "Built a strong foundation in software development and teamwork.",
    ],
  },
  {
    title: "Web Developer",
    company: "Elphill Technology Pvt. Ltd.",
    period: "Mar 2020 - Aug 2021",
    bullets: [
      "Developed web applications and responsive interfaces.",
      "Worked closely with clients on feature delivery and improvements.",
    ],
  },
];

export const educationItems: EducationItem[] = [
  {
    title: "Master of Computer Applications (MCA)",
    institution: "IGNOU",
    period: "2020 - 2023",
  },
  {
    title: "Bachelor of Science (B.Sc.) in Computer Science",
    institution: "University of Calcutta",
    period: "2016 - 2019",
  },
];

export const certifications = [
  "Angular Beginner to Advanced (Udemy, June 2025)",
  "System Design (Udemy, June 2025)",
];

export const languages: LanguageItem[] = [
  { name: "Bengali", proficiency: "Native / Bilingual" },
  { name: "Hindi", proficiency: "Professional Working Proficiency" },
  { name: "English", proficiency: "Full Professional Proficiency" },
];

export const projects: ProjectItem[] = [
  {
    title: "Operations Dashboard",
    description:
      "A React-based internal dashboard for tracking support metrics and incident trends.",
    link: "https://github.com",
  },
  {
    title: "Cloud Automation Toolkit",
    description:
      "Python and Terraform scripts that streamline provisioning and policy updates.",
    link: "https://github.com",
  },
  {
    title: "Help Desk Portal",
    description:
      "A lightweight portal for ticket management, knowledge sharing, and reporting.",
    link: "https://github.com",
  },
];

export const footerLinks = [
  { label: "Email", href: "mailto:arnab.dey@email.com" },
  { label: "LinkedIn", href: "https://linkedin.com" },
  { label: "GitHub", href: "https://github.com" },
];

export const navItems = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
];
