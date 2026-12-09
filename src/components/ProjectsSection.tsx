import { CheckCircle2, ExternalLink, FolderGit2, Lock } from 'lucide-react';
import { portfolioData } from '../data';
import { GitHubIcon } from './BrandIcons';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

export function ProjectsSection() {
  const { projects } = portfolioData;

  return (
    <section id="projects" className="section" aria-labelledby="projects-heading">
      <div className="container">
        <SectionHeader
          id="projects-heading"
          eyebrow={projects.eyebrow}
          title={projects.heading}
          subtitle={projects.subtitle}
        />

        <div className="projects-grid">
          {projects.items.map((project, index) => {
            const hasLiveDemo = Boolean(project.liveDemoUrl);

            return (
              <Reveal key={project.id} delayMs={index * 110}>
                <article className="glass-card project-card">
                  <div className="project-top">
                    <span className="project-badge">
                      <FolderGit2 size={14} aria-hidden="true" />
                      <span>{project.badge}</span>
                    </span>
                  </div>

                  <div>
                    <h3 className="project-title">{project.title}</h3>
                    <p className="project-subtitle">{project.subtitle}</p>
                  </div>

                  <p className="project-description">{project.description}</p>

                  <ul className="project-features">
                    {project.features.map((feature) => (
                      <li key={feature} className="project-feature-item">
                        <CheckCircle2
                          size={16}
                          className="project-feature-icon"
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="tech-badges" aria-label="Technologies used">
                    {project.stack.map((tech) => (
                      <span key={tech} className="tech-badge">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="project-actions">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary"
                      aria-label={`View ${project.title} source code on GitHub (opens in a new tab)`}
                    >
                      <GitHubIcon width={17} height={17} />
                      <span>GitHub</span>
                    </a>

                    {hasLiveDemo && project.liveDemoUrl ? (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-secondary"
                        aria-label={`Open ${project.title} live demo (opens in a new tab)`}
                      >
                        <ExternalLink size={16} aria-hidden="true" />
                        <span>Live Demo</span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        className="btn btn-disabled"
                        disabled
                        aria-disabled="true"
                        title="Live demo link will be enabled once deployed"
                      >
                        <Lock size={15} aria-hidden="true" />
                        <span>Live Demo</span>
                      </button>
                    )}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

