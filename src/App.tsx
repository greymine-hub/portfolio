import { AppShell } from "./components/AppShell";
import { ResumeSections } from "./components/ResumeSections";
import { ThemeProvider } from "./context/ThemeContext";
import {
  aboutContent,
  certifications,
  educationItems,
  experiences,
  footerLinks,
  heroContent,
  languages,
  navItems,
  projects,
  skillGroups,
} from "./data/resumeData";

function App() {
  return (
    <ThemeProvider>
      <AppShell
        brand="Arnab Dey"
        navItems={navItems}
        heroContent={heroContent}
        footerLinks={footerLinks}
      >
        <ResumeSections
          aboutContent={aboutContent}
          skillGroups={skillGroups}
          experiences={experiences}
          educationItems={educationItems}
          certifications={certifications}
          languages={languages}
          projects={projects}
        />
      </AppShell>
    </ThemeProvider>
  );
}

export default App;
