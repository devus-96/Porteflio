import React from 'react';
import type { BlockOf } from '../../../projects';
import { BODY, HEADING } from '../styles';

/** Encadré. */
const Callout: React.FC<{ block: BlockOf<'callout'> }> = ({ block: { title, body, details } }) => (
  <div className="rounded-2xl border border-[var(--project-border)] bg-[var(--bg-surface)] p-6">
    <h3 className={`text-lg font-bold ${HEADING}`}>{title}</h3>
    <p className={`mt-3 max-w-3xl ${BODY}`}>{body}</p>
    {details?.map(({ label, text }) => (
      <p key={label} className={`mt-3 max-w-3xl ${BODY}`}>
        <span className={`font-bold ${HEADING}`}>{label} :</span> {text}
      </p>
    ))}
  </div>
);

export default Callout;
