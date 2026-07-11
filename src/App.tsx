import { useEffect, useState } from 'react';

type SkillGroup = {
  title: string;
  items: string[];
};

type ExperienceItem = {
  title: string;
  company: string;
  period: string;
  bullets: string[];
};

type ProjectItem = {
  title: string;
  description: string;
  link: string;
};

const skillGroups: SkillGroup[] = [
  { title: 'Programming', items: ['Python', 'JavaScript', 'TypeScript', 'SQL'] },
  { title: 'Frameworks', items: ['React', 'Node.js', 'Express', 'FastAPI'] },
  { title: 'Tools', items: ['Git & GitHub', 'Docker', 'Linux', 'CI/CD'] },
  { title: 'Cloud', items: ['AWS', 'Azure', 'Terraform', 'Monitoring'] },
];

const experiences: ExperienceItem[] = [
  {
    title: 'Senior IT Specialist',
    company: 'Northstar Technologies',
    period: '2022 – Present',
    bullets: [
      'Led endpoint and systems support for a 300+ user environment.',
      'Automated ticket triage and reporting workflows to reduce resolution time.',
      'Improved infrastructure documentation and onboarding processes.',
    ],
  },
  {
    title: 'Software Engineer',
    company: 'BlueBridge Labs',
    period: '2018 – 2022',
    bullets: [
      'Built internal tools and dashboards for operations teams.',
      'Integrated APIs and optimized performance for business-critical services.',
      'Collaborated with cross-functional teams using Agile delivery practices.',
    ],
  },
];

const projects: ProjectItem[] = [
  {
    title: 'Operations Dashboard',
    description: 'A React-based internal dashboard for tracking support metrics and incident trends.',
    link: 'https://github.com',
  },
  {
    title: 'Cloud Automation Toolkit',
    description: 'Python and Terraform scripts that streamline provisioning and policy updates.',
    link: 'https://github.com',
  },
  {
    title: 'Help Desk Portal',
    description: 'A lightweight portal for ticket management, knowledge sharing, and reporting.',
    link: 'https://github.com',
  },
];

function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') === 'dark' ? 'dark' : 'light';
    }
    return 'light';
  });

  useEffect(() => {
    document.body.classList.toggle('dark', theme === 'dark');
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    const revealElements = document.querySelectorAll<HTMLElement>('.reveal');
    if (!('IntersectionObserver' in window)) {
      revealElements.forEach((element) => element.classList.add('visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    revealElements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="page-shell">
      <nav className="top-nav" aria-label="Primary Navigation">
        <a href="#top" className="brand">Arnab Dey</a>
        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <button
            id="themeToggle"
            className="theme-toggle"
            aria-label="Toggle dark mode"
            onClick={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
          >
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
        </div>
      </nav>

      <header className="hero section reveal" id="top">
        <div className="hero-content">
          <p className="eyebrow">IT Specialist • Software Engineer</p>
          <h1>Building reliable systems with modern technology.</h1>
          <p className="hero-copy">
            I design and deliver scalable IT solutions, automate operational workflows,
            and create user-friendly software that helps teams move faster.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#projects">View Projects</a>
            <a className="btn btn-secondary" href="mailto:arnab.dey@email.com">Contact Me</a>
            <a className="btn btn-secondary" href="resume.pdf" download>
              Download Resume
            </a>
          </div>
          <ul className="contact-list">
            <li>dev.deyarnab@gmail.com</li>
            <li>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer">
                💼 LinkedIn
              </a>
            </li>
            <li>
              <a href="https://github.com" target="_blank" rel="noreferrer">
                🐙 GitHub
              </a>
            </li>
          </ul>
        </div>
      </header>

      <main>
        <section id="about" className="section reveal">
          <div className="section-heading">
            <p className="eyebrow">About Me</p>
            <h2>Professional focused on performance, security, and clean delivery.</h2>
          </div>
          <p>
            I am an IT professional with experience spanning infrastructure support, cloud operations,
            and software development. My work combines hands-on troubleshooting with a strong interest in
            building efficient, scalable systems and improving user experience.
          </p>
          <p>
            I enjoy turning complex technical challenges into practical solutions, collaborating with
            cross-functional teams, and continuing to grow through modern tools, automation, and cloud-native practices.
          </p>
        </section>

        <section id="skills" className="section reveal">
          <div className="section-heading">
            <p className="eyebrow">Skills</p>
            <h2>A balanced mix of engineering, infrastructure, and product thinking.</h2>
          </div>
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
          <div className="section-heading">
            <p className="eyebrow">Experience</p>
            <h2>Career highlights across support, development, and operations.</h2>
          </div>
          <div className="timeline">
            {experiences.map((job) => (
              <article className="timeline-item" key={job.title}>
                <div className="timeline-marker"></div>
                <div className="timeline-content">
                  <h3>{job.title}</h3>
                  <p className="meta">{job.company} • {job.period}</p>
                  <ul>
                    {job.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="education" className="section reveal">
          <div className="section-heading">
            <p className="eyebrow">Education</p>
            <h2>Academic background and continuing certifications.</h2>
          </div>
          <div className="cards-row">
            <article className="info-card">
              <h3>B.Sc. in Computer Science</h3>
              <p className="meta">State University • 2014 – 2018</p>
            </article>
            <article className="info-card">
              <h3>Cloud Computing Certification</h3>
              <p className="meta">AWS • 2023</p>
            </article>
            <article className="info-card">
              <h3>IT Service Management</h3>
              <p className="meta">ITIL Foundation • 2021</p>
            </article>
          </div>
        </section>

        <section id="projects" className="section reveal">
          <div className="section-heading">
            <p className="eyebrow">Projects</p>
            <h2>Selected work that demonstrates practical impact.</h2>
          </div>
          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.title}>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <a href={project.link} target="_blank" rel="noreferrer">
                  View Repo
                </a>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className="footer reveal">
        <p>© 2026 Arnab Dey. All rights reserved.</p>
        <div className="footer-links">
          <a href="mailto:arnab.dey@email.com">Email</a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href="https://github.com" target="_blank" rel="noreferrer">
            GitHub
          </a>
        </div>
      </footer>
    </div>
  );
}

export default App;
