import React, { useEffect, useRef, useState } from 'react';
import ProjectInfo from './ProjectInfo';
import ProjectItem from './ProjectItem';

const PROJECTS_DATA = [
  {
    id: '01',
    title: 'Cana',
    tags: ['Web', 'Mobile', 'UX/UI'],
    description:
      "Plateforme de gestion de réservations et d'organisation pour une communauté missionnaire. Développement d'un système complet incluant la gestion des membres, des événements et des ressources.",
    imageUrl:
      'https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?q=80&w=1200&auto=format&fit=crop',
    imageAlt: 'Interface du projet Cana',
    link: '#cana',
  },
  {
    id: '02',
    title: 'Profip',
    tags: ['SaaS', 'Dashboard', 'Data'],
    description:
      "Outil d'analyse de données et de reporting pour les professionnels de la finance. Conception d'un tableau de bord intuitif permettant de visualiser et d'exporter des métriques complexes.",
    imageUrl:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop',
    imageAlt: 'Interface du projet Profip',
    link: '#profip',
  },
  {
    id: '03',
    title: 'Lafina',
    tags: ['Web', 'Fintech', 'Agriculture'],
    description:
      'Site web vitrine et plateforme de financement participatif pour des projets agricoles durables. Mise en place d’un design engageant pour connecter les investisseurs aux porteurs de projets.',
    imageUrl:
      'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?q=80&w=1200&auto=format&fit=crop',
    imageAlt: 'Interface du projet Lafina',
    link: '#lafina',
  },
];

// Réglages de la sensibilité
const LOCK_MS = 900; // délai minimal entre deux projets
const QUIET_MS = 200; // pause qui marque la fin d'un geste
const SCREENS_PER_PROJECT = 1.5; // distance de défilement tactile par projet

const ProjectSection: React.FC = () => {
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
        Math.min(Math.floor(progress * PROJECTS_DATA.length), PROJECTS_DATA.length - 1),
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
  }, []);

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
      const last = PROJECTS_DATA.length - 1;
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
          Math.max(Math.floor((scrolled / distance) * PROJECTS_DATA.length), 0),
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
        .getElementById(`project-${PROJECTS_DATA[next].id}`)
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    return () => window.removeEventListener('wheel', onWheel);
  }, []);

  return (
    <section aria-label="Projets" className="w-full">
      <div ref={introRef} className="flex h-[60svh] items-center justify-center px-5">
        <h2
          className={`text-center text-[#c8c8c8] text-5xl font-extrabold tracking-tighter transition-all duration-1000 motion-reduce:transition-none sm:text-7xl lg:text-8xl ${
            introVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'
          }`}
        >
          Latest projects
        </h2>
      </div>

      {/* La hauteur du bloc crée la distance de défilement pendant laquelle la vue reste fixe */}
      <div
        ref={trackRef}
        className="relative"
        style={{ height: `${(PROJECTS_DATA.length * SCREENS_PER_PROJECT + 1) * 100}svh` }}
      >
        {/* Ancres invisibles : cibles des liens de navigation */}
        {PROJECTS_DATA.map((project, index) => (
          <span
            key={project.id}
            id={`project-${project.id}`}
            aria-hidden="true"
            className="pointer-events-none absolute left-0 h-px w-px"
            style={{ top: `${(index + 0.5) * SCREENS_PER_PROJECT * 100}svh` }}
          />
        ))}

        <div ref={stickyRef} className="sticky top-0 flex h-svh items-center overflow-hidden">
          <div className="mx-auto flex w-full max-w-[1400px] flex-col gap-6 px-5 sm:px-8 lg:grid lg:h-[clamp(480px,calc(100svh-10rem),680px)] lg:grid-cols-[minmax(0,35fr)_minmax(0,65fr)] lg:gap-0 xl:px-0">
            <ProjectInfo projects={PROJECTS_DATA} activeIndex={activeIndex} />

            <div className="order-first h-[35svh] overflow-hidden rounded-2xl lg:order-none lg:h-full">
              <div
                className="flex h-full flex-col gap-6 transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] motion-reduce:transition-none"
                style={{ transform: `translateY(calc(${-activeIndex} * (100% + 1.5rem)))` }}
              >
                {PROJECTS_DATA.map((project, index) => (
                  <ProjectItem
                    key={project.id}
                    title={project.title}
                    imageUrl={project.imageUrl}
                    imageAlt={project.imageAlt}
                    link={project.link}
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