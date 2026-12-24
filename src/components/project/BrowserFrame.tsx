import React from 'react';

interface BrowserFrameProps {
  /** Adresse affichée dans la fausse barre d'URL (purement décorative). */
  url?: string;
  children: React.ReactNode;
  className?: string;
  /**
   * Classes de la zone d'affichage. Par défaut : hauteur fixe avec défilement interne,
   * adaptée aux captures de pages complètes.
   */
  viewportClassName?: string;
}

const DEFAULT_VIEWPORT =
  'h-[360px] overflow-y-auto overscroll-contain [scrollbar-color:#444_transparent] [scrollbar-width:thin] sm:h-[460px] lg:h-[520px]';

/** Cadre de navigateur : barre avec trois points et fausse URL, contenu défilant. */
const BrowserFrame: React.FC<BrowserFrameProps> = ({
  url,
  children,
  className = '',
  viewportClassName = DEFAULT_VIEWPORT,
}) => (
  <div
    className={`overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] ${className}`}
  >
    <div aria-hidden="true" className="flex items-center gap-3 border-b border-[var(--border-color)] px-4 py-2.5">
      <span className="flex shrink-0 gap-1.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/70" />
      </span>
      {url && (
        <span className="min-w-0 flex-1 truncate rounded-full bg-[var(--bg-primary)] px-3 py-1 text-center text-[11px] text-[var(--text-muted)]">
          {url}
        </span>
      )}
    </div>
    <div className={viewportClassName}>{children}</div>
  </div>
);

export default BrowserFrame;
