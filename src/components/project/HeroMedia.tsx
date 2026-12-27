import React, { useEffect, useRef, useState } from 'react';
import type { ProjectMedia } from '../../projects';
import { FOCUS_RING } from '../ProjectMeta';
import { usePrefersReducedMotion } from './usePrefersReducedMotion';

export interface HeroMediaLabels {
  video: (title: string) => string;
  pause: string;
  play: string;
}

const DEFAULT_LABELS: HeroMediaLabels = {
  video: (title) => `Démo vidéo sans son du projet ${title}`,
  pause: 'Mettre la vidéo en pause',
  play: 'Lire la vidéo',
};

/**
 * Média principal : vidéo muette en boucle, dans un conteneur au format exact de la vidéo
 * (object-fit: cover, donc aucune bande vide). Si la vidéo ne charge pas, ou s'il n'y en a
 * pas, l'image fixe prend sa place. Avec « réduire les animations », la vidéo reste en pause.
 */
const HeroMedia: React.FC<{ media: ProjectMedia; title: string; labels?: Partial<HeroMediaLabels> }> = ({
  media,
  title,
  labels,
}) => {
  const l = { ...DEFAULT_LABELS, ...labels };
  const reducedMotion = usePrefersReducedMotion();
  const ref = useRef<HTMLVideoElement>(null);
  const [failed, setFailed] = useState(false);
  const [paused, setPaused] = useState(reducedMotion);

  const { video, poster } = media;
  const showVideo = Boolean(video) && !failed;
  const width = video?.width ?? poster.width;
  const height = video?.height ?? poster.height;

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (reducedMotion) {
      element.pause();
      setPaused(true);
    } else {
      // Lecture bloquée par le navigateur : le poster reste affiché
      element.play().then(() => setPaused(false), () => setPaused(true));
    }
  }, [reducedMotion, showVideo]);

  const toggle = () => {
    const element = ref.current;
    if (!element) return;
    if (element.paused) element.play().then(() => setPaused(false), () => undefined);
    else {
      element.pause();
      setPaused(true);
    }
  };

  return (
    <div
      className="relative w-full overflow-hidden rounded-2xl border border-[var(--project-border)] bg-black"
      style={{ aspectRatio: `${width} / ${height}` }}
    >
      {showVideo && video ? (
        <>
          <video
            ref={ref}
            src={video.src}
            poster={poster.src}
            autoPlay={!reducedMotion}
            muted
            loop
            playsInline
            preload="metadata"
            aria-label={l.video(title)}
            onError={() => setFailed(true)}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <button
            type="button"
            onClick={toggle}
            aria-label={paused ? l.play : l.pause}
            className={`absolute bottom-3 right-3 flex h-11 w-11 items-center justify-center rounded-full bg-black/70 text-white backdrop-blur hover:bg-black/90 ${FOCUS_RING}`}
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
              {paused ? <path d="M8 5v14l11-7z" /> : <path d="M6 5h4v14H6zM14 5h4v14h-4z" />}
            </svg>
          </button>
        </>
      ) : (
        <img
          src={poster.src}
          alt={poster.alt}
          width={poster.width}
          height={poster.height}
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}
    </div>
  );
};

export default HeroMedia;
