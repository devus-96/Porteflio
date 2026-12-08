import React from 'react';

const SKILL_TITLES = [
  "Frontend",
  "Backend & API",
  "UI Engineering",
  "DevOps & Deploy",
  "Performance",
  "Product & Docs",
  "CS Fundamentals",
  "Currently Learning"
];

const SkillsCarousel: React.FC = () => {
  return (
    <section className="w-full py-8 overflow-hidden bg-[var(--bg-primary)]">
      {/* Conteneur principal qui cache le débordement */}
      <div className="flex w-max animate-marquee">
        
        {/* Premier bloc de titres */}
        <div className="flex items-center gap-8 md:gap-16 pr-8 md:pr-16">
          {SKILL_TITLES.map((title, index) => (
            <React.Fragment key={`first-${index}`}>
              <h2 className="text-xl font-bold uppercase tracking-tighter hover:text-[var(--text-primary)] transition-colors duration-300 cursor-default">
                {title}
              </h2>
              <span className="text-3xl md:text-5xl text-[var(--accent-red)]">•</span>
            </React.Fragment>
          ))}
        </div>

        {/* Deuxième bloc identique pour créer l'effet de boucle infinie */}
        <div className="flex items-center gap-8 md:gap-16 pr-8 md:pr-16" aria-hidden="true">
          {SKILL_TITLES.map((title, index) => (
            <React.Fragment key={`second-${index}`}>
              <h2 className="text-xl font-bold uppercase tracking-tighter hover:text-[var(--text-primary)] transition-colors duration-300 cursor-default">
                {title}
              </h2>
              <span className="text-3xl md:text-5xl text-[var(--accent-red)]">•</span>
            </React.Fragment>
          ))}
        </div>

      </div>
    </section>
  );
};

export default SkillsCarousel;