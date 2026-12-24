import React, { useId, useRef, useState } from 'react';
import type { FeatureBlock as FeatureBlockData, Shot } from '../../data/projects';
import { FOCUS_RING, StackBadges } from '../ProjectMeta';
import BrowserFrame from './BrowserFrame';

type View = 'visitor' | 'admin';

export interface FeatureBlockLabels {
  visitorTab: string;
  adminTab: string;
  visitorTag: string;
  adminTag: string;
  tablist: string;
  tech: string;
  enlarge: string;
}

const DEFAULT_LABELS: FeatureBlockLabels = {
  visitorTab: 'Visiteur',
  adminTab: 'Admin',
  visitorTag: 'Ce que voit le visiteur',
  adminTag: "Ce que gère l'administrateur",
  tablist: 'Point de vue',
  tech: 'Technologies utilisées',
  enlarge: 'agrandir',
};

interface FeatureBlockProps {
  feature: FeatureBlockData;
  /** Position dans la liste (0 = premier) : sert au numéro et à l'alternance. */
  index: number;
  /** Domaine affiché dans la barre d'URL (ex. « exemple.com »). */
  host?: string;
  onOpenShot: (shot: Shot) => void;
  labels?: Partial<FeatureBlockLabels>;
}

/** Anneau de focus tracé à l'intérieur : la zone de défilement le couperait sinon. */
const FOCUS_RING_INSET = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white';

const FeatureBlock: React.FC<FeatureBlockProps> = ({ feature, index, host, onOpenShot, labels }) => {
  const l = { ...DEFAULT_LABELS, ...labels };
  const [view, setView] = useState<View>('visitor');
  const uid = useId();
  const tabRefs = useRef<Record<View, HTMLButtonElement | null>>({ visitor: null, admin: null });

  const hasAdmin = Boolean(feature.admin);
  const shot = view === 'admin' && feature.admin ? feature.admin : feature.visitor;
  const reversed = index % 2 === 1;
  const number = String(index + 1).padStart(2, '0');
  const titleId = `${uid}-title`;
  const tabId = (v: View) => `${uid}-tab-${v}`;
  const panelId = `${uid}-panel`;

  const views: { key: View; label: string }[] = [
    { key: 'visitor', label: l.visitorTab },
    { key: 'admin', label: l.adminTab },
  ];

  // Clavier : flèches, Début et Fin déplacent la sélection (activation automatique)
  const onTabKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    const keys = ['ArrowLeft', 'ArrowRight', 'Home', 'End'];
    if (!keys.includes(event.key)) return;
    event.preventDefault();
    const next: View =
      event.key === 'Home' ? 'visitor' : event.key === 'End' ? 'admin' : view === 'visitor' ? 'admin' : 'visitor';
    setView(next);
    tabRefs.current[next]?.focus();
  };

  const figure = (
    <figure>
      <p className="mb-3 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[var(--text-muted)]">
        <span
          aria-hidden="true"
          className={`h-1.5 w-1.5 rounded-full ${view === 'admin' ? 'bg-[#e5e5e5]' : 'bg-[var(--accent-green)]'}`}
        />
        {view === 'admin' ? l.adminTag : l.visitorTag}
      </p>

      {/* key : on repart en haut de la capture à chaque changement de vue */}
      <BrowserFrame key={shot.src} url={host ? `${host}${shot.path ?? ''}` : shot.path}>
        <button
          type="button"
          onClick={() => onOpenShot(shot)}
          className={`block w-full cursor-zoom-in ${FOCUS_RING_INSET}`}
        >
          <img
            src={shot.src}
            alt={shot.alt}
            width={shot.width}
            height={shot.height}
            loading="lazy"
            decoding="async"
            className="block h-auto w-full"
          />
          <span className="sr-only"> ({l.enlarge})</span>
        </button>
      </BrowserFrame>

      <figcaption className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
        {shot.title && <span className="font-bold text-[#c8c8c8]">{shot.title}. </span>}
        {shot.caption}
      </figcaption>
    </figure>
  );

  return (
    <article
      aria-labelledby={titleId}
      className={`grid grid-cols-[minmax(0,1fr)] items-start gap-8 lg:gap-16 ${
        reversed ? 'lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]' : 'lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]'
      }`}
    >
      {/* Texte : toujours en premier dans le DOM (mobile : texte puis image) */}
      <div className={`lg:sticky lg:top-24 ${reversed ? 'lg:order-2' : ''}`}>
        <span aria-hidden="true" className="text-sm font-bold tabular-nums text-[var(--text-muted)]">
          {number}
        </span>
        <h3 id={titleId} className="mt-3 text-2xl font-extrabold tracking-tight text-[#c8c8c8] sm:text-3xl">
          {feature.title}
        </h3>
        <p className="mt-4 max-w-prose text-base leading-relaxed text-[var(--text-muted)]">{feature.summary}</p>

        {feature.tech && feature.tech.length > 0 && (
          <div className="mt-5">
            <StackBadges stack={feature.tech} label={l.tech} />
          </div>
        )}

        {hasAdmin && (
          // Mobile : onglets soulignés pleine largeur. À partir de sm : sélecteur en pilule.
          <div
            role="tablist"
            aria-label={`${l.tablist} : ${feature.title}`}
            className="mt-8 grid grid-cols-2 border-b border-[var(--border-color)] sm:inline-grid sm:gap-1 sm:rounded-full sm:border sm:p-1"
          >
            {views.map(({ key, label }) => {
              const selected = view === key;
              return (
                <button
                  key={key}
                  ref={(node) => {
                    tabRefs.current[key] = node;
                  }}
                  id={tabId(key)}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls={panelId}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setView(key)}
                  onKeyDown={onTabKeyDown}
                  className={`-mb-px border-b-2 py-3 text-sm font-bold transition-colors motion-reduce:transition-none sm:mb-0 sm:rounded-full sm:border-b-0 sm:px-5 sm:py-1.5 ${FOCUS_RING} ${
                    selected
                      ? 'border-white text-white sm:bg-[var(--btn-light)] sm:text-[#111]'
                      : 'border-transparent text-[var(--text-muted)] hover:text-white'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        )}
      </div>

      <div className={reversed ? 'lg:order-1' : ''}>
        {hasAdmin ? (
          <div role="tabpanel" id={panelId} aria-labelledby={tabId(view)}>
            {figure}
          </div>
        ) : (
          figure
        )}
      </div>
    </article>
  );
};

export default FeatureBlock;
