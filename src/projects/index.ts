import { aquacam } from './aquacam/data';
import { cana } from './cana/data';
import { kawaari } from './kawaari/data';
import { symphoniSocial } from './symphoni-social/data';
import { todoapps } from './todoapps/data';
import { trace } from './trace/data';
import type { Project, ProjectType } from './types';

export * from './types';

/* ------------------------------------------------------------------ */
/* Ajouter un projet = un dossier ./<slug>/ avec son fichier `data`,   */
/* et une ligne ici. Modèle de page en blocs : ./cana/data.tsx         */
/* ------------------------------------------------------------------ */

/*
 * Hors ligne (non importés, donc absents du build) :
 * - lafina : en attente de l'accord du client et de l'équipe ;
 * - prototype-figma : modèle vide, à remplir.
 */
const PROJECTS_DATA: Project[] = [cana, symphoniSocial, aquacam, todoapps, trace, kawaari]
  .sort((a, b) => a.order - b.order || a.title.localeCompare(b.title, 'fr'));

/* ------------------------------------------------------------------ */
/* Libellés et ordre d'affichage                                       */
/* ------------------------------------------------------------------ */

export const TYPE_LABELS: Record<ProjectType, string> = {
  entreprise: "Projets d'entreprise",
  academique: 'Projets académiques',
  prototype: 'Prototypes',
};

/** Libellé court, utilisé sur les cartes (« ENTREPRISE · 2025 »). */
export const TYPE_SHORT_LABELS: Record<ProjectType, string> = {
  entreprise: 'Entreprise',
  academique: 'Académique',
  prototype: 'Prototype',
};

/** Ordre du filtre « Tous » : entreprise, puis académique, puis prototype. */
export const TYPE_ORDER: ProjectType[] = ['entreprise', 'academique', 'prototype'];

export const isProjectType = (value: string | null): value is ProjectType =>
  value !== null && (TYPE_ORDER as string[]).includes(value);

/* ------------------------------------------------------------------ */
/* Sélecteurs                                                          */
/* ------------------------------------------------------------------ */

/** Tous les projets, dans l'ordre du filtre « Tous » (champ `order` à l'intérieur de chaque type). */
export const PROJECTS: Project[] = TYPE_ORDER.flatMap((type) =>
  PROJECTS_DATA.filter((project) => project.type === type),
);

/** Projets de la page d'accueil : entreprise + featured, 4 au maximum. */
export const FEATURED_PROJECTS: Project[] = PROJECTS.filter(
  (project) => project.featured && project.type === 'entreprise',
).slice(0, 4);

/** Toutes les technologies, sans doublon, triées par nombre de projets puis par nom. */
export const ALL_STACKS: string[] = (() => {
  const counts = new Map<string, number>();
  PROJECTS.forEach((project) =>
    project.stack.forEach((tech) => counts.set(tech, (counts.get(tech) ?? 0) + 1)),
  );
  return [...counts.keys()].sort(
    (a, b) => (counts.get(b) ?? 0) - (counts.get(a) ?? 0) || a.localeCompare(b, 'fr'),
  );
})();

export const getProjectBySlug = (slug: string | undefined): Project | undefined =>
  PROJECTS.find((project) => project.slug === slug);

/** Projet suivant dans la liste ; après le dernier, on revient au premier. */
export const getNextProject = (project: Project): Project | undefined => {
  if (PROJECTS.length < 2) return undefined;
  const index = PROJECTS.findIndex((p) => p.slug === project.slug);
  return PROJECTS[(index + 1) % PROJECTS.length];
};

export const projectPath = (project: Pick<Project, 'slug'>) => `/projets/${project.slug}`;
