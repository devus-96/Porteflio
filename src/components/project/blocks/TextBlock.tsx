import React from 'react';
import type { BlockOf } from '../../../projects';
import { BODY, HEADING } from '../styles';

/** Texte court, avec sous-titre facultatif. */
const TextBlock: React.FC<{ block: BlockOf<'text'> }> = ({ block: { title, body } }) => (
  <div className="max-w-3xl">
    {title && <h3 className={`mb-3 text-xl font-bold ${HEADING}`}>{title}</h3>}
    <p className={BODY}>{body}</p>
  </div>
);

export default TextBlock;
