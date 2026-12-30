import React from 'react';
import type { Project } from '../../projects';
import { ArrowIcon, FOCUS_RING, StackBadges, StatusBadge } from '../ProjectMeta';
import BackLink from './BackLink';
import ProjectLinkCard from './ProjectLinkCard';
import { BODY, HEADING, LABEL } from './styles';

/** Retour, titre, accroche, introduction, rôle et période, puis carte-lien. */
const ProjectHeader: React.FC<{ project: Project }> = ({ project }) => {
  // Un badge qui ne dit pas le statut (ex. « Hackathon, Douala 2024 ») : on l'ajoute aux informations.
  // Inutile pour un projet académique, dont le badge parle déjà du cadre d'études.
  const showStatus = project.badge && project.type !== 'academique' && !project.badge.startsWith(project.status);

  // Sans fiche technique plus bas dans la page, la stack est montrée ici
  const hasStackBlock = project.sections?.some(({ blocks }) => blocks.some(({ type }) => type === 'stack'));

  const facts = [
    { label: 'Rôle', value: project.role },
    { label: 'Statut', value: showStatus ? project.status : undefined },
    { label: 'Période', value: project.period ?? project.year },
    { label: 'Stack', value: hasStackBlock ? undefined : <StackBadges stack={project.stack} label="Stack" /> },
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

      {project.team && (
        <figure className="mt-8 max-w-md">
          <img
            src={project.team.src}
            alt={project.team.alt}
            width={project.team.width}
            height={project.team.height}
            className="block h-auto w-full rounded-2xl border border-[var(--project-border)]"
          />
          <figcaption className="mt-3 text-sm leading-relaxed text-[var(--project-body)]">
            <span className="font-bold text-[var(--project-heading)]">Équipe. </span>
            {project.team.caption}
          </figcaption>
        </figure>
      )}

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
