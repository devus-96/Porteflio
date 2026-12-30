import React, { useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ProjectCard from '../components/ProjectCard';
import { FOCUS_RING } from '../components/ProjectMeta';
import { InteractiveGrid } from '../components/interactive-grid';
import {
  ALL_STACKS,
  PROJECTS,
  TYPE_LABELS,
  TYPE_ORDER,
  isProjectType,
  type ProjectType,
} from '../projects';

/** Texte d'accompagnement affiché à gauche des filtres, selon le filtre actif. */
const FILTER_DESCRIPTIONS: Record<ProjectType | 'tous', string> = {
  tous: "Projets d'entreprise, projets académiques et prototypes, du plus concret au plus exploratoire.",
  entreprise: 'Le contexte, le problème, mes choix techniques et le résultat obtenu.',
  academique: "L'objectif, une démo et le code source pour lancer le projet chez vous.",
  prototype: 'Le problème visé, les choix de conception et ce qui reste à faire.',
};

const TYPE_FILTERS: { value: ProjectType | 'tous'; label: string }[] = [
  { value: 'tous', label: 'Tous' },
  ...TYPE_ORDER.map((type) => ({ value: type, label: TYPE_LABELS[type] })),
];

/** Nombre de projets par type, pour les compteurs des filtres. */
const COUNTS: Record<ProjectType | 'tous', number> = {
  tous: PROJECTS.length,
  entreprise: PROJECTS.filter((p) => p.type === 'entreprise').length,
  academique: PROJECTS.filter((p) => p.type === 'academique').length,
  prototype: PROJECTS.filter((p) => p.type === 'prototype').length,
};

const ProjectsPage: React.FC = () => {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'Projets · Emmanuel Ndjom, développeur full stack';
    return () => {
      document.title = previousTitle;
    };
  }, []);

  // Les filtres vivent dans l'URL (?type=entreprise&tech=React,Node.js) : un lien filtré se partage
  const [searchParams, setSearchParams] = useSearchParams();
  const typeParam = searchParams.get('type');
  const activeType: ProjectType | 'tous' = isProjectType(typeParam) ? typeParam : 'tous';
  const activeTechs = useMemo(
    () => (searchParams.get('tech') ?? '').split(',').filter((tech) => ALL_STACKS.includes(tech)),
    [searchParams],
  );

  const updateParams = (type: ProjectType | 'tous', techs: string[], replace: boolean) => {
    const next = new URLSearchParams();
    if (type !== 'tous') next.set('type', type);
    if (techs.length > 0) next.set('tech', techs.join(','));
    setSearchParams(next, { replace, preventScrollReset: true });
  };

  const setType = (type: ProjectType | 'tous') => updateParams(type, activeTechs, false);

  const toggleTech = (tech: string) =>
    updateParams(
      activeType,
      activeTechs.includes(tech) ? activeTechs.filter((t) => t !== tech) : [...activeTechs, tech],
      true,
    );

  const resetFilters = () => updateParams('tous', [], false);

  // PROJECTS est déjà trié (entreprise → académique → prototype)
  const visibleProjects = PROJECTS.filter(
    (project) =>
      (activeType === 'tous' || project.type === activeType) &&
      // Multi-sélection : le projet doit utiliser au moins une des technologies choisies
      (activeTechs.length === 0 || activeTechs.some((tech) => project.stack.includes(tech))),
  );

  return (
    <div className="flex min-h-screen flex-col">
      <InteractiveGrid className="bg-[#111111]">
        <Navbar />

        {/* En-tête de page */}
        <header className="mx-auto w-full max-w-7xl px-6 pb-16 pt-12 lg:pt-20">
          <p className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[var(--text-muted)]">
            <span aria-hidden="true">✦</span> Projets
          </p>
          <div className="mt-5 flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
            <h1 className="text-4xl font-extrabold leading-[1.05] tracking-tighter text-[#c8c8c8] sm:text-5xl lg:text-6xl">
              Ce que j'ai construit,
              <span className="text-outline block">et comment.</span>
            </h1>
            <p className="max-w-md text-sm leading-relaxed text-[var(--text-muted)] lg:pt-3">
              Les projets d'entreprise racontent toute l'histoire. Les projets académiques montrent
              les bases. Les prototypes montrent la démarche de conception.
            </p>
          </div>
        </header>
      </InteractiveGrid>

      <main className="mx-auto w-full max-w-7xl flex-1 px-6 pb-24">
        {/* Filtres principaux (type) + texte d'accompagnement */}
        <div className="flex flex-col-reverse gap-6 lg:flex-row lg:items-center lg:justify-end">
          
          <div
            role="group"
            aria-label="Filtrer par type de projet"
            className="-mx-6 overflow-x-auto px-6 lg:mx-0 lg:px-0"
          >
            <div className="flex w-max gap-1 rounded-full border border-[var(--border-color)] p-1">
              {TYPE_FILTERS.map(({ value, label }) => {
                const isActive = value === activeType;
                return (
                  <button
                    key={value}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setType(value)}
                    className={`whitespace-nowrap rounded-full px-4 py-2 text-sm transition-colors ${FOCUS_RING} ${
                      isActive
                        ? 'bg-[var(--btn-light)] font-bold text-[#111]'
                        : 'text-[#c8c8c8] hover:text-white'
                    }`}
                  >
                    {label}{' '}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {visibleProjects.length > 0 ? (
          <ul className="mt-6 grid grid-cols-1 gap-x-6 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
            {visibleProjects.map((project) => (
              <li key={project.slug} className="flex">
                <ProjectCard project={project} headingLevel="h2" />
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-6 flex flex-col items-center rounded-2xl border border-dashed border-[var(--border-color)] px-6 py-20 text-center">
            <p className="text-lg font-bold text-[#c8c8c8]">Aucun projet ne correspond à ces filtres.</p>
            <p className="mt-2 text-sm text-[var(--text-muted)]">
              Essayez un autre type de projet ou retirez une technologie.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className={`mt-6 rounded-full border border-[var(--border-color)] px-5 py-2 text-sm font-bold text-[#c8c8c8] hover:border-white hover:text-white ${FOCUS_RING}`}
            >
              Afficher tous les projets
            </button>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default ProjectsPage;
