import React from 'react';
import LocalGreeting from './LocalGreeting';
import { CV_URL } from '../site';

const Hero: React.FC = () => {
  return (
    <div className="w-full">
      <div className="w-full max-w-7xl mx-auto px-8 pt-8 pb-12 flex flex-col  min-h-[calc(100vh-96px)] min-h-[calc(100dvh-96px)]">

        {/* Texte à gauche, carré de projets à droite, centré verticalement sur le bloc de texte */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-10 xl:gap-16 w-full rounded-2xl p-8 lg:p-12 xl:p-16">

          {/* Colonne de gauche : Texte et Boutons */}
          <div className="w-full lg:flex-1 min-w-0">
            <LocalGreeting />
            <h1 className="text-3xl md:text-4xl xl:text-5xl font-bold tracking-tight leading-[1.1] mb-8">
              <span className="text-border">Bonjour, je suis Emmanuel Ndjom</span><br />
              <span className="text-[var(--text-muted)]">Je conçois et développe des applications web </span>
              <span className="text-[var(--text-muted)]">pour les entreprises et les organisations.</span>
            </h1>

            <p className="text-[var(--text-muted)] text-sm md:text-base leading-relaxed max-w-2xl mb-12">
              Développeur full stack basé au Cameroun, je construis des plateformes de l’interface au serveur : réservations et paiements Mobile Money pour une communauté missionnaire, outil d’administration pour la filière aquacole. Je travaille avec Symphoni Social et je suis disponible pour des projets à distance.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="#projets"
                className="group flex items-center justify-between px-6 py-3 rounded-full bg-[var(--accent-red)] hover:bg-[var(--accent-red-hover)] transition-colors w-full sm:w-auto min-w-[220px]"
              >
                <div className="w-8 h-8 rounded-full bg-[var(--text-primary)] flex items-center justify-center flex-shrink-0 mr-4">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--accent-red)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </div>
                <span className="text-[var(--text-primary)] text-sm font-bold">Voir mes projets</span>
              </a>

              <a 
                href={CV_URL}
                download
                className="group flex items-center justify-between px-6 py-3 rounded-full bg-[var(--btn-light)] hover:bg-[var(--btn-light-hover)] transition-colors w-full sm:w-auto min-w-[220px]"
              >
                <div className="w-8 h-8 rounded-full bg-[var(--accent-red)] flex items-center justify-center flex-shrink-0 mr-4">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--text-primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </div>
                <span className="text-[var(--accent-red)] text-sm font-bold">Télécharger mon CV</span>
              </a>
            </div>
          </div>
        </div>
      </div>
     
    </div>
  );
};

export default Hero;