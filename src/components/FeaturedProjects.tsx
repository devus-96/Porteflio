import React from 'react';
import { Link } from 'react-router';
import { FEATURED_PROJECTS } from '../data/projects';
import ProjectSection from './ProjectSection';
import { ArrowIcon, FOCUS_RING } from './ProjectMeta';

/**
 * Section « Projets phares » de la page d'accueil : projets d'entreprise `featured` (4 max),
 * présentés avec le défilement collant de ProjectSection, puis un lien vers tous les projets.
 */
const FeaturedProjects: React.FC = () => {
  if (FEATURED_PROJECTS.length === 0) return null;

  return (
    <>
      <ProjectSection id="projets" title="Projets phares" projects={FEATURED_PROJECTS} />

      <div className="flex justify-center px-6 py-16">
        <Link
          to="/projets"
          className={`group inline-flex items-center gap-4 rounded-full border border-[var(--border-color)] py-2 pl-6 pr-2 text-sm font-bold text-[#c8c8c8] transition-colors hover:border-white hover:text-white ${FOCUS_RING}`}
        >
          Voir tous les projets
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--btn-light)] text-[#111] transition-transform group-hover:translate-x-0.5">
            <ArrowIcon diagonal={false} className="h-4 w-4" />
          </span>
        </Link>
      </div>
    </>
  );
};

export default FeaturedProjects;
