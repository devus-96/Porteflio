import React from 'react';
import type { Section } from '../../projects';
import BlockRenderer from './BlockRenderer';
import { HEADING } from './styles';

/** Section de la page : titre, puis ses blocs dans l'ordre. L'id est la cible du sommaire. */
const ProjectSection: React.FC<{ section: Section }> = ({ section }) => (
  <section
    id={section.id}
    aria-labelledby={`${section.id}-titre`}
    className="scroll-mt-14 border-t border-[var(--project-border)] py-12 md:py-16 lg:scroll-mt-0"
  >
    <h2 id={`${section.id}-titre`} className={`text-2xl font-extrabold tracking-tight sm:text-3xl ${HEADING}`}>
      {section.heading ?? section.title}
    </h2>
    <div className="mt-8 space-y-10">
      {section.blocks.map((block, index) => (
        <BlockRenderer key={index} block={block} />
      ))}
    </div>
  </section>
);

export default ProjectSection;
