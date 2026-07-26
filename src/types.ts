export type SkillGroup = {
  title: string;
  items: string[];
};

export type ExperienceProject = {
  name: string;
  period: string;
  bullets: string[];
};

export type ExperienceItem = {
  title: string;
  company: string;
  period: string;
  bullets: string[];
  projects?: ExperienceProject[];
};

export type ProjectItem = {
  title: string;
  role: string;
  company: string;
  domain: string;
  challenge: string;
  solution: string;
  techStack: string[];
  // description: string;
  impact: string;
  link: string;
};

export type EducationItem = {
  title: string;
  institution: string;
  period: string;
  detail?: string;
};

export type LanguageItem = {
  name: string;
  proficiency: string;
};
