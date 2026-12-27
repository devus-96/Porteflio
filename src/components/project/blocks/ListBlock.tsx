import React from 'react';
import type { BlockOf } from '../../../projects';
import { BODY } from '../styles';

/** Liste à puces, avec phrase d'introduction facultative. */
const ListBlock: React.FC<{ block: BlockOf<'list'> }> = ({ block: { intro, items } }) => (
  <div className="max-w-3xl">
    {intro && <p className={`mb-4 ${BODY}`}>{intro}</p>}
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className={`flex gap-3 ${BODY}`}>
          <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--project-label)]" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  </div>
);

export default ListBlock;
