import React from 'react';
import type { BlockOf } from '../../../projects';
import { StackBadges } from '../../ProjectMeta';
import { HEADING, LABEL } from '../styles';

/** Fiche technique : technologies par groupe. */
const StackBlock: React.FC<{ block: BlockOf<'stack'> }> = ({ block: { title, groups } }) => (
  <div className="rounded-2xl border border-[var(--project-border)] bg-[var(--bg-surface)] p-6">
    <h3 className={`text-lg font-bold ${HEADING}`}>{title}</h3>
    <dl className="mt-5 space-y-4">
      {groups.map(({ group, items }) => (
        <div key={group} className="grid gap-2 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-4">
          <dt className={`${LABEL} sm:pt-1`}>{group}</dt>
          <dd>
            <StackBadges stack={items} label={group} />
          </dd>
        </div>
      ))}
    </dl>
  </div>
);

export default StackBlock;
