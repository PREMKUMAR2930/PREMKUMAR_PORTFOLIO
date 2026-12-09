import { MapPin } from 'lucide-react';
import { portfolioData } from '../data';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

export function EducationSection() {
  const { education } = portfolioData;

  return (
    <section id="education" className="section" aria-labelledby="education-heading">
      <div className="container">
        <SectionHeader
          id="education-heading"
          eyebrow={education.eyebrow}
          title={education.heading}
          subtitle={education.subtitle}
        />

        <ol className="timeline">
          {education.items.map((item, index) => (
            <li
              key={item.id}
              className={`timeline-item ${item.isCurrent ? 'is-current' : ''}`}
            >
              <span className="timeline-marker" aria-hidden="true" />
              <Reveal delayMs={index * 90}>
                <article className="glass-card education-card">
                  <div className="education-header">
                    <div>
                      <h3 className="education-degree">{item.degree}</h3>
                      <p className="education-institution">{item.institution}</p>
                    </div>

                    <div className="education-badges">
                      <span className="period-pill">{item.period}</span>
                      <span className="score-pill">
                        {item.scoreLabel}: {item.scoreValue}
                      </span>
                    </div>
                  </div>

                  <p className="education-meta">
                    <MapPin size={14} aria-hidden="true" />
                    <span>{item.location}</span>
                  </p>

                  <p className="education-highlights">{item.highlights}</p>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

