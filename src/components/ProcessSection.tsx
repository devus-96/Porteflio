import React from 'react';
import ProcessCard from './ProcessCard';

const PROCESS_STEPS = [
  {
    step: "Étape 1.",
    title: "Comprendre",
    description: "J’échange avec vous pour saisir votre organisation, vos utilisateurs et vos besoins."
  },
  {
    step: "Étape 2.",
    title: "Concevoir",
    description: "Je définis les parcours, le modèle de données et une architecture adaptée au projet."
  },
  {
    step: "Étape 3.",
    title: "Développer",
    description: "Je construis l’interface et le serveur, avec des points réguliers sur l’avancement."
  },
  {
    step: "Étape 4.",
    title: "Mettre en ligne et suivre",
    description: "Je déploie l’application, je corrige ce qui doit l’être et j’assure la maintenance."
  }
];

const ProcessSection: React.FC = () => {
  return (
    <section className="page-section w-full max-w-[1400px] mx-auto px-6 py-12 flex flex-col justify-center">
      
      {/* Titre de la section */}
      <div className="mb-8">
        <h2 className="sm:text-7xl lg:text-8xl text-5xl font-extrabold font-bold text-[#c8c8c8] uppercase tracking-wider">
          Ma méthode
        </h2>
      </div>

      {/* Grille des étapes */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0 border-t border-l border-[var(--border-color)]">
        {PROCESS_STEPS.map((item, index) => (
          <ProcessCard 
            key={index}
            step={item.step}
            title={item.title}
            description={item.description}
          />
        ))}
      </div>

    </section>
  );
};

export default ProcessSection;