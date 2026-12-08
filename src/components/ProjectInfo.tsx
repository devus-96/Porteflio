import React from 'react';

interface ProjectInfoProps {
  projects: { id: string; title: string; description: string; link: string }[];
  activeIndex: number;
}

// Même durée et même courbe que le défilement des images
const MOTION =
  'duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] motion-reduce:transition-none';

const ProjectInfo: React.FC<ProjectInfoProps> = ({ projects, activeIndex }) => (
  <div className="flex min-w-0 flex-col justify-between gap-6 lg:pr-10 xl:pl-[10px]">
    <div>
      {/* Numéro : bande verticale qui glisse de 01 à 02, puis 03 */}
      <div
        aria-hidden="true"
        className="h-[5rem] overflow-hidden text-[5rem] font-extrabold leading-none tabular-nums text-[var(--text-primary)] opacity-20 lg:h-[9rem] lg:text-[9rem] xl:h-[10rem] xl:text-[10rem]"
      >
        <div
          className={`transition-transform ${MOTION}`}
          style={{ transform: `translateY(${-activeIndex}em)` }}
        >
          {projects.map((project) => (
            <span key={project.id} className="block h-[1em]">
              {project.id}
            </span>
          ))}
        </div>
      </div>

      <nav aria-label="Navigation des projets" className="mt-4 lg:mt-8">
        <ul className="flex gap-5 lg:flex-col lg:gap-0">
          {projects.map((project, index) => {
            const isActive = index === activeIndex;

            return (
              <li key={project.id}>
                <a
                  href={`#project-${project.id}`}
                  aria-current={isActive ? 'true' : undefined}
                  className={`relative flex items-center text-sm leading-[21px] transition-all ${MOTION} ${
                    isActive
                      ? 'font-bold text-[var(--text-primary)]'
                      : 'text-[var(--text-muted)] opacity-60 hover:opacity-100'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`mr-2 h-px bg-current transition-all xl:absolute xl:-left-6 xl:mr-0 ${MOTION} ${
                      isActive ? 'w-4' : 'w-2'
                    }`}
                  />
                  {project.title}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>

    {/* Les textes sont superposés dans la même cellule : la hauteur ne saute pas */}
    <div className="grid max-w-xs overflow-hidden">
      {projects.map((project, index) => {
        const isActive = index === activeIndex;
        const offset = index < activeIndex ? '-translate-y-10' : 'translate-y-10';

        return (
          <div
            key={project.id}
            className={`col-start-1 row-start-1 self-end transition-all ${MOTION} ${
              isActive ? 'visible translate-y-0 opacity-100' : `invisible opacity-0 ${offset}`
            }`}
          >
            <h3 className="text-4xl font-semibold leading-none tracking-tighter text-[#c8c8c8] lg:text-5xl xl:text-[3.5rem]">
              <a href={project.link}>{project.title}</a>
            </h3>
            <p className="mt-4 text-sm leading-snug tracking-tight text-[var(--text-muted)] lg:text-base">
              {project.description}
            </p>
          </div>
        );
      })}
    </div>
  </div>
);

export default ProjectInfo;