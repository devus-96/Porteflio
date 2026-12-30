import React, { useEffect, useRef } from 'react';
import type { Shot } from '../../projects';
import { ArrowIcon, FOCUS_RING } from '../ProjectMeta';

export interface LightboxLabels {
  dialog: string;
  close: string;
  previous: string;
  next: string;
}

const DEFAULT_LABELS: LightboxLabels = {
  dialog: 'Visionneuse de captures',
  close: 'Fermer',
  previous: 'Capture précédente',
  next: 'Capture suivante',
};

interface LightboxProps {
  items: Shot[];
  /** Index affiché ; null = fermée. */
  index: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
  labels?: Partial<LightboxLabels>;
}

const FOCUSABLE = 'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])';

/**
 * Visionneuse plein écran basée sur <dialog> (showModal) : le reste de la page devient
 * inerte, Échap ferme, et le focus revient sur l'élément d'origine à la fermeture.
 */
const Lightbox: React.FC<LightboxProps> = ({ items, index, onClose, onNavigate, labels }) => {
  const l = { ...DEFAULT_LABELS, ...labels };
  const dialogRef = useRef<HTMLDialogElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  const shot: Shot | undefined = index !== null ? items[index] : undefined;
  const isOpen = shot !== undefined;
  const position = (index ?? 0) + 1;
  const count = items.length;

  // Ouverture / fermeture pilotées par `index`
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) {
      openerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      dialog.showModal();
      document.documentElement.style.overflow = 'hidden';
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  // Nettoyage si le composant disparaît alors que la visionneuse est ouverte
  useEffect(
    () => () => {
      document.documentElement.style.overflow = '';
    },
    [],
  );

  // Nouvelle image : on remonte en haut (captures de pages complètes)
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 });
  }, [index]);

  const go = (step: number) => {
    if (index === null || count < 2) return;
    onNavigate((index + step + count) % count);
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLDialogElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      go(1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      go(-1);
    } else if (event.key === 'Tab') {
      // Piège de focus : Tab et Maj+Tab bouclent sur les commandes de la visionneuse
      const focusables = Array.from(event.currentTarget.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  };

  // Clic en dehors de l'image (fond, marges) = fermeture
  const onClick = (event: React.MouseEvent<HTMLDialogElement>) => {
    if (event.target instanceof HTMLElement && event.target.dataset.lightboxBackdrop !== undefined) {
      dialogRef.current?.close();
    }
  };

  const roundButton = `flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#111] ${FOCUS_RING}`;

  return (
    <dialog
      ref={dialogRef}
      aria-label={l.dialog}
      onKeyDown={onKeyDown}
      onClick={onClick}
      // Fermeture native (Échap, close()) : on prévient le parent et on rend le focus
      onClose={() => {
        document.documentElement.style.overflow = '';
        openerRef.current?.focus();
        onClose();
      }}
      data-lightbox-backdrop=""
      className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none bg-black/90 p-0 text-white backdrop:bg-black/80"
    >
      {shot && (
        <>
          <div
            ref={scrollRef}
            data-lightbox-backdrop=""
            className="h-full overflow-y-auto overscroll-contain px-4 pb-32 pt-20 sm:px-20"
          >
            <div data-lightbox-backdrop="" className="mx-auto flex min-h-full max-w-6xl items-start justify-center">
              <img
                src={shot.src}
                alt={shot.alt}
                width={shot.width}
                height={shot.height}
                // Jamais plus large que le fichier : un écran de téléphone resterait flou
                style={{ maxWidth: shot.width }}
                className="h-auto w-full rounded-xl"
              />
            </div>
          </div>

          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label={l.close}
            className={`fixed right-4 top-4 text-xl ${roundButton}`}
          >
            ×
          </button>

          {count > 1 && (
            <>
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label={l.previous}
                className={`fixed left-2 top-1/2 -translate-y-1/2 rotate-180 sm:left-4 ${roundButton}`}
              >
                <ArrowIcon diagonal={false} className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label={l.next}
                className={`fixed right-2 top-1/2 -translate-y-1/2 sm:right-4 ${roundButton}`}
              >
                <ArrowIcon diagonal={false} className="h-5 w-5" />
              </button>
            </>
          )}

          <div
            aria-live="polite"
            className="fixed inset-x-0 bottom-0 border-t border-[var(--border-color)] bg-black/85 px-4 py-4 text-center sm:px-20"
          >
            <p className="mx-auto max-w-3xl text-sm leading-relaxed text-[#c8c8c8]">
              {shot.title && <span className="font-bold text-white">{shot.title}. </span>}
              {shot.caption}
            </p>
            {count > 1 && (
              <p className="mt-1 text-xs tabular-nums text-[var(--text-muted)]">
                {position} / {count}
              </p>
            )}
          </div>
        </>
      )}
    </dialog>
  );
};

export default Lightbox;
