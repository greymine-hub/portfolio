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
  description: string;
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
