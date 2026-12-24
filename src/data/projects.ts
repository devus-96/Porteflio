import cana from '../assets/cana.png';
import aquacam from '../assets/aquacam.png';
import lafina from '../assets/lafina.png';

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

export type ProjectType = 'entreprise' | 'academique' | 'prototype';

export type ProjectStatus =
  | 'En production'
  | 'Projet client'
  | 'Projet académique'
  | 'Prototype'
  | 'En cours';

export interface ProjectLinks {
  site?: string; // lien du site en ligne
  github?: string; // uniquement si le dépôt est public
  figma?: string;
  demo?: string; // vidéo / GIF (Loom, .mp4, .gif…)
}

/** Capture d'écran affichée dans un cadre de navigateur. */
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
}

export interface FeatureBlock {
  title: string;
  summary: string;
  visitor: Shot;
  admin?: Shot;
  tech?: string[];
}

export interface Challenge {
  title: string;
  problem: string;
  solution: string;
}

/** Étude de cas détaillée (visite guidée). */
export interface CaseStudy {
  context: string;
  problems: string[];
}

/** Ancien format, encore utilisé par les projets d'entreprise sans visite guidée. */
export interface LegacyCaseStudy {
  context: string;
  problem: string;
  choices: string[];
  result: string;
}

export const isLegacyCaseStudy = (
  study: CaseStudy | LegacyCaseStudy | undefined,
): study is LegacyCaseStudy => study !== undefined && 'problem' in study;

export interface Project {
  slug: string;
  title: string;
  tagline: string; // une phrase d'impact
  type: ProjectType;
  status: ProjectStatus;
  featured: boolean; // true = affiché sur la page d'accueil
  role: string; // ce que j'ai réellement fait
  stack: string[];
  year?: string;
  cover?: string; // image de couverture
  screenshots?: string[];
  links: ProjectLinks;
  privateCode?: boolean; // true = « Code privé (projet client) »
  /** Projets d'entreprise : nouveau format (CaseStudy) ou ancien (LegacyCaseStudy) */
  caseStudy?: CaseStudy | LegacyCaseStudy;
  /** Démo vidéo courte : lecture auto, muette, en boucle */
  video?: { src: string; poster: string };
  metrics?: { value: string; label: string }[];
  features?: FeatureBlock[];
  challenges?: Challenge[];
  result?: string;
  deliverables?: string[];
  testimonial?: { text: string; author: string };
  /** Projets académiques */
  academic?: { objective: string; howToRun?: string };
  /** Prototypes */
  prototype?: { problem: string; designChoices: string[]; remaining: string[] };
}

/* ------------------------------------------------------------------ */
/* Libellés et ordre d'affichage                                       */
/* ------------------------------------------------------------------ */

export const TYPE_LABELS: Record<ProjectType, string> = {
  entreprise: "Projets d'entreprise",
  academique: 'Projets académiques',
  prototype: 'Prototypes (Figma)',
};

/** Libellé court, utilisé sur les cartes (« ENTREPRISE · 2025 »). */
export const TYPE_SHORT_LABELS: Record<ProjectType, string> = {
  entreprise: 'Entreprise',
  academique: 'Académique',
  prototype: 'Prototype',
};

/** Ordre du filtre « Tous » : entreprise, puis académique, puis prototype. */
export const TYPE_ORDER: ProjectType[] = ['entreprise', 'academique', 'prototype'];

export const isProjectType = (value: string | null): value is ProjectType =>
  value !== null && (TYPE_ORDER as string[]).includes(value);

/* ------------------------------------------------------------------ */
/* Données : ajouter un projet = ajouter une entrée ici, rien d'autre  */
/* ------------------------------------------------------------------ */

const PROJECTS_DATA: Project[] = [
  {
    slug: 'cana',
    title: 'Cana',
    tagline:
      "Une plateforme qui centralise réservations, membres et événements d'une communauté missionnaire chrétienne.",
    type: 'entreprise',
    status: 'En production',
    featured: true,
    role: 'Développeur full-stack : conception, API, interface et mise en production.',
    stack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'laravel', 'Tailwind CSS'],
    year: '2025',
    cover: cana,
    screenshots: [cana],
    links: {
      site: 'https://cana.symphonisocial.com/',
    },
    privateCode: true,
    video: {
      src: '/projects/cana/demo.mp4',
      poster: '/projects/cana/demo-poster.webp',
    },
    caseStudy: {
      context:
        'La Communauté Missionnaire CANA est une communauté catholique née en 1982, implantée dans plusieurs pays, avec plusieurs états de vie et de nombreuses activités.',
      problems: [
        'Aucun site web centralisé',
        'Réservations des retraites gérées manuellement',
        'Aucun espace pour diffuser enseignements et médias',
        'Peu de visibilité auprès du public et des membres',
      ],
    },
    // [À CONFIRMER] valeurs des chiffres clés
    metrics: [
      { value: '10', label: 'états de vie avec page dédiée' },
      { value: '3', label: 'rôles utilisateurs' },
      { value: '2', label: 'moyens de paiement mobile (MTN MoMo, Orange Money)' },
      { value: '2 Mois', label: 'délai de livraison' },
    ],
    features: [
      {
        title: "Réservation d'événements et paiement mobile",
        summary:
          "Le visiteur réserve sa place à une retraite ou à un événement et paie par Mobile Money. L'équipe suit les réservations depuis le tableau de bord.",
        tech: ['TCPDF', 'Mobile Money'],
        visitor: {
          src: '/projects/cana/visitor-evenements.webp',
          alt: "Page publique des événements de Cana, avec la liste des retraites et le bouton de réservation",
          title: 'Ticket après paiement',
          caption: 'Un ticket PDF est généré automatiquement une fois le paiement confirmé.',
          path: '/events',
          width: 1600,
          height: 3414,
        },
        admin: {
          src: '/projects/cana/admin-reservations.webp',
          alt: 'Tableau des réservations dans le tableau de bord administrateur de Cana',
          title: 'Suivi des réservations',
          caption: "L'administrateur consulte et suit toutes les réservations par événement.",
          path: '/admin/reservations',
          width: 1600,
          height: 1131,
        },
      },
      {
        title: 'Dons et collecte de fonds par projet',
        summary:
          'Chaque projet de la communauté a sa propre collecte. Le visiteur voit où en est le financement ; l’administrateur suit les dons et gère les retraits.',
        visitor: {
          src: '/projects/cana/visitor-projets.webp',
          alt: 'Page publique des projets de Cana, chaque projet avec sa barre de progression de collecte',
          title: 'Progression par projet',
          caption: 'Une barre de progression montre l’avancement de chaque collecte.',
          path: '/projets',
          width: 1600,
          height: 2246,
        },
        admin: {
          src: '/projects/cana/admin-dons.webp',
          alt: 'Statistiques des dons dans le tableau de bord administrateur de Cana',
          title: 'Statistiques et retraits',
          caption: "L'administrateur suit les montants collectés et gère les retraits.",
          path: '/admin/donations',
          width: 1600,
          height: 1131,
        },
      },
      {
        title: 'Boutique en ligne',
        summary:
          'Une boutique publique pour les articles de la communauté, adossée à une gestion de catalogue et de stocks côté administration.',
        visitor: {
          src: '/projects/cana/visitor-boutique.webp',
          alt: 'Catalogue public de la boutique en ligne de Cana',
          title: 'Catalogue public',
          caption: 'Les visiteurs parcourent les articles disponibles.',
          path: '/ecommerce/products',
          width: 1600,
          height: 2046,
        },
        admin: {
          src: '/projects/cana/admin-catalogue.webp',
          alt: 'Gestion du catalogue de la boutique dans le tableau de bord administrateur de Cana',
          title: 'Stocks et montants',
          caption: "L'administrateur gère les stocks et suit les montants collectés.",
          path: '/admin/ecommerce/products',
          width: 1600,
          height: 1131,
        },
      },
      {
        title: 'Médiathèque et formations',
        summary:
          'Enseignements, vidéos et audios réunis au même endroit, avec des contenus mis à la une. L’administrateur publie les nouveaux médias.',
        visitor: {
          src: '/projects/cana/visitor-formation.webp',
          alt: "Page d'une formation de Cana avec ses contenus vidéo et audio",
          title: 'Contenus à la une',
          caption: 'Vidéos et audios regroupés par formation, avec les contenus mis en avant.',
          path: '/formations/cycle-probatoire-1',
          width: 1600,
          height: 2985,
        },
        admin: {
          src: '/projects/cana/admin-media.webp',
          alt: 'Gestion des médias dans le tableau de bord administrateur de Cana',
          title: 'Ajout de médias',
          caption: "L'administrateur ajoute et organise les médias.",
          path: '/admin/media',
          width: 1600,
          height: 1358,
        },
      },
      {
        title: 'États de vie',
        summary:
          'Chaque état de vie de la communauté dispose de sa page. Le tableau de bord adapte les accès selon le rôle de chacun.',
        visitor: {
          src: '/projects/cana/visitor-etats-de-vie.webp',
          alt: 'Page publique présentant les états de vie de la communauté Cana',
          title: 'Une page par groupe',
          caption: 'Chaque état de vie est présenté sur sa propre page.',
          path: '/state_of_live',
          width: 1600,
          height: 1785,
        },
        admin: {
          src: '/projects/cana/admin-dashboard.webp',
          alt: "Vue d'ensemble du tableau de bord administrateur de Cana",
          title: 'Gestion par rôle',
          caption: 'Le tableau de bord donne à chaque rôle les accès qui le concernent.',
          path: '/admin/dashboard',
          width: 1600,
          height: 1539,
        },
      },
      {
        title: 'Actualités',
        summary:
          'Un fil d’actualités pour informer membres et public : articles épinglés, classement par catégorie et recherche.',
        visitor: {
          src: '/projects/cana/visitor-actualites.webp',
          alt: "Page des actualités de Cana avec les articles épinglés, les catégories et la recherche",
          title: 'Articles épinglés',
          caption: 'Articles épinglés, catégories et recherche pour retrouver une information.',
          path: '/actualities',
          width: 1600,
          height: 2995,
        },
      },
    ],
    // [À CONFIRMER] défis et solutions
    challenges: [
      {
        title: 'Éviter les réservations en double',
        problem: 'Un même utilisateur pouvait réserver plusieurs fois.',
        solution: 'Identification par empreinte du navigateur côté serveur.',
      },
      {
        title: 'Reçus et tickets PDF',
        problem: 'Fournir un justificatif officiel après paiement.',
        solution: 'Génération automatique avec TCPDF.',
      },
      {
        title: 'Filtrer des contenus de types différents',
        problem: 'Articles, vidéos et audios dans une même liste.',
        solution: 'Filtre « Tous » avec pagination manuelle.',
      },
      {
        title: 'Plusieurs rôles',
        problem: "Administrateur, responsables d'état de vie et visiteurs.",
        solution: 'Permissions par rôle dans le tableau de bord.',
      },
    ],
    result: "La Communauté CANA dispose d'une plateforme unique pour informer, rassembler et gérer ses activités.",
    deliverables: [
      'Site public',
      'Tableau de bord administrateur',
      'Reçu de livraison',
      'Manuel de livraison',
    ],
  },
  {
    slug: 'lafina',
    title: 'Lafina',
    tagline:
      '[À REMPLACER] Une fintech qui rend le crédit et l’épargne accessibles aux agriculteurs camerounais.',
    type: 'entreprise',
    status: 'Projet client',
    featured: true,
    role: '[À REMPLACER] Développeur front-end : site vitrine et intégration du parcours d’inscription.',
    stack: ['React', 'TypeScript', 'Tailwind CSS'],
    year: '2025',
    cover: lafina,
    screenshots: [lafina],
    links: {
      site: 'https://example.com', // [À REMPLACER]
    },
    privateCode: true,
    caseStudy: {
      context:
        '[À REMPLACER] Lafina propose un coupon numérique (ABBIA) et un portefeuille (XFA) aux agriculteurs et coopératives.',
      problem:
        '[À REMPLACER] Expliquer un produit financier nouveau à un public peu familier du numérique.',
      choices: [
        '[À REMPLACER] Pages légères et rapides pour les connexions mobiles lentes.',
        '[À REMPLACER] Parcours guidé en trois étapes plutôt qu’un long formulaire.',
      ],
      result: '[À REMPLACER] Hausse de X % des inscriptions après la refonte.',
    },
  },
  {
    slug: 'aquacam',
    title: 'Aquacam',
    tagline:
      "[À REMPLACER] La plateforme digitale qui connecte les acteurs de l'aquaculture au Cameroun.",
    type: 'entreprise',
    status: 'En cours',
    featured: false,
    role: '[À REMPLACER] Développeur full-stack : back-office d’administration et marketplace.',
    stack: ['React', 'Node.js', 'MongoDB'],
    year: '2026',
    cover: aquacam,
    screenshots: [aquacam],
    links: {},
    privateCode: true,
    caseStudy: {
      context:
        '[À REMPLACER] Les pisciculteurs vendent leurs alevins et leur production surtout par le bouche-à-oreille.',
      problem: '[À REMPLACER] Pas de point de rencontre fiable entre l’offre et la demande.',
      choices: [
        '[À REMPLACER] Marketplace avec demandes publiées et notifications.',
        '[À REMPLACER] Back-office pour modérer annonces et utilisateurs.',
      ],
      result: '[À REMPLACER] Version bêta utilisée par X acteurs du secteur.',
    },
  },
  {
    slug: 'projet-academique',
    title: '[À REMPLACER] Projet académique',
    tagline: '[À REMPLACER] Une phrase qui résume ce que le projet démontre.',
    type: 'academique',
    status: 'Projet académique',
    featured: false,
    role: '[À REMPLACER] Chef de projet et développeur back-end dans une équipe de 4.',
    stack: ['Python', 'FastAPI', 'Docker'],
    year: '2024',
    links: {
      github: 'https://github.com/', // [À REMPLACER] dépôt public
      demo: 'https://www.loom.com/share/', // [À REMPLACER] vidéo de démo
    },
    academic: {
      objective:
        '[À REMPLACER] Objectif pédagogique du projet et compétences évaluées.',
      howToRun: `# [À REMPLACER]
git clone https://github.com/<utilisateur>/<depot>.git
cd <depot>
docker compose up --build`,
    },
  },
  {
    slug: 'prototype-figma',
    title: '[À REMPLACER] Prototype',
    tagline: '[À REMPLACER] Le problème que ce prototype cherche à résoudre, en une phrase.',
    type: 'prototype',
    status: 'Prototype',
    featured: false,
    role: '[À REMPLACER] UX/UI : recherche, wireframes et prototype interactif.',
    stack: ['Figma'],
    year: '2025',
    links: {
      figma: 'https://www.figma.com/', // [À REMPLACER] lien de partage du fichier
    },
    prototype: {
      problem: '[À REMPLACER] Problème visé et utilisateurs concernés.',
      designChoices: [
        '[À REMPLACER] Navigation par onglets pour les actions fréquentes.',
        '[À REMPLACER] Contrastes renforcés pour une lecture en extérieur.',
      ],
      remaining: [
        '[À REMPLACER] Tests utilisateurs sur le parcours de paiement.',
        '[À REMPLACER] Version tablette.',
        '[À REMPLACER] Passage au développement.',
      ],
    },
  },
];

/* ------------------------------------------------------------------ */
/* Sélecteurs                                                          */
/* ------------------------------------------------------------------ */

/** Tous les projets, dans l'ordre du filtre « Tous » (l'ordre du fichier est conservé dans chaque type). */
export const PROJECTS: Project[] = TYPE_ORDER.flatMap((type) =>
  PROJECTS_DATA.filter((project) => project.type === type),
);

/** Projets de la page d'accueil : entreprise + featured, 4 au maximum. */
export const FEATURED_PROJECTS: Project[] = PROJECTS.filter(
  (project) => project.featured && project.type === 'entreprise',
).slice(0, 4);

/** Toutes les technologies, sans doublon, triées par nombre de projets puis par nom. */
export const ALL_STACKS: string[] = (() => {
  const counts = new Map<string, number>();
  PROJECTS.forEach((project) =>
    project.stack.forEach((tech) => counts.set(tech, (counts.get(tech) ?? 0) + 1)),
  );
  return [...counts.keys()].sort(
    (a, b) => (counts.get(b) ?? 0) - (counts.get(a) ?? 0) || a.localeCompare(b, 'fr'),
  );
})();

export const getProjectBySlug = (slug: string | undefined): Project | undefined =>
  PROJECTS.find((project) => project.slug === slug);

export const projectPath = (project: Pick<Project, 'slug'>) => `/projets/${project.slug}`;
