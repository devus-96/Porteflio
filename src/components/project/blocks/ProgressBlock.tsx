import React from 'react';
import type { BlockOf, ProgressState } from '../../../projects';
import { HEADING, LABEL } from '../styles';

const STATE_STYLES: Record<ProgressState, string> = {
  Terminé: 'border-emerald-400/30 bg-emerald-950/80 text-emerald-300',
  'En cours': 'border-orange-400/30 bg-orange-950/80 text-orange-300',
  Prévu: 'border-[var(--border-color)] text-[#c8c8c8]',
};

/** Tableau d'avancement : l'état est toujours écrit, la couleur ne fait que l'appuyer. */
const ProgressBlock: React.FC<{ block: BlockOf<'progress'> }> = ({ block: { label, items } }) => (
  <div className="rounded-2xl border border-[var(--project-border)] bg-[var(--bg-surface)] px-5 sm:px-6">
    <table className="w-full text-left">
      <caption className="sr-only">{label}</caption>
      <thead>
        <tr className="border-b border-[var(--project-border)]">
          <th scope="col" className={`py-4 pr-4 font-normal ${LABEL}`}>
            Fonctionnalité
          </th>
          <th scope="col" className={`py-4 text-right font-normal ${LABEL}`}>
            État
          </th>
        </tr>
      </thead>
      <tbody>
        {items.map(({ title, state }) => (
          <tr key={title} className="border-b border-[var(--project-border)] last:border-b-0">
            <th scope="row" className={`py-4 pr-4 text-sm font-bold ${HEADING}`}>
              {title}
            </th>
            <td className="py-4 text-right">
              <span
                className={`inline-block whitespace-nowrap rounded-full border px-2.5 py-1 text-xs font-bold ${STATE_STYLES[state]}`}
              >
                {state}
              </span>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export default ProgressBlock;
