import React from 'react';
import { Link } from 'react-router';
import { projectPath, type Project } from '../data/projects';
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
    className="block h-full w-full shrink-0 overflow-hidden rounded-2xl"
  >
    {/* Les captures sont des maquettes avec beaucoup de marge : on zoome sur l'ordinateur */}
    <ProjectCover
      project={project}
      eager
      imageClassName={`origin-[50%_38%] object-[50%_38%] lg:mt-18 transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] motion-reduce:transition-none ${
        isActive ? 'scale-[1.35]' : 'scale-[1.5]'
      }`}
    />
  </Link>
);

export default ProjectItem;
