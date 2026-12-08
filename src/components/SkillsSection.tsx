import React from 'react';

// Données basées sur tes skills réels, adaptées au design de l'image
const SKILLS_DATA = [
  {
    id: "01",
    title: "Frontend Engineering",
    subtitle: "Building robust, responsive and interactive user interfaces.",
    image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=800&auto=format&fit=crop",
    tags: ["React", "TypeScript", "Tailwind CSS", "shadcn/ui", "Vite"]
  },
  {
    id: "02",
    title: "Backend & API",
    subtitle: "Architecting secure data flows and scalable server logic.",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800&auto=format&fit=crop",
    tags: ["Laravel", "Node.js", "Sanctum", "JWT", "Python"]
  },
  {
    id: "03",
    title: "UI Engineering",
    subtitle: "Deep diving into browser APIs and custom implementations.",
    image: "https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?q=80&w=800&auto=format&fit=crop",
    tags: ["Web Components", "Shadow DOM", "SVG Animations", "Client Router"]
  },
  {
    id: "04",
    title: "DevOps & Deployment",
    subtitle: "From localhost to production, smoothly and reliably.",
    image: "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?q=80&w=800&auto=format&fit=crop",
    tags: ["CI/CD", "GitHub Actions", "Nginx", "VPS", "SSL"]
  },
  {
    id: "05",
    title: "Product & Documentation",
    subtitle: "Bridging the gap between technical and non-technical stakeholders.",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=800&auto=format&fit=crop",
    tags: ["MVP Scoping", "Specs", "Client Deliverables"]
  },
  {
    id: "06",
    title: "Performance & Quality",
    subtitle: "Optimizing for speed, accessibility, and reliability.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop",
    tags: ["Lighthouse Audits", "Race Conditions", "Data Migration"]
  },
  {
    id: "07",
    title: "CS Fundamentals",
    subtitle: "Strong theoretical background for complex problem solving.",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=800&auto=format&fit=crop",
    tags: ["Algorithms", "Formal Languages", "Automata"]
  },
  {
    id: "08",
    title: "Currently Learning",
    subtitle: "Always expanding the toolkit.",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=800&auto=format&fit=crop",
    tags: ["Kotlin", "Networks (TCP)", "Concurrency", "Distributed Systems"]
  }
];

// Courbe « ease-out expo » : démarre vite et finit très doucement.
// Toutes les animations l'utilisent pour rester cohérentes entre elles.
const EASE = 'ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none';

const SkillsSection: React.FC = () => {
  return (
    <section className="page-section flex w-full flex-col justify-center py-24">

      {/* Titre de la section */}
      <div className="mx-auto mb-8 w-full max-w-[1400px] px-6">
        <h2 className="sm:text-7xl lg:text-8xl text-5xl font-extrabold text-[#c8c8c8] uppercase tracking-wider">
          HOW WE CAN HELP
        </h2>
      </div>

      {/* Liste des skills */}
      <div className="w-full border-b border-[var(--border-color)]">
        {SKILLS_DATA.map((skill) => (
          <div
            key={skill.id}
            className="group relative w-full border-t border-[var(--border-color)] transition-colors duration-500 hover:bg-[var(--bg-surface)] cursor-default"
          >
            <div className="mx-auto flex w-full max-w-[1400px] flex-col items-center px-6 py-8 md:flex-row md:py-12">

            {/* Numéro (Gauche) : démarre à 75 % puis grandit jusqu'à sa taille réelle.
                transform ne touche pas au layout, donc aucun saut. */}
            <div className="w-full md:w-32 flex-shrink-0 pl-0 md:pl-8 mb-4 md:mb-0">
              <span
                className={`
                  inline-block origin-left text-5xl md:text-7xl font-bold tracking-tighter
                  text-[var(--border-color)] md:group-hover:text-[var(--text-muted)]
                  md:scale-75 md:group-hover:scale-100
                  transition-[transform,color] duration-700 ${EASE}
                `}
              >
                {skill.id}
                <span className="text-[var(--accent-red)] group-hover:text-red-500 transition-colors duration-700">.</span>
              </span>
            </div>

            {/* Image (Centre) : la colonne s'élargit de 0 à sa largeur finale,
                pendant que l'image grossit (largeur, hauteur, échelle) et apparaît en fondu. */}
            <div
              className={`
                w-full md:w-0 md:group-hover:w-[248px] lg:group-hover:w-[312px] md:flex-shrink-0
                overflow-hidden mb-6 md:mb-0
                transition-[width] duration-700 ${EASE}
              `}
            >
              <div
                className={`
                  w-full md:ml-8 md:w-[216px] lg:w-[280px]
                  aspect-square md:aspect-auto md:h-28 md:group-hover:h-48
                  rounded-xl overflow-hidden
                  md:origin-left md:scale-75 md:group-hover:scale-100
                  md:opacity-0 md:group-hover:opacity-100
                  transition-[height,transform,opacity] duration-700 ${EASE}
                `}
              >
                <img
                  src={skill.image}
                  alt={skill.title}
                  className={`
                    w-full h-full object-cover
                    md:scale-125 md:group-hover:scale-100
                    transition-transform duration-[1400ms] ${EASE}
                  `}
                />
              </div>
            </div>

            {/* Texte (Droite) : largeur fixe pour que le titre ne se réorganise pas
                pendant que l'image s'ouvre. */}
            <div className="w-full md:w-[320px] lg:w-[45%] md:flex-shrink-0 md:pl-8">
              <h3
                className={`
                  text-3xl md:text-4xl font-bold text-[#c8c8c8] mb-2 md:mb-0
                  transition-transform duration-700 ${EASE} md:group-hover:translate-x-1
                `}
              >
                {skill.title}
              </h3>

              {/* Révélation en hauteur : grid-rows 0fr → 1fr s'anime réellement,
                  contrairement à h-0 → h-auto qui sautait d'un coup. */}
              <div
                className={`
                  grid grid-rows-[1fr] md:grid-rows-[0fr] md:group-hover:grid-rows-[1fr]
                  transition-[grid-template-rows] duration-700 ${EASE}
                `}
              >
                <div className="min-h-0 overflow-hidden">

                  {/* Sous-titre : fondu + léger glissement vers le haut, avec un petit retard */}
                  <p
                    className={`
                      text-[var(--text-muted)] text-sm md:text-base mb-4 mt-2 md:mt-4 leading-relaxed
                      md:opacity-0 md:translate-y-3
                      md:group-hover:opacity-100 md:group-hover:translate-y-0 md:group-hover:delay-150
                      transition-[opacity,transform] duration-700 ${EASE}
                    `}
                  >
                    {skill.subtitle}
                  </p>

                  {/* Tags : apparition en cascade, un après l'autre (retard par tag via --d) */}
                  <div className="flex flex-wrap gap-2">
                    {skill.tags.map((tag, index) => (
                      <span
                        key={tag}
                        style={{ '--d': `${index * 70}ms` } as React.CSSProperties}
                        className={`
                          px-3 py-1 rounded-full border border-[var(--border-color)] text-xs text-[var(--text-muted)]
                          group-hover:border-[var(--text-muted)]
                          md:opacity-0 md:translate-y-2
                          md:group-hover:opacity-100 md:group-hover:translate-y-0
                          md:group-hover:[transition-delay:calc(280ms_+_var(--d))]
                          transition-[opacity,transform,border-color] duration-700 ${EASE}
                        `}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            </div>
          </div>
        ))}
      </div>

    </section>
  );
};

export default SkillsSection;