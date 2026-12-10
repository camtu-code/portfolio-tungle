import type { ReactNode } from 'react';

export default function SectionHeading({ eyebrow, title, description, aside }: {
  eyebrow: string;
  title: string;
  description?: string;
  aside?: ReactNode;
}) {
  return (
    <div className="section-heading">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
        {description && <p className="section-description">{description}</p>}
      </div>
      {aside && <div className="section-aside">{aside}</div>}
    </div>
  );
}
