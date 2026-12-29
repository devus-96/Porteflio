import React from 'react';
import type { Project } from '../../projects';
import { ArrowIcon, FOCUS_RING, StatusBadge } from '../ProjectMeta';
import BackLink from './BackLink';
import ProjectLinkCard from './ProjectLinkCard';
import { BODY, HEADING, LABEL } from './styles';

/** Retour, titre, accroche, introduction, rôle et période, puis carte-lien. */
const ProjectHeader: React.FC<{ project: Project }> = ({ project }) => {
  const facts = [
    { label: 'Rôle', value: project.role },
    { label: 'Période', value: project.period ?? project.year },
  ].filter((fact) => fact.value);

  // Un projet non livré affiche toujours son statut : le visiteur doit le savoir d'emblée
  const badge = project.badge ?? (project.status === 'En cours de développement' ? project.status : undefined);

  return (
    <header>
      <BackLink />
      {badge && (
        <p className="mt-10 -mb-4">
          <StatusBadge status={project.status} label={badge} />
        </p>
      )}
      <h1 className={`mt-10 text-5xl font-extrabold leading-[0.95] tracking-tighter sm:text-6xl lg:text-7xl ${HEADING}`}>
        {project.title}
      </h1>
      <p className={`mt-6 max-w-3xl text-lg leading-relaxed ${HEADING}`}>{project.tagline}</p>
      {project.intro && <p className={`mt-4 max-w-3xl ${BODY}`}>{project.intro}</p>}

      <dl className="mt-8 grid gap-x-12 gap-y-5 border-y border-[var(--project-border)] py-5 sm:flex">
        {facts.map(({ label, value }) => (
          <div key={label}>
            <dt className={LABEL}>{label}</dt>
            <dd className={`mt-2 text-sm ${HEADING}`}>{value}</dd>
          </div>
        ))}
      </dl>

      {project.linkCard && (
        <div className="mt-8 max-w-2xl">
          <ProjectLinkCard link={project.linkCard} />
        </div>
      )}

      {project.buttons && (
        <ul className="mt-8 flex flex-wrap gap-3">
          {project.buttons.map(({ label, href }) => (
            <li key={href}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--project-border)] px-5 py-2 text-sm font-bold text-[var(--project-heading)] transition-colors hover:border-[var(--project-heading)] ${FOCUS_RING}`}
              >
                {label}
                <ArrowIcon />
                <span className="sr-only">(nouvel onglet)</span>
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
};

export default ProjectHeader;
