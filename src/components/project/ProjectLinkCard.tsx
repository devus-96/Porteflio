import React from 'react';
import type { ProjectLinkCard as LinkCard } from '../../projects';
import { ArrowIcon, FOCUS_RING } from '../ProjectMeta';

/** Carte-lien vers le site en ligne : miniature, libellé et rubriques. */
const ProjectLinkCard: React.FC<{ link: LinkCard }> = ({ link }) => (
  <a
    href={link.href}
    target="_blank"
    rel="noopener noreferrer"
    className={`group flex items-center gap-4 rounded-2xl border border-[var(--project-border)] bg-[var(--bg-surface)] p-3 pr-5 transition-colors hover:border-[var(--project-heading)] ${FOCUS_RING}`}
  >
    <img src={link.thumbnail} alt="" className="aspect-[16/10] w-24 shrink-0 rounded-lg object-cover sm:w-32" />
    <span className="min-w-0 flex-1">
      <span className="block font-bold text-[var(--project-heading)]">
        {link.label}
        <span className="sr-only"> (nouvel onglet)</span>
      </span>
      <span className="mt-1 block text-sm leading-relaxed text-[var(--project-label)]">{link.description}</span>
    </span>
    <ArrowIcon className="h-5 w-5 shrink-0 text-[var(--project-body)] group-hover:text-[var(--project-heading)]" />
  </a>
);

export default ProjectLinkCard;
