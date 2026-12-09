import { CheckCircle2 } from 'lucide-react';
import { portfolioData } from '../data';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

export function AboutSection() {
  const { about } = portfolioData;

  return (
    <section id="about" className="section" aria-labelledby="about-heading">
      <div className="container">
        <SectionHeader id="about-heading" eyebrow={about.eyebrow} title={about.heading} />

        <div className="about-grid">
          <Reveal className="glass-card about-card">
            <div className="about-paragraphs">
              {about.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <ul className="about-highlights">
              {about.highlights.map((highlight) => (
                <li key={highlight} className="about-highlight-item">
                  <CheckCircle2
                    size={17}
                    className="about-highlight-icon"
                    aria-hidden="true"
                  />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <div className="stats-column">
            {about.stats.map((stat, index) => (
              <Reveal key={stat.label} delayMs={index * 90} className="glass-card stat-card">
                <span className="stat-value gradient-text">{stat.value}</span>
                <div className="stat-meta">
                  <div className="stat-label">{stat.label}</div>
                  <div className="stat-detail">{stat.detail}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

