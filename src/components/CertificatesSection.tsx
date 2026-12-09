import { Award } from 'lucide-react';
import { portfolioData } from '../data';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

export function CertificatesSection() {
  const { certificates } = portfolioData;

  return (
    <section id="certificates" className="section" aria-labelledby="certificates-heading">
      <div className="container">
        <SectionHeader
          id="certificates-heading"
          eyebrow={certificates.eyebrow}
          title={certificates.heading}
          subtitle={certificates.subtitle}
        />

        <div className="certificates-grid">
          {certificates.items.map((cert, index) => (
            <Reveal key={cert.id} delayMs={index * 90}>
              <article className="glass-card certificate-card">
                <div className="certificate-icon" aria-hidden="true">
                  <Award size={22} />
                </div>
                <span className="certificate-category">{cert.category}</span>
                <h3 className="certificate-title">{cert.title}</h3>
                <p className="certificate-issuer">{cert.issuer}</p>
                <p className="certificate-summary">{cert.summary}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

