import React from 'react';

export interface Metric {
  value: string;
  label: string;
}

const COLUMNS: Record<number, string> = {
  1: 'lg:grid-cols-1',
  2: 'lg:grid-cols-2',
  3: 'lg:grid-cols-3',
};

/** Bande de chiffres clés : grand chiffre en monospace, libellé en dessous. */
const MetricsBar: React.FC<{ metrics: Metric[]; label?: string }> = ({ metrics, label }) => {
  if (metrics.length === 0) return null;
  return (
    <dl
      aria-label={label}
      className={`grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--border-color)] ${
        COLUMNS[metrics.length] ?? 'lg:grid-cols-4'
      }`}
    >
      {metrics.map(({ value, label: metricLabel }) => (
        // flex-col-reverse : le chiffre (dd) s'affiche au-dessus de son libellé (dt)
        <div key={metricLabel} className="flex flex-col-reverse justify-end gap-2 bg-[var(--bg-primary)] p-5 sm:p-6">
          <dt className="text-xs uppercase leading-relaxed tracking-[0.15em] text-[var(--text-muted)]">
            {metricLabel}
          </dt>
          <dd className="break-words text-4xl font-extrabold tabular-nums tracking-tighter text-[#c8c8c8] sm:text-5xl">
            {value}
          </dd>
        </div>
      ))}
    </dl>
  );
};

export default MetricsBar;
