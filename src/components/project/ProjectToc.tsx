import React, { useEffect, useRef, useState } from 'react';
import type { Section } from '../../projects';
import { FOCUS_RING } from '../ProjectMeta';

/**
 * Sommaire généré à partir des sections : colonne fixe sur grand écran,
 * barre horizontale collée en haut sur mobile. La section active suit le défilement.
 */
const ProjectToc: React.FC<{ sections: Section[] }> = ({ sections }) => {
  const [activeId, setActiveId] = useState<string>();
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    // Bande de détection dans le haut de l'écran : une seule section la traverse à la fois
    const observer = new IntersectionObserver(
      (entries) => {
        const entered = entries.filter((entry) => entry.isIntersecting).at(-1);
        if (entered) {
          setActiveId(entered.target.id);
          return;
        }
        // Retour à l'en-tête : la première section est repassée sous la bande, plus rien n'est actif
        const first = sections[0] && document.getElementById(sections[0].id);
        if (first && first.getBoundingClientRect().top > window.innerHeight * 0.26) setActiveId(undefined);
      },
      { rootMargin: '-25% 0px -74% 0px' },
    );
    sections.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, [sections]);

  // Barre mobile : garde le lien actif visible, sans toucher au défilement de la page
  useEffect(() => {
    const list = listRef.current;
    const link = list?.querySelector<HTMLElement>('[aria-current]');
    if (list && link) list.scrollTo({ left: link.offsetLeft - 24, behavior: 'smooth' });
  }, [activeId]);

  return (
    <nav
      aria-label="Sommaire"
      className="sticky top-0 z-20 -mx-6 border-b border-[var(--project-border)] bg-[var(--bg-primary)] lg:top-12 lg:mx-0 lg:h-fit lg:border-b-0"
    >
      <ul
        ref={listRef}
        className="relative flex overflow-x-auto px-3 [scrollbar-width:none] lg:flex-col lg:overflow-visible lg:border-l lg:border-[var(--project-border)] lg:px-0"
      >
        {sections.map(({ id, title }) => {
          const active = id === activeId;
          return (
            <li key={id} className="shrink-0">
              <a
                href={`#${id}`}
                aria-current={active ? 'location' : undefined}
                className={`block whitespace-nowrap border-b-2 px-3 py-3 text-sm transition-colors lg:-ml-px lg:border-b-0 lg:border-l-2 lg:py-2 lg:pl-4 ${FOCUS_RING} ${
                  active
                    ? 'border-[var(--project-heading)] font-bold text-[var(--project-heading)]'
                    : 'border-transparent text-[var(--project-label)] hover:text-[var(--project-heading)]'
                }`}
              >
                {title}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default ProjectToc;
