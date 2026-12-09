import { Mail } from 'lucide-react';
import { portfolioData } from '../data';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  const { personal, footer } = portfolioData;

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <span className="footer-name">{personal.name}</span>
          <p className="footer-tagline">{footer.tagline}</p>
        </div>

        <div className="footer-right">
          <p className="footer-copy">
            &copy; {CURRENT_YEAR} {personal.name}. All rights reserved.
          </p>

          <div className="footer-socials">
            <a
              href={personal.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="icon-link"
              aria-label="Premkumar S on GitHub (opens in a new tab)"
              title="GitHub"
            >
              <GitHubIcon width={18} height={18} />
            </a>
            <a
              href={personal.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="icon-link"
              aria-label="Premkumar S on LinkedIn (opens in a new tab)"
              title="LinkedIn"
            >
              <LinkedInIcon width={18} height={18} />
            </a>
            <a
              href={`mailto:${personal.email}`}
              className="icon-link"
              aria-label={`Email ${personal.name}`}
              title="Send Email"
            >
              <Mail size={18} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
