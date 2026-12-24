import React from 'react';
import type { Challenge } from '../../data/projects';

export interface ChallengeCardLabels {
  problem: string;
  solution: string;
}

const DEFAULT_LABELS: ChallengeCardLabels = {
  problem: 'Problème',
  solution: 'Solution',
};

/** Carte « défi » : le problème rencontré, puis la solution retenue. */
const ChallengeCard: React.FC<{
  challenge: Challenge;
  index?: number;
  labels?: Partial<ChallengeCardLabels>;
}> = ({ challenge, index, labels }) => {
  const l = { ...DEFAULT_LABELS, ...labels };
  return (
    <article className="flex h-full flex-col rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-6">
      <h3 className="flex items-baseline gap-3 text-lg font-bold text-[#c8c8c8]">
        {index !== undefined && (
          <span aria-hidden="true" className="text-sm tabular-nums text-[var(--text-muted)]">
            {String(index + 1).padStart(2, '0')}
          </span>
        )}
        {challenge.title}
      </h3>
      <dl className="mt-5 space-y-4 text-sm leading-relaxed">
        <div>
          <dt className="text-xs uppercase tracking-[0.2em] text-[var(--text-muted)]">{l.problem}</dt>
          <dd className="mt-1 text-[#c8c8c8]">{challenge.problem}</dd>
        </div>
        <div className="border-t border-[var(--border-color)] pt-4">
          <dt className="text-xs uppercase tracking-[0.2em] text-[var(--accent-green)]">{l.solution}</dt>
          <dd className="mt-1 text-white">{challenge.solution}</dd>
        </div>
      </dl>
    </article>
  );
};

export default ChallengeCard;
