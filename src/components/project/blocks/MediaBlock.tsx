import React, { useState } from 'react';
import type { BlockOf } from '../../../projects';
import BrowserFrame from '../BrowserFrame';
import { CroppedShot } from '../FeatureBlock';
import Lightbox from '../Lightbox';

/** Une ou plusieurs captures dans un cadre de navigateur ; le clic ouvre la visionneuse. */
const MediaBlock: React.FC<{ block: BlockOf<'media'> }> = ({ block: { shots } }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <>
      <div className={`grid grid-cols-[minmax(0,1fr)] gap-6 ${shots.length > 1 ? 'md:grid-cols-2' : ''}`}>
        {shots.map((shot, index) => (
          <figure key={shot.src}>
            <BrowserFrame url={shot.path} viewportClassName="overflow-hidden">
              <CroppedShot shot={shot} onOpen={() => setOpenIndex(index)} enlargeLabel="agrandir" />
            </BrowserFrame>
            <figcaption className="mt-3 text-sm leading-relaxed text-[var(--project-body)]">
              {shot.title && <span className="font-bold text-[var(--project-heading)]">{shot.title}. </span>}
              {shot.caption}
            </figcaption>
          </figure>
        ))}
      </div>
      <Lightbox items={shots} index={openIndex} onClose={() => setOpenIndex(null)} onNavigate={setOpenIndex} />
    </>
  );
};

export default MediaBlock;
