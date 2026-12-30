import React, { useState } from 'react';
import type { BlockOf } from '../../../projects';
import { FOCUS_RING } from '../../ProjectMeta';
import Lightbox from '../Lightbox';

/**
 * Écrans de téléphone côte à côte, montrés en entier ; le clic ouvre la visionneuse.
 * Sur mobile, la rangée défile horizontalement jusqu'aux bords de la page.
 */
const ScreensBlock: React.FC<{ block: BlockOf<'screens'> }> = ({ block: { shots } }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <>
      <ul className="-mx-6 flex snap-x snap-mandatory scroll-px-6 gap-5 overflow-x-auto px-6 py-1 [scrollbar-width:none] md:mx-0 md:grid md:max-w-3xl md:grid-cols-3 md:gap-8 md:overflow-visible md:px-0">
        {shots.map((shot, index) => (
          <li key={shot.src} className="w-[62vw] max-w-60 shrink-0 snap-start md:w-auto md:max-w-none">
            <figure>
              <button
                type="button"
                onClick={() => setOpenIndex(index)}
                className={`block w-full cursor-zoom-in overflow-hidden rounded-[1.75rem] border-[6px] border-black bg-black outline-1 outline-[var(--project-border)] ${FOCUS_RING}`}
              >
                <img
                  src={shot.src}
                  alt={shot.alt}
                  width={shot.width}
                  height={shot.height}
                  loading="lazy"
                  decoding="async"
                  className="block h-auto w-full rounded-[1.35rem]"
                />
                <span className="sr-only"> (agrandir)</span>
              </button>
              <figcaption className="mt-3 text-sm leading-relaxed text-[var(--project-body)]">
                {shot.title && <span className="font-bold text-[var(--project-heading)]">{shot.title}. </span>}
                {shot.caption}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
      <Lightbox items={shots} index={openIndex} onClose={() => setOpenIndex(null)} onNavigate={setOpenIndex} />
    </>
  );
};

export default ScreensBlock;
