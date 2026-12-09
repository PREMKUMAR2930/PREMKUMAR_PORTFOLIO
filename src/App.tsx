import { useCallback, useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { CertificatesSection } from './components/CertificatesSection';
import { ContactSection } from './components/ContactSection';
import { EducationSection } from './components/EducationSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PortfolioAssistant } from './components/PortfolioAssistant';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { portfolioData } from './data';

export function App() {
  const [activeSection, setActiveSection] = useState<string>('home');

  const scrollToSection = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (!target) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });
    setActiveSection(sectionId);
  }, []);

  useEffect(() => {
    const sectionIds = portfolioData.navigation.map((item) => item.id);
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const updateActiveFromScroll = () => {
      const scrollMarker = window.scrollY + 140;
      let current = sectionIds[0];

      for (const section of sections) {
        if (section.offsetTop <= scrollMarker) {
          current = section.id;
        }
      }

      // If near the bottom of the page, highlight the last section (contact)
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
        current = sectionIds[sectionIds.length - 1];
      }

      setActiveSection(current);
    };

    updateActiveFromScroll();
    window.addEventListener('scroll', updateActiveFromScroll, { passive: true });
    return () => window.removeEventListener('scroll', updateActiveFromScroll);
  }, []);

  return (
    <div className="app-shell">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <div className="bg-ambient" aria-hidden="true">
        <div className="bg-grid" />
      </div>

      <Navbar activeSection={activeSection} onNavigate={scrollToSection} />

      <main id="main-content">
        <HeroSection onNavigate={scrollToSection} />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <EducationSection />
        <CertificatesSection />
        <ContactSection />
      </main>

      <Footer />
      <PortfolioAssistant />
    </div>
  );
}

export default App;
