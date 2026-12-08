import React from 'react';

interface ProcessCardProps {
  step: string;
  title: string;
  description: string;
}

const ProcessCard: React.FC<ProcessCardProps> = ({ step, title, description }) => {
  return (
    <div className="flex flex-col h-[400px] border border-[var(--border-color)]  p-6 transition-colors hover:border-[var(--text-muted)]">
      
      {/* Étape (en haut) */}
      <div className="mb-auto">
        <h3 className="text-2xl font-bold text-[var(--text-primary)] uppercase tracking-tight">
          {step}
        </h3>
      </div>

      {/* Espace vide au centre (comme sur l'image) */}
      <div className="flex-grow flex items-center justify-center relative">
        {/* On pourrait y placer une icône ou un visuel plus tard */}
        <div className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity bg-gradient-to-t from-[var(--bg-primary)] to-transparent pointer-events-none" />
      </div>

      {/* Contenu (en bas) */}
      <div className="mt-auto">
        <h4 className="text-xl font-bold text-[#c8c8c8] mb-3 leading-tight">
          {title}
        </h4>
        <p className="text-sm text-[var(--text-muted)] leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  );
};

export default ProcessCard;