import type { CSSProperties } from 'react';
import { ArrowRight, Download, GraduationCap, Mail, MapPin } from 'lucide-react';
import { portfolioData } from '../data';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';

interface HeroSectionProps {
  onNavigate: (sectionId: string) => void;
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  const { personal, hero } = portfolioData;

  return (
    <section id="home" className="hero-section" aria-labelledby="hero-heading">
      <div className="container hero-grid">
        <div className="hero-content">
          <div className="availability-badge">
            <span className="pulse-dot" aria-hidden="true" />
            <span>{personal.availabilityBadge}</span>
          </div>

          <p className="hero-greeting">{personal.greeting}</p>

          <h1 id="hero-heading" className="hero-heading">
            <span className="gradient-text">{personal.roleTitle}</span>
          </h1>

          <p className="hero-intro">{hero.intro}</p>

          <div className="hero-meta-line">
            <span className="hero-meta-item">
              <MapPin size={15} aria-hidden="true" />
              <span>{personal.location}</span>
            </span>
            <span className="hero-meta-item">
              <GraduationCap size={16} aria-hidden="true" />
              <span>{personal.currentEducation}</span>
            </span>
          </div>

          <div className="hero-actions">
            <a
              href="#projects"
              className="btn btn-primary"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('projects');
              }}
            >
              <span>{hero.primaryCta}</span>
              <ArrowRight size={17} aria-hidden="true" />
            </a>

            <a
              href="#contact"
              className="btn btn-secondary"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('contact');
              }}
            >
              <Mail size={17} aria-hidden="true" />
              <span>{hero.secondaryCta}</span>
            </a>

            <a
              href={personal.resumePath}
              download={personal.resumeFileName}
              className="btn btn-ghost"
            >
              <Download size={17} aria-hidden="true" />
              <span>{hero.resumeCta}</span>
            </a>
          </div>

          <div className="hero-socials">
            <span className="hero-socials-label">Connect:</span>
            <a
              href={personal.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="icon-link"
              aria-label="Premkumar S on GitHub (opens in a new tab)"
              title="GitHub Profile"
            >
              <GitHubIcon />
            </a>
            <a
              href={personal.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="icon-link"
              aria-label="Premkumar S on LinkedIn (opens in a new tab)"
              title="LinkedIn Profile"
            >
              <LinkedInIcon />
            </a>
          </div>
        </div>

        <div className="hero-visual" aria-hidden="true">
          <div className="orbit-stage">
            <div className="orbit-glow" />
            <div className="orbit-ring orbit-ring-outer" />
            <div className="orbit-ring orbit-ring-inner" />

            <div className="orbit-center-logo">
              <span className="orbit-center-letter">{personal.shortLogo}</span>
            </div>

            <div className="orbit-spinner">
              {hero.orbitChips.map((chip) => (
                <div
                  key={chip.label}
                  className="orbit-chip-anchor"
                  style={{ '--angle': `${chip.angleDeg}deg` } as CSSProperties}
                >
                  <span className="orbit-chip">
                    <span className="orbit-chip-dot" />
                    <span>{chip.label}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="floating-code-card">
            <div className="code-card-header">
              <div className="code-dots">
                <span />
                <span />
                <span />
              </div>
              <span className="code-filename">{hero.codeSnippet.filename}</span>
            </div>
            <pre className="code-body">
              <code>
                {hero.codeSnippet.lines.map((line, index) => {
                  const isAnnotation = line.trim().startsWith('@');
                  const hasString = line.includes('"');
                  return (
                    <span
                      key={index}
                      className={
                        isAnnotation
                          ? 'code-line-accent'
                          : hasString
                            ? 'code-line-string'
                            : undefined
                      }
                    >
                      {line}
                      {index < hero.codeSnippet.lines.length - 1 ? '\n' : ''}
                    </span>
                  );
                })}
              </code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}

