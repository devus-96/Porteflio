import React from 'react';
import { Link } from 'react-router';
import { TYPE_SHORT_LABELS, projectPath, type Project } from '../data/projects';
import {
  ArrowIcon,
  FOCUS_RING,
  ProjectCover,
} from './ProjectMeta';

interface ProjectCardProps {
  project: Project;
  /**
   * `featured` : grande carte de la page d'accueil (image, titre, tagline, stack, statut).
   * `default`  : carte complète de la page Projets (ajoute le rôle, les liens et la mention de code privé).
   */
  variant?: 'default' | 'featured';
  /** Niveau du titre, pour garder une hiérarchie correcte selon la page. */
  headingLevel?: 'h2' | 'h3';
}

/**
 * Carte projet unique, utilisée partout.
 * Toute la carte mène à la page de détail grâce à un lien « étiré » (pseudo-élément
 * sur le titre) : les liens externes restent cliquables car placés au-dessus (z-10),
 * et il n'y a jamais de lien imbriqué dans un autre.
 */
const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  variant = 'default',
  headingLevel: Heading = 'h3',
}) => {
  const isFeatured = variant === 'featured';
  const meta = [TYPE_SHORT_LABELS[project.type], project.year].filter(Boolean).join(' · ');

  return (
    <article className="group relative flex w-full flex-col">
      {/* 1. Image de couverture + 5. statut */}
      <div
        className={`relative overflow-hidden rounded-2xl bg-[var(--bg-surface)] transition-colors group-hover:border-[#555] ${
          isFeatured ? 'aspect-[4/3]' : 'aspect-[16/10]'
        }`}
      >
        {/* Les captures sont des maquettes avec de la marge : léger zoom centré sur l'écran */}
        <ProjectCover
          project={project}
          imageClassName="origin-[50%_38%] object-[50%_38%] scale-[1.3] transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-[1.38] motion-reduce:transition-none"
        />
      </div>

      <div className="flex flex-1 flex-col pt-5">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)]">{meta}</p>

            {/* 2. Titre (porte le lien vers la page de détail) */}
            <Heading
              className={`mt-2 font-bold tracking-tight text-[#c8c8c8] transition-colors group-hover:text-white ${
                isFeatured ? 'text-xl sm:text-2xl' : 'text-lg'
              }`}
            >
              <Link
                to={projectPath(project)}
                className={`rounded-sm after:absolute after:inset-0 after:rounded-2xl after:content-[''] ${FOCUS_RING}`}
              >
                {project.title}
              </Link>
            </Heading>
          </div>

          {/* Pastille flèche, comme sur la maquette : décorative, la carte entière est le lien */}
          <span
            aria-hidden="true"
            className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border-color)] text-[var(--text-muted)] transition-colors group-hover:border-white group-hover:bg-white group-hover:text-[#111]"
          >
            <ArrowIcon />
          </span>
        </div>

        {/* 2. Tagline */}
        <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">{project.tagline}</p>
      </div>
    </article>
  );
};

export default ProjectCard;
