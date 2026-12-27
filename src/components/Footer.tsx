import React, { useState } from 'react';

/** Adresse de contact unique du site (aussi utilisée par la page de détail de projet). */
export const CONTACT_HREF = 'mailto:contact@example.com';

export interface FooterLabels {
  cta: string;
  contact: string;
  quote: string;
  toggleTheme: string;
}

const DEFAULT_LABELS: FooterLabels = {
  cta: 'Open for projects, feel free to email me to see how we can collaborate :)',
  contact: 'Contact me',
  quote: 'To succeed, planning alone is insufficient. One must improvise as well.',
  toggleTheme: 'Toggle theme',
};

/** Libellés français (page de détail de projet). */
export const FOOTER_LABELS_FR: FooterLabels = {
  cta: 'Disponible pour de nouveaux projets : écrivez-moi pour voir comment nous pouvons collaborer.',
  contact: 'Me contacter',
  quote: 'Pour réussir, planifier ne suffit pas : il faut aussi savoir improviser.',
  toggleTheme: 'Changer de thème',
};

const Footer: React.FC<{
  labels?: Partial<FooterLabels>;
  /** false : masque l'appel à contacter (quand la page en affiche déjà un). */
  showCta?: boolean;
}> = ({ labels, showCta = true }) => {
  const l = { ...DEFAULT_LABELS, ...labels };
  const [isDarkMode, setIsDarkMode] = useState(true);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    // Logique de changement de thème à implémenter plus tard
  };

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

      {/* Section Bas de page : Citation et Toggle */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-8">
        <p className="text-sm text-[var(--text-muted)] font-mono">
          {l.quote}
        </p>

        {/* Toggle Switch pour le thème */}
        <button 
          onClick={toggleTheme}
          className="relative w-16 h-8 rounded-full bg-[var(--btn-light)] flex items-center p-1 cursor-pointer transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)] focus-visible:ring-[var(--btn-light)]"
          aria-label={l.toggleTheme}
        >
          <div className={`w-6 h-6 rounded-full bg-[var(--accent-red)] flex items-center justify-center transform transition-transform duration-300 ${isDarkMode ? 'translate-x-8' : 'translate-x-0'}`}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--btn-light)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="5"></circle>
              <line x1="12" y1="1" x2="12" y2="3"></line>
              <line x1="12" y1="21" x2="12" y2="23"></line>
              <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
              <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
              <line x1="1" y1="12" x2="3" y2="12"></line>
              <line x1="21" y1="12" x2="23" y2="12"></line>
              <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
              <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
            </svg>
          </div>
        </button>
      </div>

    </footer>
  );
};

export default Footer;