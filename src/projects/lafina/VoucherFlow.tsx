import React from 'react';
import { ArrowIcon } from '../../components/ProjectMeta';

const STEPS = [
  'Demande',
  'Émission',
  'Achat d’intrants',
  'Récolte',
  'Remboursement',
  'Destruction du coupon',
];

/** Cycle de vie prévu d'un coupon ABBIA : deux lignes de trois sur grand écran, colonne sur mobile. */
const VoucherFlow: React.FC = () => (
  <ol aria-label="Cycle de vie prévu d’un coupon ABBIA" className="grid gap-2 md:grid-cols-3">
    {STEPS.map((step, index) => (
      <li key={step} className="flex flex-col items-center gap-2 md:flex-row">
        <div className="flex h-full w-full flex-1 flex-col gap-1 rounded-xl border border-[var(--project-border)] bg-[var(--bg-surface)] p-4">
          <span aria-hidden="true" className="text-xs tabular-nums text-[var(--project-label)]">
            {String(index + 1).padStart(2, '0')}
          </span>
          <span className="text-sm font-bold text-[var(--project-heading)]">{step}</span>
        </div>
        {/* La dernière flèche reste invisible sur grand écran pour garder des cases de même largeur */}
        <ArrowIcon
          diagonal={false}
          className={`h-4 w-4 shrink-0 rotate-90 text-[var(--project-label)] md:rotate-0 ${
            index === STEPS.length - 1 ? 'hidden md:invisible md:block' : ''
          }`}
        />
      </li>
    ))}
  </ol>
);

export default VoucherFlow;
