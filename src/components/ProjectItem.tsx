import React from 'react';
import { Link } from 'react-router';
import { projectPath, type Project } from '../projects';
import { ProjectCover } from './ProjectMeta';

interface ProjectItemProps {
  project: Project;
  isActive: boolean;
}

const ProjectItem: React.FC<ProjectItemProps> = ({ project, isActive }) => (
  <Link
    to={projectPath(project)}
    aria-label={`Voir le projet ${project.title}`}
    tabIndex={isActive ? 0 : -1}
    className="block h-full w-full shrink-0 overflow-hidden"
  >
    {project.frame ? (
      // Maquette recadrée au ras de l'ordinateur : elle remplit exactement le cadre,
      // posée sur son bord bas pour que le socle s'aligne sur le bas du texte.
      <img
        src={project.frame}
        alt={`Aperçu du projet ${project.title}`}
        loading="eager"
        className={`h-full w-full origin-bottom object-contain object-bottom transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] motion-reduce:transition-none ${
          isActive ? 'scale-100' : 'scale-90'
        }`}
      />
    ) : (
      <ProjectCover project={project} eager className="rounded-2xl" />
    )}
  </Link>
);

export default ProjectItem;
