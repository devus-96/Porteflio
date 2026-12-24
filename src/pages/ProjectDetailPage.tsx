import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams } from 'react-router';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { InteractiveGrid } from '../components/interactive-grid';
import {
  ArrowIcon,
  FOCUS_RING,
  PrivateCodeNote,
  ProjectCover,
  ProjectLinks,
  StackBadges,
  StatusBadge,
} from '../components/ProjectMeta';
import {
  PROJECTS,
  TYPE_SHORT_LABELS,
  getProjectBySlug,
  isLegacyCaseStudy,
  projectPath,
  type Project,
  type Shot,
} from '../data/projects';
import FeatureBlock from '../components/project/FeatureBlock';
import Lightbox from '../components/project/Lightbox';
import MetricsBar from '../components/project/MetricsBar';
import ChallengeCard from '../components/project/ChallengeCard';
import { usePrefersReducedMotion } from '../components/project/usePrefersReducedMotion';

/* ------------------------------------------------------------------ */
/* Briques de mise en page                                             */
/* ------------------------------------------------------------------ */

/** Section de contenu : titre à gauche sur grand écran, texte à droite. */
const Section: React.FC<{ id: string; title: string; children: React.ReactNode }> = ({
  id,
  title,
  children,
}) => (
  <section
    aria-labelledby={id}
    className="grid gap-4 border-t border-[var(--border-color)] py-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-12"
  >
    <h2 id={id} className="text-xs uppercase tracking-[0.2em] text-[var(--text-muted)]">
      {title}
    </h2>
    <div className="text-base leading-relaxed text-[#c8c8c8]">{children}</div>
  </section>
);

/** Liste numérotée (choix techniques, choix de conception). */
const NumberedList: React.FC<{ items: string[] }> = ({ items }) => (
  <ol className="space-y-4">
    {items.map((item, index) => (
      <li key={item} className="flex gap-4">
        <span aria-hidden="true" className="text-sm font-bold tabular-nums text-[var(--text-muted)]">
          {String(index + 1).padStart(2, '0')}
        </span>
        <span>{item}</span>
      </li>
    ))}
  </ol>
);

/* ------------------------------------------------------------------ */
/* Galerie + visionneuse (élément <dialog> natif : focus et Échap gérés) */
/* ------------------------------------------------------------------ */

const Gallery: React.FC<{ project: Project }> = ({ project }) => {
  // La couverture ouvre aussi la visionneuse : on la place en tête, sans doublon
  const images = [...new Set([project.cover, ...(project.screenshots ?? [])])].filter(
    (src): src is string => Boolean(src),
  );
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [current, setCurrent] = useState(0);

  const open = (index: number) => {
    setCurrent(index);
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();
  const go = (step: number) => setCurrent((index) => (index + step + images.length) % images.length);

  if (images.length === 0) {
    return (
      <div className="aspect-[16/9] overflow-hidden rounded-2xl border border-[var(--border-color)]">
        <ProjectCover project={project} />
      </div>
    );
  }

  const [first, ...rest] = images;
  const imageAlt = (index: number) => `Capture ${index + 1} sur ${images.length} du projet ${project.title}`;

  return (
    <>
      
    <img
      src={first}
      alt={`${imageAlt(0)} (agrandir)`}
      className="h-full w-full origin-[50%_38%] aspect-[16/9] mt-20 scale-[1.25] object-cover object-[50%_38%] transition-transform duration-700 group-hover:scale-[1.3] motion-reduce:transition-none"
    />

      {rest.length > 0 && (
        <ul aria-label="Captures d'écran" className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {rest.map((src, index) => (
            <li key={src}>
              <button
                type="button"
                onClick={() => open(index + 1)}
                className={`block aspect-[16/10] w-full cursor-zoom-in overflow-hidden rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] ${FOCUS_RING}`}
              >
                <img
                  src={src}
                  alt={`${imageAlt(index + 1)} (agrandir)`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-105 motion-reduce:transition-none"
                />
              </button>
            </li>
          ))}
        </ul>
      )}

      <dialog
        ref={dialogRef}
        aria-label={`Captures du projet ${project.title}`}
        // Clic sur le fond (hors image) = fermeture
        onClick={(event) => event.target === event.currentTarget && close()}
        onKeyDown={(event) => {
          if (images.length < 2) return;
          if (event.key === 'ArrowRight') go(1);
          if (event.key === 'ArrowLeft') go(-1);
        }}
        className="m-auto h-[90vh] w-[92vw] max-w-none bg-transparent p-0 backdrop:bg-black/90"
      >
        <div className="pointer-events-none flex h-full w-full items-center justify-center">
          <img
            src={images[current]}
            alt={imageAlt(current)}
            className="pointer-events-auto max-h-full max-w-full rounded-xl object-contain"
          />
        </div>

        <button
          type="button"
          onClick={close}
          aria-label="Fermer"
          className={`fixed right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white text-xl text-[#111] ${FOCUS_RING}`}
        >
          ×
        </button>

        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Capture précédente"
              className={`fixed left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 rotate-180 items-center justify-center rounded-full bg-white text-[#111] ${FOCUS_RING}`}
            >
              <ArrowIcon diagonal={false} className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Capture suivante"
              className={`fixed right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#111] ${FOCUS_RING}`}
            >
              <ArrowIcon diagonal={false} className="h-5 w-5" />
            </button>
            <p className="fixed bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-black/70 px-3 py-1 text-xs text-white">
              {current + 1} / {images.length}
            </p>
          </>
        )}
      </dialog>
    </>
  );
};

/* ------------------------------------------------------------------ */
/* Médias intégrés                                                     */
/* ------------------------------------------------------------------ */

/** Démo : Loom intégré, vidéo, GIF, ou simple lien selon l'URL. */
const DemoMedia: React.FC<{ url: string; title: string }> = ({ url, title }) => {
  const frame = 'aspect-video w-full overflow-hidden rounded-2xl border border-[var(--border-color)] bg-black';

  if (url.includes('loom.com/share/')) {
    return (
      <iframe
        src={url.replace('/share/', '/embed/')}
        title={`Démo vidéo du projet ${title}`}
        allowFullScreen
        loading="lazy"
        className={frame}
      />
    );
  }
  if (/\.(mp4|webm)(\?.*)?$/i.test(url)) {
    return <video src={url} controls muted playsInline preload="metadata" className={frame} aria-label={`Démo vidéo du projet ${title}`} />;
  }
  if (/\.gif(\?.*)?$/i.test(url)) {
    return <img src={url} alt={`Démo animée du projet ${title}`} loading="lazy" className={`${frame} object-contain`} />;
  }
  return <ProjectLinks links={{ demo: url }} size="md" />;
};

/** Maquette Figma intégrée via l'URL d'intégration officielle. */
const FigmaEmbed: React.FC<{ url: string; title: string }> = ({ url, title }) => (
  <iframe
    src={`https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(url)}`}
    title={`Maquette Figma du projet ${title}`}
    allowFullScreen
    loading="lazy"
    className="aspect-[4/3] w-full rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] sm:aspect-video"
  />
);

/* ------------------------------------------------------------------ */
/* Contenu propre à chaque type de projet                              */
/* ------------------------------------------------------------------ */

const EnterpriseContent: React.FC<{ project: Project }> = ({ project }) => {
  const study = project.caseStudy;
  // Le nouveau format est affiché par <CaseStudyStory>
  if (!isLegacyCaseStudy(study)) return null;
  return (
    <>
      <Section id="contexte" title="Contexte">
        <p>{study.context}</p>
      </Section>
      <Section id="probleme" title="Problème">
        <p>{study.problem}</p>
      </Section>
      <Section id="choix" title="Choix techniques">
        <NumberedList items={study.choices} />
      </Section>
      <Section id="resultat" title="Résultat">
        <p className="text-lg font-bold text-white">{study.result}</p>
        {/*project.privateCode && (
          <div className="mt-6 rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] px-4 py-3">
            <PrivateCodeNote>Code privé, je peux le présenter en entretien.</PrivateCodeNote>
          </div>
        )*/}
      </Section>
    </>
  );
};

const AcademicContent: React.FC<{ project: Project }> = ({ project }) => {
  const academic = project.academic;
  if (!academic) return null;
  return (
    <>
      <Section id="objectif" title="Objectif">
        <p>{academic.objective}</p>
      </Section>
      {project.links.demo && (
        <Section id="demo" title="Démo">
          <DemoMedia url={project.links.demo} title={project.title} />
        </Section>
      )}
      {project.links.github && (
        <Section id="code" title="Code source">
          <p className="mb-4">Le dépôt est public : vous pouvez lire le code et l'exécuter.</p>
          <ProjectLinks links={{ github: project.links.github }} size="md" />
        </Section>
      )}
      {academic.howToRun && (
        <Section id="lancer" title="Lancer le projet">
          <pre className="overflow-x-auto rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-4 text-sm leading-relaxed text-[#e5e5e5]">
            <code>{academic.howToRun}</code>
          </pre>
        </Section>
      )}
    </>
  );
};

const PrototypeContent: React.FC<{ project: Project }> = ({ project }) => {
  const prototype = project.prototype;
  if (!prototype) return null;
  return (
    <>
      <Section id="probleme" title="Problème visé">
        <p>{prototype.problem}</p>
      </Section>
      {project.links.figma && (
        <Section id="maquette" title="Maquette Figma">
          <FigmaEmbed url={project.links.figma} title={project.title} />
          <ProjectLinks links={{ figma: project.links.figma }} className="mt-4" />
        </Section>
      )}
      <Section id="conception" title="Choix de conception">
        <NumberedList items={prototype.designChoices} />
      </Section>
      <Section id="reste" title="Ce qui reste à faire">
        {/* Bloc volontairement mis en avant : on assume que le prototype n'est pas fini */}
        <ul className="space-y-3 rounded-2xl border border-amber-400/30 bg-amber-950/30 p-5">
          {prototype.remaining.map((item) => (
            <li key={item} className="flex gap-3">
              <span aria-hidden="true" className="mt-1.5 h-3 w-3 shrink-0 rounded-sm border-2 border-amber-300" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
};

/* ------------------------------------------------------------------ */
/* Étude de cas détaillée (vidéo, chiffres, visite guidée, défis…)     */
/* Chaque bloc ne s'affiche que si ses données existent.                */
/* ------------------------------------------------------------------ */

const STORY_LABELS = {
  context: 'Contexte',
  problems: 'Problème',
  metrics: 'Chiffres clés',
  tour: 'Visite guidée',
  challenges: 'Choix techniques et défis',
  result: 'Résultat',
  deliverables: 'Livrables',
  privateNote: 'Code privé (projet client), je peux le présenter en entretien.',
  video: (title: string) => `Démo vidéo du projet ${title}`,
} as const;

const LABEL_CLASS = 'text-xs uppercase tracking-[0.2em] text-[var(--text-muted)]';

/** Bloc pleine largeur, séparé par un filet comme les autres sections. */
const StoryBlock: React.FC<{ id: string; title: string; children: React.ReactNode }> = ({ id, title, children }) => (
  <section aria-labelledby={id} className="border-t border-[var(--border-color)] py-10 sm:py-14">
    <h2 id={id} className={LABEL_CLASS}>
      {title}
    </h2>
    <div className="mt-8">{children}</div>
  </section>
);

/** Vidéo courte en boucle ; avec « réduire les animations », elle reste en pause avec des contrôles. */
const DemoVideo: React.FC<{ video: NonNullable<Project['video']>; title: string }> = ({ video, title }) => {
  const reducedMotion = usePrefersReducedMotion();
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (reducedMotion) element.pause();
    else element.play().catch(() => undefined); // lecture bloquée par le navigateur : le poster reste affiché
  }, [reducedMotion]);

  return (
    <video
      ref={ref}
      src={video.src}
      poster={video.poster}
      autoPlay={!reducedMotion}
      muted
      loop
      playsInline
      controls={reducedMotion}
      preload="metadata"
      aria-label={STORY_LABELS.video(title)}
      className="block aspect-video w-full overflow-hidden rounded-2xl border border-[var(--border-color)] bg-black object-cover"
    />
  );
};

const CaseStudyStory: React.FC<{ project: Project }> = ({ project }) => {
  const study = isLegacyCaseStudy(project.caseStudy) ? undefined : project.caseStudy;
  const features = useMemo(() => project.features ?? [], [project.features]);
  const host = project.links.site ? new URL(project.links.site).host : undefined;

  // Toutes les images de la page, dans l'ordre : la visionneuse navigue entre elles
  const shots = useMemo<Shot[]>(
    () => features.flatMap((feature) => (feature.admin ? [feature.visitor, feature.admin] : [feature.visitor])),
    [features],
  );
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const openShot = (shot: Shot) => {
    const index = shots.indexOf(shot);
    if (index !== -1) setLightboxIndex(index);
  };

  const hasResult = Boolean(project.result || project.deliverables?.length || project.testimonial);
  const hasStory = Boolean(
    project.video || study || project.metrics?.length || features.length || project.challenges?.length || hasResult,
  );
  if (!hasStory) return null;

  return (
    <div className="mt-16">
      {project.video && (
        <div className="mb-16">
          <DemoVideo video={project.video} title={project.title} />
        </div>
      )}

      {study && (
        <section
          aria-label={`${STORY_LABELS.context} et ${STORY_LABELS.problems.toLowerCase()}`}
          className="grid gap-10 border-t border-[var(--border-color)] py-10 sm:py-14 lg:grid-cols-2 lg:gap-16"
        >
          <div>
            <h2 className={LABEL_CLASS}>{STORY_LABELS.context}</h2>
            <p className="mt-6 text-lg leading-relaxed text-[#c8c8c8]">{study.context}</p>
          </div>
          {study.problems.length > 0 && (
            <div>
              <h2 className={LABEL_CLASS}>{STORY_LABELS.problems}</h2>
              <ul className="mt-6 space-y-3">
                {study.problems.map((problem) => (
                  <li key={problem} className="flex gap-3 text-base leading-relaxed text-[#c8c8c8]">
                    <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-red)] ring-1 ring-[#a33]" />
                    <span>{problem}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
      )}

      {/*project.metrics && project.metrics.length > 0 && (
        <StoryBlock id="chiffres" title={STORY_LABELS.metrics}>
          <MetricsBar metrics={project.metrics} />
        </StoryBlock>
      )*/}

      {features.length > 0 && (
        <StoryBlock id="visite" title={STORY_LABELS.tour}>
          <div className="space-y-20 lg:space-y-28">
            {features.map((feature, index) => (
              <FeatureBlock
                key={feature.title}
                feature={feature}
                index={index}
                host={host}
                onOpenShot={openShot}
              />
            ))}
          </div>
          <Lightbox
            items={shots}
            index={lightboxIndex}
            onClose={() => setLightboxIndex(null)}
            onNavigate={setLightboxIndex}
          />
        </StoryBlock>
      )}

      {/*project.challenges && project.challenges.length > 0 && (
        <StoryBlock id="defis" title={STORY_LABELS.challenges}>
          <ul className="grid gap-4 sm:grid-cols-2">
            {project.challenges.map((challenge, index) => (
              <li key={challenge.title}>
                <ChallengeCard challenge={challenge} index={index} />
              </li>
            ))}
          </ul>
        </StoryBlock>
      )*/}

      {hasResult && (
        <Section id="resultat" title={STORY_LABELS.result}>
          {project.result && <p className="text-lg font-bold text-white">{project.result}</p>}

          {project.deliverables && project.deliverables.length > 0 && (
            <div className={project.result ? 'mt-8' : ''}>
              <h3 className={LABEL_CLASS}>{STORY_LABELS.deliverables}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {project.deliverables.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-[var(--border-color)] px-3 py-1 text-sm text-[#c8c8c8]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {project.testimonial && (
            <figure className="mt-8 border-l-2 border-[var(--accent-red)] pl-5">
              <blockquote className="text-lg italic leading-relaxed text-[#e5e5e5]">
                <p>« {project.testimonial.text} »</p>
              </blockquote>
              <figcaption className="mt-3 text-sm text-[var(--text-muted)]">{project.testimonial.author}</figcaption>
            </figure>
          )}
        </Section>
      )}

      {/*project.privateCode && (
        <div className="mb-10 rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] px-4 py-3">
          <PrivateCodeNote>{STORY_LABELS.privateNote}</PrivateCodeNote>
        </div>
      )*/}
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Navigation et 404                                                    */
/* ------------------------------------------------------------------ */

const BackLink: React.FC = () => (
  <Link
    to="/projets"
    className={`inline-flex items-center gap-2 rounded-sm text-sm text-[var(--text-muted)] transition-colors hover:text-white ${FOCUS_RING}`}
  >
    <ArrowIcon diagonal={false} className="h-4 w-4 rotate-180" />
    Tous les projets
  </Link>
);

const PrevNext: React.FC<{ project: Project }> = ({ project }) => {
  const index = PROJECTS.findIndex((p) => p.slug === project.slug);
  const prev = PROJECTS[index - 1];
  const next = PROJECTS[index + 1];

  const item = (target: Project, direction: 'prev' | 'next') => (
    <Link
      to={projectPath(target)}
      rel={direction}
      className={`group flex flex-col gap-2 rounded-2xl border border-[var(--border-color)] p-5 transition-colors hover:border-white ${FOCUS_RING} ${
        direction === 'next' ? 'items-end text-right sm:col-start-2' : ''
      }`}
    >
      <span className="text-xs uppercase tracking-[0.2em] text-[var(--text-muted)]">
        {direction === 'prev' ? '← Projet précédent' : 'Projet suivant →'}
      </span>
      <span className="text-lg font-bold text-[#c8c8c8] group-hover:text-white">{target.title}</span>
    </Link>
  );

  return (
    <nav aria-label="Autres projets" className="grid gap-4 border-t border-[var(--border-color)] pt-10 sm:grid-cols-2">
      {prev && item(prev, 'prev')}
      {next && item(next, 'next')}
    </nav>
  );
};

const NotFound: React.FC = () => (
  <div className="flex min-h-screen flex-col">
    <Navbar />
    <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col items-start justify-center px-6 py-24">
      <p className="text-8xl font-extrabold tracking-tighter text-[#c8c8c8] opacity-20 sm:text-9xl">404</p>
      <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#c8c8c8] sm:text-4xl">
        Ce projet n'existe pas.
      </h1>
      <p className="mt-3 max-w-md text-[var(--text-muted)]">
        Le lien est peut-être ancien ou mal copié. Tous les projets sont listés sur la page Projets.
      </p>
      <Link
        to="/projets"
        className={`mt-8 rounded-full bg-[var(--btn-light)] px-6 py-3 text-sm font-bold text-[#111] hover:bg-[var(--btn-light-hover)] ${FOCUS_RING}`}
      >
        Voir tous les projets
      </Link>
    </main>
    <Footer />
  </div>
);

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

const ProjectDetailPage: React.FC = () => {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);

  useEffect(() => {
    const previous = document.title;
    document.title = project ? `${project.title} · Projets` : 'Projet introuvable';
    return () => {
      document.title = previous;
    };
  }, [project]);

  if (!project) return <NotFound />;

  const facts: { label: string; value: React.ReactNode }[] = [
    { label: 'Rôle', value: project.role },
    { label: 'Type', value: TYPE_SHORT_LABELS[project.type] },
    ...(project.year ? [{ label: 'Année', value: project.year }] : []),
    { label: 'Stack', value: <StackBadges stack={project.stack} /> },
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <InteractiveGrid className="bg-[#111111]">
        <Navbar />

        {/* En-tête commun */}
        <header className="mx-auto w-full max-w-7xl px-6 pb-12 pt-8 lg:pt-12">
          <BackLink />

          <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-16">
            <div>
              <h1 className="mt-5 text-5xl font-extrabold leading-[0.95] tracking-tighter text-[#c8c8c8] sm:text-6xl lg:text-7xl">
                {project.title}
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-muted)]">
                {project.tagline}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <ProjectLinks links={project.links} size="md" />
                {/*project.privateCode && <PrivateCodeNote />}*/}
              </div>
            </div>

            <dl className="self-end ">
              {facts.map(({ label, value }) => (
                <div key={label} className="grid grid-cols-[6rem_minmax(0,1fr)] gap-4 py-4">
                  <dt className="text-xs uppercase tracking-[0.2em] text-[var(--text-muted)]">{label}</dt>
                  <dd className="text-sm text-[#c8c8c8]">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </header>
      </InteractiveGrid>

      <main className="mx-auto w-full max-w-7xl flex-1 px-6 pb-24">
        {/* key : la visionneuse repart de zéro à chaque changement de projet */}
        {/* <Gallery key={project.slug} project={project} />*/}

        {/* key : sélecteurs et visionneuse repartent de zéro à chaque projet */}
        <CaseStudyStory key={`story-${project.slug}`} project={project} />

        <div className="mt-16">
          {project.type === 'entreprise' && <EnterpriseContent project={project} />}
          {project.type === 'academique' && <AcademicContent project={project} />}
          {project.type === 'prototype' && <PrototypeContent project={project} />}
        </div>

        <PrevNext project={project} />

        <div className="mt-10">
          <BackLink />
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ProjectDetailPage;
