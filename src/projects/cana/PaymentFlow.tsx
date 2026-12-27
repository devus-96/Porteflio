import React from 'react';
import { ArrowIcon } from '../../components/ProjectMeta';

const STEPS = ['Choix du tarif', 'Paiement Mobile Money', 'Confirmation', 'Billet PDF par e-mail'];

/** Parcours d'une réservation : ligne sur grand écran, colonne sur mobile. */
const PaymentFlow: React.FC = () => (
  <ol aria-label="Parcours d’une réservation" className="flex flex-col gap-2 md:flex-row md:items-stretch">
    {STEPS.map((step, index) => (
      <li key={step} className="flex flex-col items-center gap-2 md:flex-1 md:flex-row">
        <div className="flex h-full w-full flex-1 flex-col gap-1 rounded-xl border border-[var(--project-border)] bg-[var(--bg-surface)] p-4">
          <span aria-hidden="true" className="text-xs tabular-nums text-[var(--project-label)]">
            {String(index + 1).padStart(2, '0')}
          </span>
          <span className="text-sm font-bold text-[var(--project-heading)]">{step}</span>
        </div>
        {index < STEPS.length - 1 && (
          <ArrowIcon diagonal={false} className="h-4 w-4 shrink-0 rotate-90 text-[var(--project-label)] md:rotate-0" />
        )}
      </li>
    ))}
  </ol>
);

export default PaymentFlow;
