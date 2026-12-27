import React, { useMemo, useState } from 'react';
import Navbar, { NAVBAR_LABELS_FR } from '../Navbar';
import Footer, { FOOTER_LABELS_FR } from '../Footer';
import { InteractiveGrid } from '../interactive-grid';
import { ArrowIcon, FOCUS_RING, ProjectLinks, StackBadges } from '../ProjectMeta';
import {
  type FeatureBlock as FeatureData,
  type Project,
  type ProjectContext,
  type ProjectResult,
  type ProjectTechnical,
  type Shot,
} from '../../projects';
import FeatureBlock from './FeatureBlock';
import FeatureCard from './FeatureCard';
import BackLink from './BackLink';
import HeroMedia from './HeroMedia';
import Lightbox from './Lightbox';
import NextProject from './NextProject';
import { BODY, HEADING, LABEL } from './styles';

/*
 * Gabarit des projets sans `sections`. Tout vient du fichier de données du projet
 * (src/projects/<slug>/data.ts) ; chaque bloc absent des données est masqué.
 *
 * Lecture rapide : l'en-tête + le média, puis le Résultat, racontent l'histoire à eux seuls.
 * Contexte, Solution et Technique servent aux curieux.
 */

/* ------------------------------------------------------------------ */
/* Textes de l'interface                                               */
/* ------------------------------------------------------------------ */

const T = {
  jumpToResult: 'Aller au résultat',
  role: 'Rôle',
  year: 'Année',
  stack: 'Stack',
  context: 'Contexte',
  problem: 'Problème',
  solution: 'Solution',
  otherFeatures: 'Autres fonctionnalités',
  technical: 'Technique',
  architecture: 'Architecture',
  fullStack: 'Stack complète',
  decision: 'Choix technique',
  why: 'Pourquoi',
  result: 'Résultat',
  deliverables: 'Livrables',
  objective: 'Objectif',
  demo: 'Démo',
  sourceCode: 'Code source',
  publicRepo: 'Le dépôt est public : vous pouvez lire le code et l’exécuter.',
  howToRun: 'Lancer le projet',
  targetProblem: 'Problème visé',
  figma: 'Maquette Figma',
  designChoices: 'Choix de conception',
  remaining: 'Ce qui reste à faire',
} as const;

/** Nombre de fonctionnalités affichées en grand quand il y en a plus de 4. */
const MAX_FULL_FEATURES = 4;
const STRONG_FEATURES = 3;

/* ------------------------------------------------------------------ */
/* Briques de mise en page                                             */
/* ------------------------------------------------------------------ */

/** Bloc pleine largeur, séparé par un filet. */
const Block: React.FC<{ id: string; title: string; children: React.ReactNode; className?: string }> = ({
  id,
  title,
  children,
  className = '',
}) => (
  <section aria-labelledby={id} className={`scroll-mt-8 border-t border-[var(--project-border)] py-12 md:py-16 ${className}`}>
    <h2 id={id} className={LABEL}>
      {title}
    </h2>
    <div className="mt-8">{children}</div>
  </section>
);

const BulletList: React.FC<{ items: string[] }> = ({ items }) => (
  <ul className="space-y-3">
    {items.map((item) => (
      <li key={item} className={`flex gap-3 ${BODY}`}>
        <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--project-label)]" />
        <span>{item}</span>
      </li>
    ))}
  </ul>
);

const NumberedList: React.FC<{ items: string[] }> = ({ items }) => (
  <ol className="space-y-4">
    {items.map((item, index) => (
      <li key={item} className={`flex gap-4 ${BODY}`}>
        <span aria-hidden="true" className="text-sm font-bold tabular-nums text-[var(--project-label)]">
          {String(index + 1).padStart(2, '0')}
        </span>
        <span>{item}</span>
      </li>
    ))}
  </ol>
);

/* ------------------------------------------------------------------ */
/* 1. En-tête                                                          */
/* ------------------------------------------------------------------ */

const ProjectHeader: React.FC<{ project: Project }> = ({ project }) => {
  const facts: { label: string; value: React.ReactNode }[] = [
    { label: T.role, value: project.role },
    ...(project.year ? [{ label: T.year, value: project.year }] : []),
    { label: T.stack, value: <StackBadges stack={project.stack} label={T.stack} /> },
  ];

  return (
    <header className="mx-auto w-full max-w-7xl px-6 pb-12 pt-8 md:pt-12">
      <BackLink />

      <div className="mt-10 grid gap-10 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] md:gap-16">
        <div>
          <h1 className={`text-5xl font-extrabold leading-[0.95] tracking-tighter sm:text-6xl lg:text-7xl ${HEADING}`}>
            {project.title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[var(--project-body)]">{project.tagline}</p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <ProjectLinks links={project.links} size="md" />
            {project.result && (
              <a
                href="#resultat"
                className={`inline-flex items-center gap-1.5 rounded-sm text-sm text-[var(--project-body)] underline-offset-4 hover:text-[var(--project-heading)] hover:underline ${FOCUS_RING}`}
              >
                {T.jumpToResult}
                <ArrowIcon diagonal={false} className="h-3.5 w-3.5 rotate-90" />
              </a>
            )}
          </div>
        </div>

        <dl className="self-end divide-y divide-[var(--project-border)] border-y border-[var(--project-border)]">
          {facts.map(({ label, value }) => (
            <div key={label} className="grid grid-cols-[5rem_minmax(0,1fr)] gap-4 py-4">
              <dt className={LABEL}>{label}</dt>
              <dd className="text-sm leading-relaxed text-[var(--project-body)]">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </header>
  );
};

/* ------------------------------------------------------------------ */
/* 3. Contexte et problème                                             */
/* ------------------------------------------------------------------ */

const ContextBlock: React.FC<{ context: ProjectContext }> = ({ context }) => (
  <section
    aria-label={`${T.context} et ${T.problem.toLowerCase()}`}
    className="grid gap-10 border-t border-[var(--project-border)] py-12 md:grid-cols-2 md:gap-16 md:py-16"
  >
    <div>
      <h2 className={LABEL}>{T.context}</h2>
      <p className={`mt-6 text-lg leading-relaxed text-[var(--project-body)]`}>{context.client}</p>
    </div>
    {context.problems.length > 0 && (
      <div>
        <h2 className={LABEL}>{T.problem}</h2>
        <div className="mt-6">
          <BulletList items={context.problems} />
        </div>
      </div>
    )}
  </section>
);

/* ------------------------------------------------------------------ */
/* 4. Solution : 4 fonctionnalités en grand au maximum                 */
/* ------------------------------------------------------------------ */

const SolutionBlock: React.FC<{ project: Project; features: FeatureData[] }> = ({ project, features }) => {
  const host = project.links.site ? new URL(project.links.site).host : undefined;

  // Plus de 4 : les 3 plus fortes en grand, les autres en cartes compactes
  const [main, compact] =
    features.length > MAX_FULL_FEATURES
      ? [features.slice(0, STRONG_FEATURES), features.slice(STRONG_FEATURES)]
      : [features, []];

  // Toutes les captures, dans l'ordre de la page : la visionneuse navigue entre elles
  const shots = useMemo<Shot[]>(
    () => features.flatMap((feature) => (feature.admin ? [feature.visitor, feature.admin] : [feature.visitor])),
    [features],
  );
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const openShot = (shot: Shot) => {
    const index = shots.indexOf(shot);
    if (index !== -1) setLightboxIndex(index);
  };

  return (
    <Block id="solution" title={T.solution}>
      <div className="space-y-20 md:space-y-28">
        {main.map((feature, index) => (
          <FeatureBlock key={feature.title} feature={feature} index={index} host={host} onOpenShot={openShot} />
        ))}
      </div>

      {compact.length > 0 && (
        <div className="mt-20 md:mt-28">
          <h3 className={LABEL}>{T.otherFeatures}</h3>
          <ul className="mt-6 grid gap-6 md:grid-cols-3">
            {compact.map((feature) => (
              <li key={feature.title}>
                <FeatureCard feature={feature} onOpenShot={openShot} />
              </li>
            ))}
          </ul>
        </div>
      )}

      <Lightbox
        items={shots}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </Block>
  );
};

/* ------------------------------------------------------------------ */
/* 5. Bloc technique                                                   */
/* ------------------------------------------------------------------ */

/** Schéma en étapes, en HTML et CSS : ligne sur grand écran, colonne sur mobile. */
const Diagram: React.FC<{ diagram: NonNullable<ProjectTechnical['diagram']> }> = ({ diagram }) => (
  <figure className="mt-8">
    <ol className="flex flex-col gap-2 md:flex-row md:items-stretch">
      {diagram.steps.map((step, index) => (
        <li key={step.label} className="flex flex-col items-center gap-2 md:flex-1 md:flex-row">
          <div className="w-full flex-1 rounded-xl border border-[var(--project-border)] bg-[var(--bg-surface)] px-3 py-3 text-center">
            <p className={`text-sm font-bold ${HEADING}`}>{step.label}</p>
            {step.detail && <p className="mt-1 text-xs leading-snug text-[var(--project-label)]">{step.detail}</p>}
          </div>
          {index < diagram.steps.length - 1 && (
            <ArrowIcon diagonal={false} className="h-4 w-4 shrink-0 rotate-90 text-[var(--project-label)] md:rotate-0" />
          )}
        </li>
      ))}
    </ol>
    <figcaption className="mt-3 text-xs text-[var(--project-label)]">{diagram.caption}</figcaption>
  </figure>
);

const TechnicalBlock: React.FC<{ technical: ProjectTechnical; stack: string[] }> = ({ technical, stack }) => {
  const groups = technical.stack ?? [{ group: T.stack, items: stack }];
  return (
    <Block id="technique" title={T.technical}>
      <div className="grid gap-12 md:grid-cols-2 md:gap-16">
        <div>
          <h3 className={`text-xl font-bold ${HEADING}`}>{T.architecture}</h3>
          <p className={`mt-4 ${BODY}`}>{technical.architecture}</p>
          {technical.diagram && <Diagram diagram={technical.diagram} />}
        </div>

        <div className="space-y-10">
          <div>
            <h3 className={`text-xl font-bold ${HEADING}`}>{T.fullStack}</h3>
            <dl className="mt-4 space-y-4">
              {groups.map(({ group, items }) => (
                <div key={group} className="grid gap-2 sm:grid-cols-[6rem_minmax(0,1fr)] sm:gap-4">
                  <dt className={`${LABEL} sm:pt-1`}>{group}</dt>
                  <dd>
                    <StackBadges stack={items} label={group} />
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {technical.decision && (
            <article className="rounded-2xl border border-[var(--project-border)] bg-[var(--bg-surface)] p-6">
              <p className={LABEL}>{T.decision}</p>
              <h3 className={`mt-3 text-lg font-bold ${HEADING}`}>{technical.decision.title}</h3>
              <p className={`mt-3 ${BODY}`}>{technical.decision.choice}</p>
              <p className={`mt-4 border-t border-[var(--project-border)] pt-4 ${BODY}`}>
                <span className={`font-bold ${HEADING}`}>{T.why} : </span>
                {technical.decision.reason}
              </p>
            </article>
          )}
        </div>
      </div>
    </Block>
  );
};

/* ------------------------------------------------------------------ */
/* Blocs propres aux projets académiques et aux prototypes             */
/* ------------------------------------------------------------------ */

/** Démo : Loom intégré, vidéo, GIF, ou simple lien selon l'URL. */
const DemoMedia: React.FC<{ url: string; title: string }> = ({ url, title }) => {
  const frame = 'aspect-video w-full overflow-hidden rounded-2xl border border-[var(--project-border)] bg-black';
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
    return <video src={url} controls muted playsInline preload="metadata" className={`${frame} object-cover`} aria-label={`Démo vidéo du projet ${title}`} />;
  }
  if (/\.gif(\?.*)?$/i.test(url)) {
    return <img src={url} alt={`Démo animée du projet ${title}`} loading="lazy" className={`${frame} object-contain`} />;
  }
  return <ProjectLinks links={{ demo: url }} size="md" />;
};

const AcademicBlocks: React.FC<{ project: Project }> = ({ project }) => {
  const academic = project.academic;
  if (!academic) return null;
  return (
    <>
      <Block id="objectif" title={T.objective}>
        <p className={BODY}>{academic.objective}</p>
      </Block>
      {project.links.demo && (
        <Block id="demo" title={T.demo}>
          <DemoMedia url={project.links.demo} title={project.title} />
        </Block>
      )}
      {project.links.github && (
        <Block id="code" title={T.sourceCode}>
          <p className={`mb-4 ${BODY}`}>{T.publicRepo}</p>
          <ProjectLinks links={{ github: project.links.github }} size="md" />
        </Block>
      )}
      {academic.howToRun && (
        <Block id="lancer" title={T.howToRun}>
          <pre className="overflow-x-auto rounded-xl border border-[var(--project-border)] bg-[var(--bg-surface)] p-4 text-sm leading-relaxed text-[var(--project-heading)]">
            <code>{academic.howToRun}</code>
          </pre>
        </Block>
      )}
    </>
  );
};

const PrototypeBlocks: React.FC<{ project: Project }> = ({ project }) => {
  const prototype = project.prototype;
  if (!prototype) return null;
  return (
    <>
      <Block id="probleme" title={T.targetProblem}>
        <p className={BODY}>{prototype.problem}</p>
      </Block>
      {project.links.figma && (
        <Block id="maquette" title={T.figma}>
          <iframe
            src={`https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(project.links.figma)}`}
            title={`Maquette Figma du projet ${project.title}`}
            allowFullScreen
            loading="lazy"
            className="aspect-[4/3] w-full rounded-2xl border border-[var(--project-border)] bg-[var(--bg-surface)] sm:aspect-video"
          />
        </Block>
      )}
      <Block id="conception" title={T.designChoices}>
        <NumberedList items={prototype.designChoices} />
      </Block>
      <Block id="reste" title={T.remaining}>
        <BulletList items={prototype.remaining} />
      </Block>
    </>
  );
};

/* ------------------------------------------------------------------ */
/* 6. Résultat                                                         */
/* ------------------------------------------------------------------ */

const ResultBlock: React.FC<{ result: ProjectResult; testimonial?: Project['testimonial'] }> = ({
  result,
  testimonial,
}) => {
  const metricValue = result.metric?.value.trim();
  return (
    <Block id="resultat" title={T.result}>
      <div className="rounded-2xl border border-[var(--project-border)] bg-[var(--bg-surface)] p-6 sm:p-10">
        <p className={`max-w-4xl text-2xl font-extrabold leading-snug tracking-tight sm:text-3xl ${HEADING}`}>
          {result.headline}
        </p>
        {result.details && <p className={`mt-6 max-w-3xl ${BODY}`}>{result.details}</p>}

        {metricValue && result.metric && (
          <p className="mt-8 flex flex-wrap items-baseline gap-x-3 gap-y-1 border-t border-[var(--project-border)] pt-6">
            <span className={`text-4xl font-extrabold tabular-nums tracking-tighter sm:text-5xl ${HEADING}`}>
              {metricValue}
            </span>
            <span className="text-base text-[var(--project-body)]">{result.metric.label}</span>
          </p>
        )}

        {result.deliverables && result.deliverables.length > 0 && (
          <div className="mt-8">
            <h3 className={LABEL}>{T.deliverables}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {result.deliverables.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-[var(--project-border)] px-3 py-1 text-sm text-[var(--project-body)]"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        )}

        {testimonial && (
          <figure className="mt-8 border-l-2 border-[var(--project-border)] pl-5">
            <blockquote className={`text-lg italic leading-relaxed ${HEADING}`}>
              <p>« {testimonial.text} »</p>
            </blockquote>
            <figcaption className="mt-3 text-sm text-[var(--project-label)]">{testimonial.author}</figcaption>
          </figure>
        )}
      </div>
    </Block>
  );
};

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

const ClassicProjectLayout: React.FC<{ project: Project }> = ({ project }) => {
  const features = project.features ?? [];

  return (
    <div className="project-page flex min-h-screen flex-col" lang="fr">
      <InteractiveGrid className="bg-[#111111]">
        <Navbar labels={NAVBAR_LABELS_FR} />
        {/* 1. En-tête */}
        <ProjectHeader project={project} />
      </InteractiveGrid>

      <main className="mx-auto w-full max-w-7xl flex-1 px-6 pb-16">
        {/* 2. Média principal */}
        {project.media && (
          <div className="mb-12 md:mb-16">
            <HeroMedia media={project.media} title={project.title} />
          </div>
        )}

        {/* 3 à 5 : pour les curieux */}
        {project.context && <ContextBlock context={project.context} />}
        {features.length > 0 && <SolutionBlock project={project} features={features} />}
        {project.technical && <TechnicalBlock technical={project.technical} stack={project.stack} />}
        {project.type === 'academique' && <AcademicBlocks project={project} />}
        {project.type === 'prototype' && <PrototypeBlocks project={project} />}

        {/* 6. Résultat */}
        {project.result && <ResultBlock result={project.result} testimonial={project.testimonial} />}

        {/* 7. Pied de page de projet */}
        <NextProject project={project} />
      </main>

      <Footer labels={FOOTER_LABELS_FR} showCta={false} />
    </div>
  );
};

export default ClassicProjectLayout;
