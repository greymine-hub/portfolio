import type {
  EducationItem,
  ExperienceItem,
  LanguageItem,
  ProjectItem,
  SkillGroup,
} from "../types";

export const heroContent = {
  eyebrow: "IT Specialist • Software Engineer",
  headline:
    "Architecting scalable, intelligent digital platforms with modern frontend technology.",
  copy: "I design and deliver high-performance web systems, automate workflows, and lead teams to build user-centric solutions across BFSI and hospitality domains.",
  actions: {
    projects: "#projects",
    contact: "mailto:dev.deyarnab@email.com",
    resume: "ARNAB_RESUME_v3_JAN26.pdf",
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
    "Software Engineer & Frontend Architect with 7+ years of experience designing scalable digital platforms across BFSI and hospitality domains. I specialize in Angular and React ecosystems, system design, and intelligent automation that reduce resource dependency by 50%. Passionate about building products that enhance customer experience and streamline operations.",
    "I enjoy turning complex technical challenges into practical solutions, collaborating with cross-functional teams, and continuing to grow through modern tools, automation, and cloud-native practices.",
  ],
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Front-End",
    items: [
      "Angular",
      "React",
      "JavaScript",
      "TypeScript",
      "RxJs",
      "NgRx",
      "HTML",
      "SCSS/SASS",
      "CSS",
    ],
  },
  {
    title: "Back-End",
    items: ["Java", "Spring Boot", "Python", "Flask", "PHP", "CodeIgniter 3"],
  },
  {
    title: "Databases",
    items: ["Postgres", "MySQL", "SQL"],
  },
  {
    title: "DevOps & Tools",
    items: ["Git", "GitLab", "Bitbucket", "Jira"],
  },
  {
    title: "Leadership & Architecture",
    items: ["UI Architecture", "Team Leadership", "System Design"],
  },
  {
    title: "Core Competencies",
    items: ["Data Structures", "AI-driven Automation"],
  },
  {
    title: "Domain Expertise",
    items: [
      "BFSI",
      "Banking",
      "Financial Services",
      "Insurance",
      "Hospitality",
      "E-commerce",
    ],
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
    title: "Insurance Management System",
    company: "TCS BaNCS",
    role: "UI Architect & Team Lead",
    domain: "BFSI",
    challenge: "Needed a scalable insurance platform for multi-region clients.",
    solution:
      "Architected a modular Angular–Spring Boot system with AI-driven automation and CI/CD integration.",
    impact: "Reduced resource dependency by 50% and improved delivery speed.",
    techStack: ["Angular", "Spring Boot", "RxJs", "NgRx", "GitLab"],
    link: "https://linkedin.com/in/greymine",
  },
  {
    title: "Hospitality Solutions",
    company: "Scandic Hotels AB",
    role: "Systems Engineer",
    domain: "Hospitality",
    challenge:
      "Complex business workflows needed streamlined digital management.",
    solution:
      "Collaborated with stakeholders to design tailored UI features and improve operational flow.",
    impact: "Enhanced user experience and reduced manual processes.",
    techStack: ["Angular", "TypeScript", "Spring Boot"],
    link: "https://linkedin.com/in/greymine",
  },
  {
    title: "E-commerce Platform",
    company: "Ivan Infotech",
    role: "Software Developer",
    domain: "Retail",
    challenge: "Client required a high-performance, scalable online store.",
    solution:
      "Developed a robust frontend architecture and optimized UI/UX workflows for faster load times.",
    impact: "Improved engagement and scalability across devices.",
    techStack: ["Angular", "JavaScript", "MySQL"],
    link: "https://linkedin.com/in/greymine",
  },
  {
    title: "Banking & Finance Applications",
    company: "SynerG Technology",
    role: "Junior Software Engineer",
    domain: "BFSI",
    challenge:
      "Needed secure, modular web applications for financial operations.",
    solution:
      "Built responsive Angular 13 apps using RxJs and NgRx with reusable components.",
    impact: "Improved stability and maintainability.",
    techStack: ["Angular 13", "RxJs", "NgRx"],
    link: "https://linkedin.com/in/greymine",
  },
];

export const footerLinks = [
  { label: "Email", href: "mailto:dev.deyarnab@email.com" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/greymine/" },
  { label: "GitHub", href: "https://github.com/greymine-hub/" },
];

export const navItems = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
];
