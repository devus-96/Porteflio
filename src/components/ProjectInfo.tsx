import React from 'react';
import { Link } from 'react-router';
import { projectPath, type Project } from '../projects';
import { StackBadges, StatusBadge } from './ProjectMeta';

interface ProjectInfoProps {
  projects: Project[];
  activeIndex: number;
}

// Même durée et même courbe que le défilement des images
const MOTION =
  'duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] motion-reduce:transition-none';

const ProjectInfo: React.FC<ProjectInfoProps> = ({ projects, activeIndex }) => (
  // Desktop : la colonne a la hauteur de l'image ; ses éléments sont dimensionnés
  // en cqh (pourcentage de cette hauteur) pour rester proportionnels à l'image.
  <div className="flex min-w-0 flex-col justify-between gap-6 lg:gap-[3cqh] lg:pr-10 lg:[container-type:size] xl:pl-[10px]">
    <div>
      {/* Numéro : bande verticale qui glisse de 01 à 02, puis 03 */}
      <div
        aria-hidden="true"
        className="h-[3.5rem] overflow-hidden text-[3.5rem] font-extrabold leading-none tabular-nums text-[var(--text-primary)] opacity-20 lg:h-[24cqh] lg:text-[24cqh]"
      >
        <div
          className={`transition-transform ${MOTION}`}
          style={{ transform: `translateY(${-activeIndex}em)` }}
        >
          {projects.map((project, index) => (
            <span key={project.slug} className="block h-[1em]">
              {String(index + 1).padStart(2, '0')}
            </span>
          ))}
        </div>
      </div>

      <nav aria-label="Navigation des projets" className="mt-4 lg:mt-[4cqh]">
        <ul className="flex gap-5 lg:flex-col lg:gap-[1cqh]">
          {projects.map((project, index) => {
            const isActive = index === activeIndex;

            return (
              <li key={project.slug}>
                <a
                  href={`#project-${project.slug}`}
                  aria-current={isActive ? 'true' : undefined}
                  className={`relative flex items-center text-xs leading-[1.5] transition-all lg:text-[max(0.875rem,2.4cqh)] ${MOTION} ${
                    isActive
                      ? 'font-bold text-[var(--text-primary)]'
                      : 'text-[var(--text-muted)] opacity-60 hover:opacity-100'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`mr-2 h-px bg-current transition-all xl:absolute xl:-left-6 xl:mr-0 ${MOTION} ${
                      isActive ? 'w-4' : 'w-2'
                    }`}
                  />
                  {project.title}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>

    {/* Les textes sont superposés dans la même cellule : la hauteur ne saute pas */}
    <div className="grid max-w-xs overflow-hidden lg:max-w-[min(100%,28rem)]">
      {projects.map((project, index) => {
        const isActive = index === activeIndex;
        const offset = index < activeIndex ? '-translate-y-10' : 'translate-y-10';

        return (
          <div
            key={project.slug}
            className={`col-start-1 row-start-1 self-end transition-all ${MOTION} ${
              isActive ? 'visible translate-y-0 opacity-100' : `invisible opacity-0 ${offset}`
            }`}
          >
            <h3 className="text-3xl font-semibold leading-none tracking-tighter text-[#c8c8c8] lg:text-[max(2.5rem,10cqh)]">
              <Link to={projectPath(project)}>{project.title}</Link>
            </h3>
            <p className="mt-3 text-xs leading-snug tracking-tight text-[var(--text-muted)] lg:mt-[2.5cqh] lg:text-[max(0.9rem,2.6cqh)]">
              {project.tagline}
            </p>
           
          </div>
        );
      })}
    </div>
  </div>
);

export default ProjectInfo;