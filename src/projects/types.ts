import type { ComponentType } from 'react';

/* ------------------------------------------------------------------ */
/* Types des fichiers de données de projet                             */
/* Un projet = un dossier ./<slug>/ dont `data` exporte un Project      */
/* ------------------------------------------------------------------ */

export type ProjectType = 'entreprise' | 'academique' | 'prototype';

export type ProjectStatus =
  | 'En production'
  | 'Projet client'
  | 'Projet académique'
  | 'Prototype'
  | 'En cours de développement';

/** Avancement d'une fonctionnalité, pour les projets non terminés. */
export type ProgressState = 'Terminé' | 'En cours' | 'Prévu';

export interface ProjectLinks {
  site?: string; // lien du site en ligne
  github?: string; // uniquement si le dépôt est public
  figma?: string;
  demo?: string; // vidéo / GIF (Loom, .mp4, .gif…)
}

/** Capture d'écran d'une fonctionnalité. */
export interface Shot {
  src: string;
  alt: string;
  caption: string; // phrase de légende
  /** Titre court de la légende (affiché en gras avant la phrase). */
  title?: string;
  /** Chemin affiché dans la fausse barre d'URL (ex. « /admin/reservations »). */
  path?: string;
  /** Dimensions réelles du fichier : évitent les sauts de mise en page. */
  width: number;
  height: number;
  /**
   * Cadrage de la vignette (valeur CSS `object-position`), pour montrer l'essentiel.
   * Par défaut : haut de la capture. La visionneuse affiche toujours l'image entière.
   */
  focus?: string;
}

/** Fonctionnalité de la section « Solution ». L'ordre du tableau = de la plus forte à la moins forte. */
export interface FeatureBlock {
  title: string;
  /** Une phrase : ce que ça change pour l'utilisateur. */
  summary: string;
  visitor: Shot;
  /** Vue administrateur : le bouton Visiteur / Admin n'apparaît que si elle existe. */
  admin?: Shot;
  tech?: string[];
}

/** Ancien format, encore lu par ChallengeCard. */
export interface Challenge {
  title: string;
  problem: string;
  solution: string;
}

/** Média principal : vidéo muette en boucle, et image fixe (poster et repli). */
export interface ProjectMedia {
  video?: { src: string; width: number; height: number };
  /** Sert de poster à la vidéo, et d'image de repli si elle ne charge pas. */
  poster: { src: string; alt: string; width: number; height: number };
  /** Légende facultative sous le média. */
  caption?: string;
}

export interface ProjectContext {
  /** Qui est le client, ce qu'il fait. */
  client: string;
  /** Trois ou quatre points courts. */
  problems: string[];
}

export interface ProjectTechnical {
  /** L'architecture en deux ou trois phrases. */
  architecture: string;
  /** Stack complète par groupe ; à défaut, `project.stack` est affichée. */
  stack?: { group: string; items: string[] }[];
  /** Un choix technique difficile, et sa raison. */
  decision?: { title: string; choice: string; reason: string };
  /** Petit schéma en étapes (HTML et CSS uniquement). */
  diagram?: { caption: string; steps: { label: string; detail?: string }[] };
}

export interface ProjectResult {
  /** Phrase d'accroche : ce qui a changé concrètement. */
  headline: string;
  /** Deux ou trois phrases de détail. */
  details?: string;
  /** Chiffre réel. Si `value` est vide, la ligne ne s'affiche pas. */
  metric?: { value: string; label: string };
  deliverables?: string[];
}

/* ------------------------------------------------------------------ */
/* Page de détail en blocs                                             */
/* ------------------------------------------------------------------ */

export type Block =
  | { type: 'text'; title?: string; body: string }
  | { type: 'list'; intro?: string; items: string[] }
  | { type: 'stats'; items: { value: string; label: string }[]; note?: string }
  | { type: 'features'; title?: string; items: { title: string; text?: string }[] }
  | { type: 'media'; shots: Shot[] }
  /** Deux ou trois écrans de téléphone côte à côte (défilement horizontal sur mobile). */
  | { type: 'screens'; shots: Shot[] }
  /** Schéma montré en entier ; largeurs d'affichage en pixels. */
  | {
      type: 'diagram';
      src: string;
      alt: string;
      title: string;
      caption: string;
      width: number;
      height: number;
      /** En dessous, le schéma défile horizontalement. */
      minWidth: number;
      maxWidth?: number;
    }
  /** Tableau d'avancement : une fonctionnalité, un état. */
  | { type: 'progress'; label: string; items: { title: string; state: ProgressState }[] }
  | { type: 'stack'; title: string; groups: { group: string; items: string[] }[] }
  | { type: 'callout'; title: string; body: string; details?: { label: string; text: string }[] }
  /** Composant propre à un seul projet, rangé dans son dossier. */
  | { type: 'custom'; component: ComponentType };

export type BlockOf<T extends Block['type']> = Extract<Block, { type: T }>;

export interface Section {
  /** Ancre de la section (#id). */
  id: string;
  /** Libellé court, affiché dans le sommaire. */
  title: string;
  /** Titre affiché dans la page, s'il diffère du sommaire. */
  heading?: string;
  blocks: Block[];
}

export interface ProjectLinkCard {
  href: string;
  label: string;
  description: string;
  thumbnail: string;
}

export interface Project {
  slug: string;
  /** Position dans la liste des projets (croissant), à l'intérieur de chaque type. */
  order: number;
  title: string;
  tagline: string; // une phrase qui dit ce que c'est
  type: ProjectType;
  status: ProjectStatus;
  featured: boolean; // true = affiché sur la page d'accueil
  role: string; // ce que j'ai réellement fait
  stack: string[];
  year?: string;
  cover?: string; // image de couverture (cartes)
  frame?: string; // maquette recadrée au ras de l'appareil (défilement de la page d'accueil)
  links: ProjectLinks;
  privateCode?: boolean; // true = note « code privé » en pied de page
  media?: ProjectMedia;

  /** Page en blocs : si `sections` existe, ProjectLayout l'affiche. */
  sections?: Section[];
  intro?: string;
  period?: string;
  linkCard?: ProjectLinkCard;
  /** Badge au-dessus du titre (ex. « Projet académique, niveau 1 »). */
  badge?: string;
  /** Photo de l'équipe, affichée dans l'en-tête. */
  team?: { src: string; alt: string; caption: string; width: number; height: number };
  /** Liens en boutons sous l'en-tête, quand il y en a plusieurs (ex. un dépôt par version). */
  buttons?: { label: string; href: string }[];

  /** Ancien gabarit (ClassicProjectLayout), pour les projets sans `sections`. */
  context?: ProjectContext;
  features?: FeatureBlock[];
  technical?: ProjectTechnical;
  result?: ProjectResult;
  testimonial?: { text: string; author: string };
  /** Projets académiques */
  academic?: { objective: string; howToRun?: string };
  /** Prototypes */
  prototype?: { problem: string; designChoices: string[]; remaining: string[] };
}
