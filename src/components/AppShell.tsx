import { useTheme } from "../context/ThemeContext";
import { useRevealOnScroll } from "../hooks/useRevealOnScroll";
import type { JSX } from "react";

type AppShellProps = {
  brand: string;
  navItems: Array<{ label: string; href: string }>;
  heroContent: {
    eyebrow: string;
    headline: string;
    copy: string;
    actions: {
      projects: string;
      contact: string;
      resume: string;
    };
    contacts: Array<{ label: string; href: string | null }>;
  };
  footerLinks: Array<{ label: string; href: string }>;
  children: JSX.Element;
};

export function AppShell({
  brand,
  navItems,
  heroContent,
  footerLinks,
  children,
}: AppShellProps) {
  const { theme, toggleTheme } = useTheme();

  useRevealOnScroll();

  return (
    <div className="page-shell">
      <nav className="top-nav" aria-label="Primary Navigation">
        <a href="#top" className="brand">
          {brand}
        </a>
        <div className="nav-links">
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
          <button
            id="themeToggle"
            className="theme-toggle"
            aria-label="Toggle dark mode"
            onClick={toggleTheme}
          >
            {theme === "dark" ? "☀️" : "🌙"}
          </button>
        </div>
      </nav>

      <header className="hero section reveal" id="top">
        <div className="hero-content">
          <p className="eyebrow">{heroContent.eyebrow}</p>
          <h1>{heroContent.headline}</h1>
          <p className="hero-copy">{heroContent.copy}</p>
          <div className="hero-actions">
            <a className="btn btn-primary" href={heroContent.actions.projects}>
              View Projects
            </a>
            <a className="btn btn-secondary" href={heroContent.actions.contact}>
              Contact Me
            </a>
            <a
              className="btn btn-secondary"
              href={heroContent.actions.resume}
              download
            >
              Download Resume
            </a>
          </div>
          <ul className="contact-list">
            {heroContent.contacts.map((contact) => (
              <li key={contact.label}>
                {contact.href ? (
                  <a href={contact.href} target="_blank" rel="noreferrer">
                    {contact.label}
                  </a>
                ) : (
                  contact.label
                )}
              </li>
            ))}
          </ul>
        </div>
      </header>

      {children}

      <footer className="footer reveal">
        <p>© 2026 Arnab Dey. All rights reserved.</p>
        <div className="footer-links">
          {footerLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noreferrer"
            >
              {link.label}
            </a>
          ))}
        </div>
      </footer>
    </div>
  );
}
