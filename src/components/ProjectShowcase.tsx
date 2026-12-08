import React, { useState } from 'react';

interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
  link: string;
}

// Mêmes noms que dans la section « Latest work » pour que le visiteur fasse le lien.
// Remplace les images par tes vraies captures (ex: "/images/cana.png").
const PROJECTS: Project[] = [
  {
    id: 1,
    title: "Cana",
    category: "Community platform",
    image: "https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?q=80&w=800&auto=format&fit=crop",
    link: "#case-study-cana"
  },
  {
    id: 2,
    title: "ProFip",
    category: "Admin dashboard",
    image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=800&auto=format&fit=crop",
    link: "#case-study-profip"
  },
  {
    id: 3,
    title: "Lafina",
    category: "Fintech website",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=800&auto=format&fit=crop",
    link: "#case-study-lafina"
  },
  {
    id: 4,
    title: "IFPCT",
    category: "E-learning",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=800&auto=format&fit=crop",
    link: "#case-study-ifpct"
  }
];

// Fine séparation entre les 4 cartes : elles forment un seul carré arrondi.
const GAP = '4px';

/**
 * Au repos : chaque carte occupe un quart du carré.
 * Survolée : elle prend 100 % du carré.
 * On anime top/left/width/height (pas de col-span) pour éviter tout glitch.
 */
const getTileStyle = (index: number, isHovered: boolean): React.CSSProperties => {
  if (isHovered) {
    return { top: 0, left: 0, width: '100%', height: '100%' };
  }

  const col = index % 2;
  const row = Math.floor(index / 2);
  const half = `calc((100% - ${GAP}) / 2)`;

  return {
    top: row === 0 ? 0 : `calc(${half} + ${GAP})`,
    left: col === 0 ? 0 : `calc(${half} + ${GAP})`,
    width: half,
    height: half
  };
};

const ProjectShowcase: React.FC = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <div className="w-full flex flex-col">
      {/* Carré arrondi unique : les coins extérieurs sont arrondis par ce conteneur,
          les cartes n'ont donc pas de radius propre. */}
      <div
        className="relative w-full aspect-square rounded-[28px] overflow-hidden bg-black ring-1 ring-white/10 shadow-2xl shadow-black/50"
        onMouseLeave={() => setHoveredIndex(null)}
      >
        {PROJECTS.map((project, index) => {
          const isHovered = hoveredIndex === index;
          const isOtherHovered = hoveredIndex !== null && hoveredIndex !== index;

          return (
            <a
              key={project.id}
              href={project.link}
              aria-label={`${project.title} – ${project.category}`}
              onMouseEnter={() => setHoveredIndex(index)}
              onFocus={() => setHoveredIndex(index)}
              onBlur={() => setHoveredIndex(null)}
              style={getTileStyle(index, isHovered)}
              className={`
                absolute block overflow-hidden cursor-pointer outline-none
                transition-[top,left,width,height,opacity,transform] duration-500
                ease-[cubic-bezier(0.25,1,0.5,1)] motion-reduce:transition-none
                ${isHovered ? 'z-20' : 'z-10'}
                ${isOtherHovered ? 'opacity-0 scale-95 pointer-events-none' : 'opacity-100 scale-100'}
              `}
            >
              <img
                src={project.image}
                alt=""
                loading="lazy"
                className={`
                  w-full h-full object-cover transition-all duration-500 motion-reduce:transition-none
                  ${isHovered ? 'scale-100 brightness-100' : 'scale-110 brightness-[0.65]'}
                `}
              />

              {/* Dégradé pour la lisibilité du texte */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />

              <div className="absolute inset-0 p-3 sm:p-4 flex flex-col justify-end">
                <span
                  className={`
                    font-mono uppercase tracking-wider text-white/70 transition-all duration-300
                    ${isHovered ? 'text-xs mb-1' : 'text-[10px] mb-0.5'}
                  `}
                >
                  {project.category}
                </span>

                <h3
                  className={`
                    text-white font-bold leading-tight transition-all duration-300
                    ${isHovered ? 'text-3xl' : 'text-base sm:text-lg'}
                  `}
                >
                  {project.title}
                </h3>

                {/* Bouton visible uniquement quand la carte est ouverte */}
                <div
                  className={`
                    overflow-hidden transition-all duration-500
                    ${isHovered ? 'max-h-10 mt-3 opacity-100' : 'max-h-0 opacity-0'}
                  `}
                >
                  <span className="inline-flex items-center text-xs text-white bg-white/15 px-3 py-1.5 rounded-full backdrop-blur-sm">
                    View case study
                    <svg className="w-3 h-3 ml-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </span>
                </div>
              </div>
            </a>
          );
        })}
      </div>

      {/* Légende alignée sur les bords du carré */}
      <div className="flex items-center justify-between mt-4 px-1 font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
        <span>Selected work</span>
        <span className="hidden lg:inline opacity-60">Hover to preview</span>
      </div>
    </div>
  );
};

export default ProjectShowcase;