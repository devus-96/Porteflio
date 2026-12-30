import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router';
import avatar from '../assets/page/avatar.webp';
import { CONTACT_HREF, GITHUB_URL } from '../site';

export interface NavbarLabels {
  home: string;
  projects: string;
  about: string;
  homeLink: string;
  avatar: string;
  github: string;
  openToWork: string;
  getInTouch: string;
  menu: string;
  openMenu: string;
  closeMenu: string;
}

export const NAVBAR_LABELS_FR: NavbarLabels = {
  home: 'Accueil',
  projects: 'Projets',
  about: 'À propos',
  homeLink: 'Accueil',
  avatar: 'Photo de profil',
  github: 'GitHub (nouvel onglet)',
  openToWork: 'Disponible',
  getInTouch: 'ME CONTACTER',
  menu: 'Navigation principale',
  openMenu: 'Ouvrir le menu',
  closeMenu: 'Fermer le menu',
};

const Navbar: React.FC<{ labels?: Partial<NavbarLabels> }> = ({ labels }) => {
  const l = { ...NAVBAR_LABELS_FR, ...labels };
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  // Échap ferme le menu mobile et rend le focus au bouton
  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setMenuOpen(false);
      menuButtonRef.current?.focus();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  // `match` : préfixe d'URL qui rend le lien actif (absent pour les ancres)
  const NAV_LINKS: { label: string; to: string; match?: (path: string) => boolean }[] = [
    { label: l.home, to: '/', match: (path) => path === '/' },
    { label: l.projects, to: '/projets', match: (path) => path.startsWith('/projets') },
    { label: l.about, to: '/#about' },
  ];

  return (
    <nav aria-label={l.menu} className="relative z-50 w-full flex items-center justify-between px-6 md:px-12 py-6 max-w-7xl mx-auto">
      {/* Avatar */}
      <Link to="/" className="flex-shrink-0" aria-label={l.homeLink}>
        <img 
          src={avatar}
          alt={l.avatar} 
          className="w-12 h-12 rounded-full border border-[var(--border-color)] object-cover"
        />
      </Link>

      {/* Liens de navigation (cachés sur mobile) */}
      <div className="hidden md:flex space-x-8 text-sm text-[var(--text-muted)]">
        {NAV_LINKS.map(({ label, to, match }) => {
          const isActive = match?.(pathname) ?? false;
          return (
            <Link
              key={label}
              to={to}
              aria-current={isActive ? 'page' : undefined}
              className={`transition-colors hover:text-[var(--text-primary)] ${isActive ? 'text-[var(--text-primary)]' : ''}`}
            >
              {label}
            </Link>
          );
        })}
      </div>

      {/* Actions à droite */}
      <div className="flex items-center space-x-4">
        {/* Icône GitHub */}
        <a 
          href={GITHUB_URL}
          target="_blank"
          rel="noreferrer"
          className="w-10 h-10 flex items-center justify-center rounded-full border border-[var(--border-color)] text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
          aria-label={l.github}
        >
          <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
          </svg>
        </a>

        {/* Badge Open to work */}
        <div className="hidden sm:flex items-center space-x-2 px-4 py-2 rounded-full border border-[var(--border-color)]">
          <span className="w-2 h-2 rounded-full bg-[var(--accent-green)] animate-pulse"></span>
          <span className="text-xs font-bold text-[var(--accent-green)]">{l.openToWork}</span>
        </div>

        {/* Bouton Get in touch */}
        <a 
          href={CONTACT_HREF}
          className="hidden lg:flex items-center justify-center px-6 py-2 rounded-full border border-[var(--border-color)] text-xs font-bold text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:border-[var(--text-primary)] transition-all"
        >
          {l.getInTouch}
        </a>

        {/* Bouton du menu mobile */}
        <button
          ref={menuButtonRef}
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="menu-mobile"
          aria-label={menuOpen ? l.closeMenu : l.openMenu}
          className="md:hidden w-10 h-10 flex items-center justify-center rounded-full border border-[var(--border-color)] text-[var(--text-primary)]"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round">
            {menuOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      {/* Menu mobile */}
      {menuOpen && (
        <div
          id="menu-mobile"
          className="md:hidden absolute inset-x-6 top-full flex flex-col rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-2 shadow-2xl"
        >
          {NAV_LINKS.map(({ label, to, match }) => (
            <Link
              key={label}
              to={to}
              onClick={() => setMenuOpen(false)}
              aria-current={match?.(pathname) ? 'page' : undefined}
              className="rounded-xl px-4 py-3 text-base text-[var(--text-secondary)] hover:bg-[var(--bg-primary)] aria-[current=page]:font-bold aria-[current=page]:text-[var(--text-primary)]"
            >
              {label}
            </Link>
          ))}
          <a
            href={CONTACT_HREF}
            onClick={() => setMenuOpen(false)}
            className="mt-2 rounded-xl bg-[var(--accent-red)] px-4 py-3 text-center text-sm font-bold text-[var(--text-primary)]"
          >
            {l.getInTouch}
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;