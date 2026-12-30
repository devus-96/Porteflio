import React from 'react';
import { CONTACT_HREF } from '../site';

export interface FooterLabels {
  cta: string;
  contact: string;
  quote: string;
}

export const FOOTER_LABELS_FR: FooterLabels = {
  cta: 'Disponible pour de nouveaux projets : écrivez-moi pour voir comment nous pouvons collaborer.',
  contact: 'Me contacter',
  quote: 'Pour réussir, planifier ne suffit pas : il faut aussi savoir improviser.',
};

const Footer: React.FC<{
  labels?: Partial<FooterLabels>;
  /** false : masque l'appel à contacter (quand la page en affiche déjà un). */
  showCta?: boolean;
}> = ({ labels, showCta = true }) => {
  const l = { ...FOOTER_LABELS_FR, ...labels };

  return (
    <footer className="w-full max-w-7xl mx-auto px-6 pt-12 pb-8 flex flex-col justify-between  mt-12">
      
      {/* Section Call to Action */}
      {showCta && (
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 mb-24">
        <h3 className="text-xl md:text-2xl text-[var(--text-primary)] max-w-md leading-relaxed">
          {l.cta}
        </h3>
        
        <a 
          href={CONTACT_HREF}
          className="inline-flex items-center pl-2 pr-6 py-2 rounded-full bg-[var(--accent-red)] hover:bg-[var(--accent-red-hover)] transition-colors group flex-shrink-0"
        >
          <div className="w-10 h-10 rounded-full bg-[var(--btn-light)] flex items-center justify-center mr-4 transition-transform group-hover:scale-105">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--accent-red)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </div>
          <span className="text-[var(--btn-light)] font-bold text-sm">{l.contact}</span>
        </a>
      </div>
      )}

      {/* Section Bas de page : citation */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-8">
        <p className="text-sm text-[var(--text-muted)] font-mono">
          {l.quote}
        </p>
      </div>

    </footer>
  );
};

export default Footer;