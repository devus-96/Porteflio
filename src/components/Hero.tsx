import React from 'react';
import ProjectShowcase from './ProjectShowcase';


const Hero: React.FC = () => {
  return (
    <div className="w-full">
      <div className="w-full max-w-7xl mx-auto px-6 pt-8 pb-12 flex flex-col justify-center min-h-[calc(100vh-96px)] min-h-[calc(100dvh-96px)]">

        {/* Texte à gauche, carré de projets à droite, centré verticalement sur le bloc de texte */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-10 xl:gap-16 w-full">

          {/* Colonne de gauche : Texte et Boutons */}
          <div className="w-full lg:flex-1 min-w-0">
            <h1 className="text-3xl md:text-4xl xl:text-5xl font-bold tracking-tight leading-[1.1] mb-8 text-border">
              I design and develop mobile<br />
              and web applications for<br />
              <span className="">startups and companies.</span>
            </h1>

            <p className="text-[var(--text-muted)] text-sm md:text-base leading-relaxed max-w-2xl mb-12">
              I'm Marc, a full-stack developer based in Cameroon. I build web platforms for organizations: an administration tool for an aquaculture sector, a reservation system for a missionary community, and e-learning tools for vocational training. I work through Symphoni Social and I'm available for remote projects.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="#" 
                className="group flex items-center justify-between px-6 py-3 rounded-full bg-[var(--accent-red)] hover:bg-[var(--accent-red-hover)] transition-colors w-full sm:w-auto min-w-[220px]"
              >
                <div className="w-8 h-8 rounded-full bg-[var(--text-primary)] flex items-center justify-center flex-shrink-0 mr-4">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--accent-red)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </div>
                <span className="text-[var(--text-primary)] text-sm font-bold">See Case Studies</span>
              </a>

              <a 
                href="#" 
                className="group flex items-center justify-between px-6 py-3 rounded-full bg-[var(--btn-light)] hover:bg-[var(--btn-light-hover)] transition-colors w-full sm:w-auto min-w-[220px]"
              >
                <div className="w-8 h-8 rounded-full bg-[var(--accent-red)] flex items-center justify-center flex-shrink-0 mr-4">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--text-primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </div>
                <span className="text-[var(--accent-red)] text-sm font-bold">Download my CV</span>
              </a>
            </div>
          </div>

          {/* Colonne de droite : largeur fixe, alignée sur le bord droit du conteneur */}
          <div className="w-full max-w-sm lg:w-[300px] xl:w-[380px] lg:max-w-none shrink-0">
            <ProjectShowcase />
          </div>
        </div>
      </div>
     
    </div>
  );
};

export default Hero;