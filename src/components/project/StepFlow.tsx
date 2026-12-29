import React from 'react';
import { ArrowIcon } from '../ProjectMeta';

export interface Step {
  title: string;
  detail?: string;
}

/** Étapes reliées par des flèches : ligne sur grand écran, colonne sur mobile. */
const StepFlow: React.FC<{ label: string; steps: Step[] }> = ({ label, steps }) => (
  <ol aria-label={label} className="flex flex-col gap-2 md:flex-row md:items-stretch">
    {steps.map(({ title, detail }, index) => (
      <li key={title} className="flex flex-col items-center gap-2 md:flex-1 md:flex-row">
        <div className="flex h-full w-full flex-1 flex-col gap-1 rounded-xl border border-[var(--project-border)] bg-[var(--bg-surface)] p-4 md:p-3 xl:p-4">
          <span aria-hidden="true" className="text-xs tabular-nums text-[var(--project-label)]">
            {String(index + 1).padStart(2, '0')}
          </span>
          <span className="text-sm font-bold text-[var(--project-heading)]">{title}</span>
          {detail && <span className="text-xs leading-relaxed text-[var(--project-body)]">{detail}</span>}
        </div>
        {index < steps.length - 1 && (
          <ArrowIcon diagonal={false} className="h-4 w-4 shrink-0 rotate-90 text-[var(--project-label)] md:rotate-0" />
        )}
      </li>
    ))}
  </ol>
);

export default StepFlow;
