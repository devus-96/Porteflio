import React from 'react';
import type { BlockOf } from '../../../projects';
import { FOCUS_RING } from '../../ProjectMeta';

/**
 * Schéma affiché en entier, sur fond blanc. Sous `minWidth`, il défile horizontalement
 * au lieu de rétrécir, pour que son texte reste lisible sur téléphone.
 */
const DiagramBlock: React.FC<{ block: BlockOf<'diagram'> }> = ({
  block: { src, alt, title, caption, width, height, minWidth, maxWidth },
}) => (
  <figure style={{ maxWidth }}>
    <div
      role="region"
      aria-label={`Schéma : ${title}`}
      tabIndex={0}
      className={`overflow-x-auto rounded-2xl border border-[var(--project-border)] bg-white ${FOCUS_RING}`}
    >
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        decoding="async"
        style={{ minWidth }}
        className="block h-auto w-full"
      />
    </div>
    <figcaption className="mt-3 text-sm leading-relaxed text-[var(--project-body)]">
      <span className="font-bold text-[var(--project-heading)]">{title}. </span>
      {caption}
    </figcaption>
  </figure>
);

export default DiagramBlock;
