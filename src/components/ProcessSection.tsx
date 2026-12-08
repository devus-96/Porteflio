import React from 'react';
import ProcessCard from './ProcessCard';

const PROCESS_STEPS = [
  {
    step: "STEP 1.",
    title: "Discovery Phase",
    description: "We start by digging deep, understanding your goals, audience, and challenges. This is where insights surface and opportunities take shape."
  },
  {
    step: "STEP 2.",
    title: "Design & Strategy",
    description: "Translating insights into a robust plan. We map out user journeys, wireframe key interactions, and establish the visual direction."
  },
  {
    step: "STEP 3.",
    title: "Development",
    description: "Bringing the designs to life with clean, scalable code. I focus on performance, accessibility, and seamless user experiences."
  },
  {
    step: "STEP 4.",
    title: "Launch & Iterate",
    description: "Deploying the final product. Post-launch, we monitor performance, gather user feedback, and refine the application for continuous growth."
  }
];

const ProcessSection: React.FC = () => {
  return (
    <section className="page-section w-full max-w-[1400px] mx-auto px-6 py-12 flex flex-col justify-center">
      
      {/* Titre de la section */}
      <div className="mb-8">
        <h2 className="sm:text-7xl lg:text-8xl text-5xl font-extrabold font-bold text-[#c8c8c8] uppercase tracking-wider">
          How I Work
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