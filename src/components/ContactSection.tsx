import type { FormEvent } from 'react';
import { useState } from 'react';
import { Mail, MapPin, Send } from 'lucide-react';
import { portfolioData } from '../data';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

export function ContactSection() {
  const { personal, contact } = portfolioData;
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedName = name.trim();
    const trimmedEmail = senderEmail.trim();
    const trimmedMessage = message.trim();

    const subject = encodeURIComponent(
      `Portfolio Enquiry from ${trimmedName || 'Visitor'}`,
    );
    const body = encodeURIComponent(
      `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\nMessage:\n${trimmedMessage}`,
    );

    const mailtoHref = `mailto:${personal.email}?subject=${subject}&body=${body}`;
    window.location.href = mailtoHref;
    setSubmittedNotice(true);
  };

  return (
    <section id="contact" className="section" aria-labelledby="contact-heading">
      <div className="container">
        <SectionHeader
          id="contact-heading"
          eyebrow={contact.eyebrow}
          title={contact.heading}
          subtitle={contact.subtitle}
        />

        <div className="contact-grid">
          <Reveal className="glass-card contact-info-card">
            <div className="contact-detail-list">
              <a href={`mailto:${personal.email}`} className="contact-detail-item">
                <span className="contact-detail-icon" aria-hidden="true">
                  <Mail size={18} />
                </span>
                <span>
                  <span className="contact-detail-label" style={{ display: 'block' }}>
                    Email
                  </span>
                  <span className="contact-detail-value">{personal.email}</span>
                </span>
              </a>

              <div className="contact-detail-item">
                <span className="contact-detail-icon" aria-hidden="true">
                  <MapPin size={18} />
                </span>
                <div>
                  <div className="contact-detail-label">Location</div>
                  <div className="contact-detail-value">{personal.location}</div>
                </div>
              </div>

              <a
                href={personal.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-detail-item"
                aria-label="Connect on LinkedIn (opens in a new tab)"
              >
                <span className="contact-detail-icon" aria-hidden="true">
                  <LinkedInIcon width={18} height={18} />
                </span>
                <span>
                  <span className="contact-detail-label" style={{ display: 'block' }}>
                    LinkedIn
                  </span>
                  <span className="contact-detail-value">
                    linkedin.com/in/premkumarsrinivasan2005
                  </span>
                </span>
              </a>

              <a
                href={personal.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-detail-item"
                aria-label="Explore GitHub repositories (opens in a new tab)"
              >
                <span className="contact-detail-icon" aria-hidden="true">
                  <GitHubIcon width={18} height={18} />
                </span>
                <span>
                  <span className="contact-detail-label" style={{ display: 'block' }}>
                    GitHub
                  </span>
                  <span className="contact-detail-value">github.com/PREMKUMAR2930</span>
                </span>
              </a>
            </div>
          </Reveal>

          <Reveal delayMs={100} className="glass-card contact-form-card">
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-field">
                <label htmlFor="contact-name" className="form-label">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Enter your full name"
                  className="form-input"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div className="form-field">
                <label htmlFor="contact-email" className="form-label">
                  Your Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="you@company.com"
                  className="form-input"
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                />
              </div>

              <div className="form-field">
                <label htmlFor="contact-message" className="form-label">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  placeholder="Tell me about the role, project scope, or opportunity..."
                  className="form-textarea"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </div>

              <button type="submit" className="btn btn-primary">
                <Send size={17} aria-hidden="true" />
                <span>Send Message</span>
              </button>

              <p className="form-note">{contact.formNote}</p>

              {submittedNotice ? (
                <div className="form-status" role="status" aria-live="polite">
                  Your email client should open shortly with your pre-filled message to{' '}
                  <strong>{personal.email}</strong>.
                </div>
              ) : null}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

