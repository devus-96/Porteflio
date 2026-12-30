import React from 'react';
import { Link } from 'react-router';
import { projectPath, type Project } from '../projects';
import { ProjectCover } from './ProjectMeta';

/** Image d'un projet ; sur mobile et tablette, son titre et son résumé suivent juste dessous. */
const ProjectItem: React.FC<{ project: Project }> = ({ project }) => (
  <div className="w-full">
    <Link
      to={projectPath(project)}
      aria-label={`Voir le projet ${project.title}`}
      className="block aspect-[1956/995] w-full overflow-hidden"
    >
      {project.frame ? (
        // Maquette recadrée au ras de l'ordinateur : elle remplit exactement le cadre
        <img
          src={project.frame}
          alt={`Aperçu du projet ${project.title}`}
          loading="lazy"
          className="h-full w-full object-contain object-bottom"
        />
      ) : (
        <ProjectCover project={project} className="rounded-2xl" />
      )}
    </Link>

    <div className="mt-6 lg:hidden">
      <h3 className="text-3xl font-semibold tracking-tighter text-[#c8c8c8]">
        <Link to={projectPath(project)}>{project.title}</Link>
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">{project.tagline}</p>
    </div>
  </div>
);

export default ProjectItem;
