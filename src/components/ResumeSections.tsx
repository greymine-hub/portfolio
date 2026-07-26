import type {
  EducationItem,
  ExperienceItem,
  LanguageItem,
  ProjectItem,
  SkillGroup,
} from "../types";
import { SectionHeading } from "./SectionHeading";

type ResumeSectionsProps = {
  aboutContent: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
  };
  skillGroups: SkillGroup[];
  experiences: ExperienceItem[];
  educationItems: EducationItem[];
  certifications: string[];
  languages: LanguageItem[];
  projects: ProjectItem[];
};

export function ResumeSections({
  aboutContent,
  skillGroups,
  experiences,
  educationItems,
  certifications,
  languages,
  projects,
}: ResumeSectionsProps) {
  return (
    <main>
      <section id="about" className="section reveal">
        <SectionHeading
          eyebrow={aboutContent.eyebrow}
          title={aboutContent.title}
        />
        {aboutContent.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </section>

      <section id="skills" className="section reveal">
        <SectionHeading
          eyebrow="Skills"
          title="A strong blend of front-end engineering, backend capability, and architecture leadership."
        />
        <div className="skills-grid">
          {skillGroups.map((group) => (
            <article className="skill-card" key={group.title}>
              <h3>{group.title}</h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section id="experience" className="section reveal">
        <SectionHeading
          eyebrow="Experience"
          title="Career highlights across support, development, and operations."
        />
        <div className="timeline">
          {experiences.map((job) => (
            <article className="timeline-item" key={job.title}>
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <h3>{job.title}</h3>
                <p className="meta">
                  {job.company} • {job.period}
                </p>
                <ul>
                  {job.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
                {job.projects ? (
                  <div className="experience-projects">
                    {job.projects.map((project) => (
                      <div className="experience-project" key={project.name}>
                        <p className="meta">
                          {project.name} • {project.period}
                        </p>
                        <ul>
                          {project.bullets.map((bullet) => (
                            <li key={bullet}>{bullet}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="education" className="section reveal">
        <SectionHeading
          eyebrow="Education"
          title="Academic background and continuing certifications."
        />
        <div className="cards-row">
          {educationItems.map((item) => (
            <article className="info-card" key={item.title}>
              <h3>{item.title}</h3>
              <p className="meta">
                {item.institution} • {item.period}
              </p>
              {item.detail ? <p>{item.detail}</p> : null}
            </article>
          ))}
          <article className="info-card">
            <h3>Certifications</h3>
            <p className="meta">Udemy • 2025</p>
            <ul>
              {certifications.map((cert) => (
                <li key={cert}>{cert}</li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      <section id="languages" className="section reveal">
        <SectionHeading
          eyebrow="Languages"
          title="Communication and collaboration across global teams."
        />
        <div className="cards-row languages-grid">
          {languages.map((language) => (
            <article className="info-card language-card" key={language.name}>
              <h3>{language.name}</h3>
              <p className="meta">{language.proficiency}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="projects" className="section reveal">
        <SectionHeading
          eyebrow="Projects"
          title="Selected work that demonstrates practical impact."
        />

        <div className="projects-grid">
          {projects.map((p) => (
            <article key={p.title} className="project-card">
              <header>
                <span className={`domain-tag ${p.domain.toLowerCase()}`}>
                  {p.domain}
                </span>
                <h3>{p.title}</h3>
                <p className="role">
                  {p.role} • {p.company}
                </p>
              </header>
              <section>
                <p className="challenge">
                  <strong>Challenge:</strong> {p.challenge}
                </p>
                <p className="solution">
                  <strong>Solution:</strong> {p.solution}
                </p>
                <p className="impact">
                  <strong>Impact:</strong> {p.impact}
                </p>
              </section>
              <footer>
                <ul className="tech-stack">
                  {p.techStack.map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>
                <a
                  href={p.link}
                  target="_blank"
                  rel="noreferrer"
                  className="view-btn"
                >
                  View Case Study →
                </a>
              </footer>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
