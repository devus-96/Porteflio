import React from 'react';

interface ProjectItemProps {
  title: string;
  imageUrl: string;
  imageAlt: string;
  link: string;
  isActive: boolean;
}

const ProjectItem: React.FC<ProjectItemProps> = ({
  title,
  imageUrl,
  imageAlt,
  link,
  isActive,
}) => (
  <a
    href={link}
    aria-label={`Voir le projet ${title}`}
    tabIndex={isActive ? 0 : -1}
    className="block h-full w-full shrink-0 overflow-hidden rounded-2xl"
  >
    <img
      src={imageUrl}
      alt={imageAlt}
      className={`h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] motion-reduce:transition-none ${
        isActive ? 'scale-100' : 'scale-110'
      }`}
    />
  </a>
);

export default ProjectItem;