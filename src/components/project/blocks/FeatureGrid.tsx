import React from 'react';
import type { BlockOf } from '../../../projects';
import { HEADING } from '../styles';

/** Grille compacte de fonctionnalités. */
const FeatureGrid: React.FC<{ block: BlockOf<'features'> }> = ({ block: { title, items } }) => (
  <div>
    {title && <h3 className={`mb-5 text-xl font-bold ${HEADING}`}>{title}</h3>}
    <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
      {items.map((item) => (
        <li key={item.title} className="rounded-xl border border-[var(--project-border)] bg-[var(--bg-surface)] p-5">
          <p className={`text-sm font-bold ${HEADING}`}>{item.title}</p>
          {item.text && <p className="mt-2 text-sm leading-relaxed text-[var(--project-body)]">{item.text}</p>}
        </li>
      ))}
    </ul>
  </div>
);

export default FeatureGrid;
