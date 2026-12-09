import type { LucideIcon } from 'lucide-react';
import {
  Atom,
  Braces,
  Code2,
  Database,
  FileCode2,
  FileType,
  GitBranch,
  Network,
  Palette,
  Server,
} from 'lucide-react';
import type { SkillIconKey } from '../data';
import { portfolioData } from '../data';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

const SKILL_ICON_MAP: Record<SkillIconKey, LucideIcon> = {
  java: Code2,
  spring: Server,
  database: Database,
  react: Atom,
  typescript: FileCode2,
  html: FileType,
  css: Palette,
  javascript: Braces,
  api: Network,
  git: GitBranch,
};

export function SkillsSection() {
  const { skills } = portfolioData;

  return (
    <section id="skills" className="section" aria-labelledby="skills-heading">
      <div className="container">
        <SectionHeader
          id="skills-heading"
          eyebrow={skills.eyebrow}
          title={skills.heading}
          subtitle={skills.subtitle}
        />

        <div className="skills-grid">
          {skills.items.map((skill, index) => {
            const Icon = SKILL_ICON_MAP[skill.icon];
            return (
              <Reveal
                key={skill.name}
                delayMs={index * 45}
                className="glass-card skill-card"
              >
                <div className="skill-icon-wrap" aria-hidden="true">
                  <Icon size={22} />
                </div>
                <div>
                  <h3 className="skill-name">{skill.name}</h3>
                  <p className="skill-category">{skill.category}</p>
                </div>
                <span className="skill-level">{skill.level}</span>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

