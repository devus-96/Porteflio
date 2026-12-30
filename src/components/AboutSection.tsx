import React from 'react';
import { Link } from 'react-router';
import avatar from '../assets/page/avatar.webp';

const AboutSection: React.FC = () => {
  return (
    <section id="about" className="w-full max-w-7xl mx-auto px-6 py-24">
      
      {/* Titre de la section */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-[var(--text-primary)] uppercase tracking-wider">
          À propos
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
        
        {/* Colonne de gauche : Texte */}
        <div className="flex flex-col">
          <h3 className="text-2xl md:text-3xl text-[var(--text-primary)] leading-snug mb-6">
            De l’idée à la mise en ligne, des applications solides et simples à utiliser.
          </h3>
          
          <p className="text-sm md:text-base text-[var(--text-muted)] leading-relaxed mb-10 font-mono">
            Je suis développeur full stack au Cameroun et étudiant en dernière année de Master 2 en génie
            logiciel à l’ENSPD. J’interviens sur l’ensemble d’un projet : les échanges avec le client,
            l’interface, le serveur, la mise en ligne et la maintenance. Mes projets m’ont appris à choisir
            une architecture adaptée au besoin : assez simple pour être maintenue facilement, assez rigoureuse
            pour gérer des paiements et des réservations.
          </p>

          {/* Bouton vers les projets */}
          <div>
            <Link
              to="/projets"
              className="inline-flex items-center pl-2 pr-6 py-2 rounded-full bg-[var(--btn-light)] hover:bg-[var(--btn-light-hover)] transition-colors group"
            >
              <div className="w-10 h-10 rounded-full bg-[var(--accent-red)] flex items-center justify-center mr-4 transition-transform group-hover:scale-105">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--btn-light)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </div>
              <span className="text-[var(--accent-red)] font-bold text-sm">Voir tous mes projets</span>
            </Link>
          </div>
        </div>

        {/* Colonne de droite : Illustration */}
        <div className="w-full flex justify-center lg:justify-end">
          <div className="bg-white p-2 rounded-sm shadow-2xl">
            {/* Image d'illustration remplaçant le dessin original */}
            <img 
              src={avatar}
              alt="Portrait illustré d’Emmanuel Ndjom"
              className="w-full max-w-md h-auto object-cover"
              style={{ filter: 'contrast(1.1) sepia(0.2) hue-rotate(180deg)' }} // Filtre pour coller à l'ambiance
            />
          </div>
        </div>

      </div>
    </section>
  );
};

export default AboutSection;