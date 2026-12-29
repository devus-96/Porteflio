import React from 'react';
import type { Project, ProjectLinks as Links, ProjectStatus } from '../projects';

/* Petits éléments partagés par ProjectCard et les pages de détail. */

/** Anneau de focus commun, visible uniquement au clavier. */
export const FOCUS_RING =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)]';

/* ------------------------------------------------------------------ */
/* Badge de statut : une couleur par statut, contraste AA sur fond sombre */
/* ------------------------------------------------------------------ */

const STATUS_STYLES: Record<ProjectStatus, string> = {
  'En production': 'border-emerald-400/30 bg-emerald-950/80 text-emerald-300',
  'Projet client': 'border-sky-400/30 bg-sky-950/80 text-sky-300',
  'Projet académique': 'border-violet-400/30 bg-violet-950/80 text-violet-300',
  Prototype: 'border-amber-400/30 bg-amber-950/80 text-amber-300',
  'En cours de développement': 'border-orange-400/30 bg-orange-950/80 text-orange-300',
};

export const StatusBadge: React.FC<{ status: ProjectStatus; label?: string; className?: string }> = ({
  status,
  label = status,
  className = '',
}) => (
  <span
    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider backdrop-blur ${STATUS_STYLES[status]} ${className}`}
  >
    <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-current" />
    {label}
  </span>
);

/* ------------------------------------------------------------------ */
/* Badges de stack                                                     */
/* ------------------------------------------------------------------ */

export const StackBadges: React.FC<{ stack: string[]; label?: string }> = ({
  stack,
  label = 'Technologies',
}) => (
  <ul aria-label={label} className="flex flex-wrap gap-1.5">
    {stack.map((tech) => (
      <li
        key={tech}
        className="rounded-md border border-[var(--border-color)] px-2 py-0.5 text-xs text-[#c8c8c8]"
      >
        {tech}
      </li>
    ))}
  </ul>
);

/* ------------------------------------------------------------------ */
/* Liens externes : seuls les liens réellement renseignés sont affichés */
/* ------------------------------------------------------------------ */

const LINK_LABELS: Record<keyof Links, string> = {
  site: 'Site en ligne',
  github: 'Code GitHub',
  figma: 'Maquette Figma',
  demo: 'Démo vidéo',
};

const LINK_ORDER: (keyof Links)[] = ['site', 'demo', 'github', 'figma'];

export const ArrowIcon: React.FC<{ className?: string; diagonal?: boolean }> = ({
  className = 'h-3.5 w-3.5',
  diagonal = true,
}) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    {diagonal ? (
      <path d="M7 17 17 7M8 7h9v9" />
    ) : (
      <path d="M5 12h14M13 6l6 6-6 6" />
    )}
  </svg>
);

export const ProjectLinks: React.FC<{
  links: Links;
  size?: 'sm' | 'md';
  /** Liens au-dessus du lien « étiré » de la carte */
  className?: string;
}> = ({ links, size = 'sm', className = '' }) => {
  const available = LINK_ORDER.filter((key) => Boolean(links[key]));
  if (available.length === 0) return null;

  const sizeClass = size === 'md' ? 'px-4 py-2 text-sm' : 'px-3 py-1 text-xs';

  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {available.map((key, index) => (
        <li key={key}>
          <a
            href={links[key]}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-1.5 rounded-full border font-bold transition-colors ${sizeClass} ${FOCUS_RING} ${
              size === 'md' && index === 0
                ? 'border-[var(--btn-light)] bg-[var(--btn-light)] text-[#111] hover:bg-[var(--btn-light-hover)]'
                : 'border-[var(--border-color)] text-[#c8c8c8] hover:border-white hover:text-white'
            }`}
          >
            {LINK_LABELS[key]}
            <ArrowIcon />
            <span className="sr-only">(nouvel onglet)</span>
          </a>
        </li>
      ))}
    </ul>
  );
};

/* ------------------------------------------------------------------ */
/* Mention « code privé »                                              */
/* ------------------------------------------------------------------ */

export const PrivateCodeNote: React.FC<{ children?: React.ReactNode }> = ({
  children = 'Code privé (projet client)',
}) => (
  <p className="inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-3.5 w-3.5"
    >
      <rect x="4" y="11" width="16" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </svg>
    {children}
  </p>
);

/* ------------------------------------------------------------------ */
/* Couverture : image, ou visuel de repli quand `cover` est absent      */
/* ------------------------------------------------------------------ */

export const ProjectCover: React.FC<{
  project: Pick<Project, 'title' | 'cover'>;
  className?: string;
  /** Classes ajoutées seulement à l'image (zoom, cadrage…) */
  imageClassName?: string;
  eager?: boolean;
}> = ({ project, className = '', imageClassName = '', eager = false }) =>
  project.cover ? (
    <img
      src={project.cover}
      alt={`Aperçu du projet ${project.title}`}
      loading={eager ? 'eager' : 'lazy'}
      className={`h-full w-full object-cover ${className} ${imageClassName}`}
    />
  ) : (
    // Visuel neutre : grille + titre en contour, cohérent avec le reste du site
    <div
      role="img"
      aria-label={`Projet ${project.title} (pas d'aperçu)`}
      className={`bg-grid flex h-full w-full items-center justify-center bg-[var(--bg-surface)] p-6 ${className}`}
    >
      <span className="text-outline line-clamp-2 text-center text-3xl font-extrabold uppercase opacity-60">
        {project.title.replace(/\[.*?\]\s*/g, '') || project.title}
      </span>
    </div>
  );
