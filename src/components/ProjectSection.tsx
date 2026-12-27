import React, { useEffect, useRef, useState } from 'react';
import ProjectInfo from './ProjectInfo';
import ProjectItem from './ProjectItem';
import type { Project } from '../projects';

// Réglages de la sensibilité
const LOCK_MS = 900; // délai minimal entre deux projets
const QUIET_MS = 200; // pause qui marque la fin d'un geste
const SCREENS_PER_PROJECT = 1.5; // distance de défilement tactile par projet

interface ProjectSectionProps {
  projects: Project[];
  /** Grand titre qui apparaît avant le défilement des projets */
  title: string;
  /** Identifiant de la section (ancre de navigation) */
  id?: string;
}

/**
 * Défilement « collant » : la vue reste fixe pendant que les projets défilent
 * (texte à gauche, image à droite). Un geste de molette = un projet.
 */
const ProjectSection: React.FC<ProjectSectionProps> = ({ projects, title, id }) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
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

  // Position de défilement -> projet actif
  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const track = trackRef.current;
      const sticky = stickyRef.current;
      if (!track || !sticky) return;

      const distance = track.offsetHeight - sticky.offsetHeight;
      if (distance <= 0) return;

      const progress = Math.min(Math.max(-track.getBoundingClientRect().top / distance, 0), 1);
      setActiveIndex(
        Math.min(Math.floor(progress * projects.length), projects.length - 1),
      );
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    // capture : fonctionne aussi si le défilement se fait dans un conteneur parent
    window.addEventListener('scroll', onScroll, { passive: true, capture: true });
    window.addEventListener('resize', onScroll);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll, { capture: true });
      window.removeEventListener('resize', onScroll);
    };
  }, [projects]);

  // Un geste (molette ou pavé tactile) = un seul projet
  useEffect(() => {
    let lockedAt = 0;
    let lastEvent = 0;
    let locked = false;

    const onWheel = (event: WheelEvent) => {
      const track = trackRef.current;
      const sticky = stickyRef.current;
      if (!track || !sticky || event.ctrlKey || event.deltaY === 0) return;

      const now = performance.now();
      const gap = now - lastEvent;
      lastEvent = now;

      // Verrou : le temps de l'animation, puis jusqu'à la fin de l'élan du geste
      if (locked) {
        if (now - lockedAt < LOCK_MS || gap < QUIET_MS) {
          event.preventDefault();
          return;
        }
        locked = false;
      }

      const { top, height } = track.getBoundingClientRect();
      const distance = height - sticky.offsetHeight;
      const delta = event.deltaMode === 1 ? event.deltaY * 16 : event.deltaY;
      const last = projects.length - 1;
      const scrolled = -top;

      let next: number;
      if (scrolled < -1) {
        if (delta < -scrolled) return; // la section n'est pas encore atteinte
        next = 0;
      } else if (scrolled > distance + 1) {
        if (delta > distance - scrolled) return; // la section est déjà dépassée
        next = last;
      } else {
        const current = Math.min(
          Math.max(Math.floor((scrolled / distance) * projects.length), 0),
          last,
        );
        next = current + Math.sign(delta);
        // Aux extrémités, la page reprend son défilement normal
        if (next < 0 || next > last) return;
      }

      event.preventDefault();
      locked = true;
      lockedAt = now;
      document
        .getElementById(`project-${projects[next].slug}`)
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    return () => window.removeEventListener('wheel', onWheel);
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

      {/* La hauteur du bloc crée la distance de défilement pendant laquelle la vue reste fixe */}
      <div
        ref={trackRef}
        className="relative"
        style={{ height: `${(projects.length * SCREENS_PER_PROJECT + 1) * 100}svh` }}
      >
        {/* Ancres invisibles : cibles des liens de navigation */}
        {projects.map((project, index) => (
          <span
            key={project.slug}
            id={`project-${project.slug}`}
            aria-hidden="true"
            className="pointer-events-none absolute left-0 h-px w-px"
            style={{ top: `${(index + 0.5) * SCREENS_PER_PROJECT * 100}svh` }}
          />
        ))}

        <div ref={stickyRef} className="sticky top-0 flex h-svh items-center overflow-hidden">
          {/* Grand écran : la hauteur de la ligne vient du ratio commun des maquettes (1956/995),
              la colonne de texte s'étire dessus et tient donc exactement dans son cadre.
              La largeur est plafonnée pour que l'ensemble tienne en hauteur dans l'écran. */}
          <div className="mx-auto flex w-full max-w-[1400px] flex-col gap-6 px-5 sm:px-8 lg:grid lg:max-w-[min(1400px,calc((100svh-8rem)*3))] lg:grid-cols-[minmax(0,35fr)_minmax(0,65fr)] lg:gap-0 xl:px-0">
            <ProjectInfo projects={projects} activeIndex={activeIndex} />

            <div className="order-first h-[35svh] overflow-hidden lg:order-none lg:aspect-[1956/995] lg:h-auto">
              <div
                className="flex h-full flex-col gap-6 transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] motion-reduce:transition-none"
                style={{ transform: `translateY(calc(${-activeIndex} * (100% + 1.5rem)))` }}
              >
                {projects.map((project, index) => (
                  <ProjectItem
                    key={project.slug}
                    project={project}
                    isActive={index === activeIndex}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectSection;