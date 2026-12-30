import React, { useEffect, useRef, useState } from 'react';
import ProjectInfo from './ProjectInfo';
import ProjectItem from './ProjectItem';
import type { Project } from '../projects';

interface ProjectSectionProps {
  projects: Project[];
  /** Grand titre qui apparaît avant les projets */
  title: string;
  /** Identifiant de la section (ancre de navigation) */
  id?: string;
}

/**
 * Les images défilent avec la page, sans intercepter la molette. Sur grand écran,
 * le texte reste visible à gauche et suit l'image la plus proche du centre de l'écran.
 */
const ProjectSection: React.FC<ProjectSectionProps> = ({ projects, title, id }) => {
  const listRef = useRef<HTMLUListElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [introVisible, setIntroVisible] = useState(false);

  // Apparition du titre d'introduction
  useEffect(() => {
    const node = introRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIntroVisible(entry.isIntersecting),
      { threshold: 0.4 },
    );
    observer.observe(node);

    return () => observer.disconnect();
  }, []);

  // Projet actif : celui qui traverse la ligne médiane de l'écran
  useEffect(() => {
    const items = Array.from(listRef.current?.children ?? []);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveIndex(items.indexOf(entry.target));
        });
      },
      { rootMargin: '-50% 0px -50% 0px' },
    );
    items.forEach((item) => observer.observe(item));

    return () => observer.disconnect();
  }, [projects]);

  return (
    <section id={id} aria-label={title} className="w-full">
      <div ref={introRef} className="flex h-[60svh] items-center justify-center px-5">
        <h2
          className={`text-center text-[#c8c8c8] text-5xl font-extrabold tracking-tighter transition-all duration-1000 motion-reduce:transition-none sm:text-7xl lg:text-8xl ${
            introVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'
          }`}
        >
          {title}
        </h2>
      </div>

      {/* Largeur plafonnée pour que l'image tienne en hauteur dans l'écran */}
      <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:grid lg:max-w-[min(1400px,calc((100svh-8rem)*3))] lg:grid-cols-[minmax(0,35fr)_minmax(0,65fr)] xl:px-0">
        {/* Grand écran : texte fixe, dans un cadre de la même hauteur que les images (35/33 ≈ colonne / image) */}
        <div className="hidden lg:block">
          <div className="sticky top-0 flex h-svh items-center">
            <div className="grid aspect-[35/33] w-full">
              <ProjectInfo projects={projects} activeIndex={activeIndex} />
            </div>
          </div>
        </div>

        {/* La marge de 12,5svh centre la première et la dernière image (75svh) face au texte */}
        <ul ref={listRef} className="flex flex-col gap-20 lg:gap-0 lg:py-[12.5svh]">
          {projects.map((project) => (
            <li
              key={project.slug}
              id={`project-${project.slug}`}
              className="flex scroll-mt-[12.5svh] items-center lg:h-[75svh]"
            >
              <ProjectItem project={project} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default ProjectSection;
