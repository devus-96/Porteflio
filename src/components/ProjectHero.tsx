import React from 'react';
import Navbar from './Navbar';
import { InteractiveGrid } from './interactive-grid';
import type { Project } from '../data/projects';

interface ProjectHeroProps {
  project: Project;
}

/** Maquette d'ordinateur portable : la capture du projet remplit l'écran. */
const Laptop: React.FC<{ imageUrl: string; imageAlt: string }> = ({ imageUrl, imageAlt }) => (
         <img src={imageUrl} alt={imageAlt} className="h-full w-full object-cover object-top" />
);

const ProjectHero: React.FC<ProjectHeroProps> = ({ project }) => (
  <InteractiveGrid className="page-section flex flex-col overflow-hidden bg-[#111111]">
    <Navbar />

    <section
      aria-labelledby="project-title"
      className="relative mx-auto flex w-full  flex-1 flex-col justify-end gap-10 px-6 pb-12 pt-8 lg:gap-0 lg:pb-16"
    >
      {/* Mobile / tablette : la maquette s'insère dans le flux */}
      <div className="lg:hidden">
        <Laptop imageUrl={project.imageUrl} imageAlt={project.imageAlt} />
      </div>

      {/* Desktop : la maquette déborde à droite de l'écran */}
      <div
        className="pointer-events-none absolute top-[18%] left-[48%] hidden w-[max(60vw,760px)] lg:block xl:left-[52%]"
      >
        <Laptop imageUrl={project.imageUrl} imageAlt={project.imageAlt} />
      </div>

      <div className="relative z-10 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
        <h1
          id="project-title"
          className="shrink-0 text-[clamp(6rem,16vw,14rem)] font-extrabold uppercase leading-[0.85] tracking-tight text-[var(--text-primary)]"
        >
          {project.title}
        </h1>

        {/* Voile sombre derrière le texte pour qu'il reste lisible sur la maquette */}
        <p className="max-w-2xl text-base leading-relaxed text-[var(--text-muted)] lg:-mr-6 lg:rounded-l-2xl  lg:py-4 lg:pl-10 lg:pr-6 lg:text-right lg:text-lg ">
          {project.description}
        </p>
      </div>
    </section>
  </InteractiveGrid>
);

export default ProjectHero;
