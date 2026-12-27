import React from 'react';
import type { BlockOf } from '../../../projects';
import { BODY } from '../styles';

const COLUMNS: Record<number, string> = {
  1: 'lg:grid-cols-1',
  2: 'lg:grid-cols-2',
  3: 'lg:grid-cols-3',
};

/** Chiffres clés : grand chiffre, légende en dessous, et une phrase facultative sous la grille. */
const StatGrid: React.FC<{ block: BlockOf<'stats'> }> = ({ block: { items, note } }) => (
  <div>
    <dl
      className={`grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-[var(--project-border)] bg-[var(--project-border)] ${
        COLUMNS[items.length] ?? 'lg:grid-cols-4'
      }`}
    >
      {items.map(({ value, label }) => (
        // flex-col-reverse : le chiffre (dd) s'affiche au-dessus de son libellé (dt)
        <div key={label} className="flex flex-col-reverse justify-end gap-2 bg-[var(--bg-primary)] p-5 sm:p-6">
          <dt className="text-sm leading-relaxed text-[var(--project-label)]">{label}</dt>
          <dd className="text-4xl font-extrabold tabular-nums tracking-tighter text-[var(--project-heading)] sm:text-5xl">
            {value}
          </dd>
        </div>
      ))}
    </dl>
    {note && <p className={`mt-5 ${BODY}`}>{note}</p>}
  </div>
);

export default StatGrid;
