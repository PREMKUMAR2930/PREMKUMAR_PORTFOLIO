import { Sparkles } from 'lucide-react';
import { Reveal } from './Reveal';

interface SectionHeaderProps {
  id: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
}

export function SectionHeader({ id, eyebrow, title, subtitle }: SectionHeaderProps) {
  return (
    <Reveal className="section-header">
      <div className="section-eyebrow">
        <Sparkles size={14} aria-hidden="true" />
        <span>{eyebrow}</span>
      </div>
      <h2 id={id} className="section-title">
        {title}
      </h2>
      {subtitle ? <p className="section-subtitle">{subtitle}</p> : null}
    </Reveal>
  );
}

