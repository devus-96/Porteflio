import type { Project } from '../types';
import cover from '../../assets/projet/symphoni.png';
import frame from '../../assets/projet/frame/symphoni.webp';

/*
 * Captures tirées de src/assets/symphoni/, réduites à 1600 px de large en WebP
 * dans public/projects/symphoni-social/.
 */

const ASSETS = '/projects/symphoni-social';

export const symphoniSocial: Project = {
  slug: 'symphoni-social',
  order: 40,
  title: 'Symphoni Social',
  tagline:
    'Le site de l’agence digitale Symphoni Social : services, études de cas et prise de contact, en Web Components natifs, sans framework.',
  type: 'entreprise',
  status: 'En production',
  featured: true,
  // [À CONFIRMER] rôle exact dans l'équipe
  role: 'Développeur front-end : intégration des maquettes, architecture, animations, tests et mise en production.',
  stack: ['TypeScript', 'Web Components', 'Tailwind CSS', 'GSAP', 'Vite', 'Docker'],
  year: '2026',
  cover,
  frame,
  links: {
    // [À CONFIRMER] adresse publique du site
    site: 'https://symphonisocial.com/',
  },
  privateCode: true,

  /* 2. Média principal ------------------------------------------------ */
  media: {
    poster: {
      src: `${ASSETS}/hero.webp`,
      alt: 'Page d’accueil de Symphoni Social : titre « We build the digital infrastructure that moves your business forward », boutons « Let’s Talk » et « See Our Work », photo d’une équipe en réunion avec un avis client, puis logos de clients.',
      width: 1920,
      height: 965,
    },
  },

  /* 3. Contexte et problème ------------------------------------------- */
  context: {
    client:
      'Symphoni Social est une agence digitale basée au Cameroun : conception et développement de sites et d’applications, conseil en IA et logiciels sur mesure. Ses clients sont des entreprises, des associations et des institutions.',
    // [À CONFIRMER] problèmes déduits du rôle du site
    problems: [
      'Des projets livrés sans vitrine pour les montrer à de futurs clients.',
      'Des services peu lisibles pour un prospect qui découvre l’agence.',
      'Un premier contact qui passait surtout par le bouche-à-oreille.',
    ],
  },

  /* 4. Solution : de la plus forte à la moins forte ------------------- */
  features: [
    {
      title: 'Des études de cas pour chaque réalisation',
      summary:
        'Le prospect parcourt les projets de l’agence, avec pour chacun le client, le problème et la solution, puis ouvre l’étude de cas détaillée.',
      visitor: {
        src: `${ASSETS}/projets.webp`,
        alt: 'Page « Success Stories » de Symphoni Social : cartes des projets Nala, OnBush, Cana, Moving Sisters et Solomon, chacune avec une capture, une description et des étiquettes.',
        title: 'Page des réalisations',
        caption: 'Chaque projet a sa carte : capture, résumé, étiquettes et lien vers le détail.',
        path: '/projects',
        width: 1600,
        height: 6395,
      },
    },
    {
      title: 'Une page d’accueil qui explique l’offre',
      summary:
        'En un défilement, le visiteur comprend les trois façons de travailler avec l’agence, voit ses clients et ses projets, et découvre la méthode en quatre étapes.',
      visitor: {
        src: `${ASSETS}/accueil.webp`,
        alt: 'Page d’accueil complète de Symphoni Social : logos clients, trois offres de services, carrousel d’études de cas, méthode en quatre étapes, témoignages, questions fréquentes et appel au rendez-vous.',
        title: 'Offres et méthode',
        caption: 'Trois offres, un carrousel de projets et la méthode Discovery, Proposal, Build, Launch.',
        path: '/',
        width: 1600,
        height: 8640,
        focus: '50% 27%',
      },
    },
    {
      title: 'Un formulaire de contact qui qualifie la demande',
      summary:
        'Le prospect décrit son projet et choisit son type de demande, ou passe directement par un appel ou WhatsApp.',
      visitor: {
        src: `${ASSETS}/contact.webp`,
        alt: 'Page de contact de Symphoni Social : boutons « Book a call » et « Let’s talk on WhatsApp », puis formulaire avec nom, e-mail, sujet, entreprise et message.',
        title: 'Formulaire de demande',
        caption: 'Nom, e-mail, type de projet, entreprise et message, avec appel ou WhatsApp en raccourci.',
        path: '/contact',
        width: 1600,
        height: 2374,
      },
    },
    {
      title: 'Une page « À propos » pour inspirer confiance',
      summary:
        'Mission, clients et distinctions de l’agence sont rassemblés sur une page, avant l’appel à prendre rendez-vous.',
      visitor: {
        src: `${ASSETS}/a-propos.webp`,
        alt: 'Page « À propos » de Symphoni Social : présentation de l’agence, logos clients, chiffres clés, mission, tableau des distinctions et questions fréquentes.',
        title: 'Mission et distinctions',
        caption: 'Présentation de l’agence, mission et tableau des distinctions.',
        path: '/about',
        width: 1600,
        height: 5348,
      },
    },
  ],

  /* 5. Bloc technique -------------------------------------------------- */
  // [À CONFIRMER] relire l'architecture et la raison du choix technique
  technical: {
    architecture:
      'Chaque section du site est un Web Component natif écrit en TypeScript, stylé avec Tailwind CSS. Un petit routeur maison gère la navigation sans rechargement, et les composants situés plus bas dans la page ne sont chargés qu’à l’approche de l’écran. Le site est servi par Nginx dans une image Docker.',
    stack: [
      { group: 'Interface', items: ['TypeScript', 'Web Components', 'Tailwind CSS', 'daisyUI'] },
      { group: 'Animations', items: ['GSAP', 'ScrollTrigger', 'Splide'] },
      { group: 'Outillage', items: ['Vite', 'Vitest', 'ESLint', 'Husky'] },
      { group: 'Déploiement', items: ['Docker', 'Nginx', 'GitHub Actions'] },
    ],
    decision: {
      title: 'Des Web Components plutôt qu’un framework',
      choice:
        'Le site est construit avec des éléments personnalisés natifs et un routeur maison, sans React ni Vue.',
      reason:
        'Un site vitrine a peu d’état à gérer : un framework aurait surtout ajouté du JavaScript à télécharger. Les composants natifs gardent la page légère, et chaque section peut être chargée seulement quand le visiteur s’en approche.',
    },
    diagram: {
      caption: 'Du code au site en ligne',
      steps: [
        { label: 'Pull request', detail: 'revue de code' },
        { label: 'GitHub Actions', detail: 'lint, tests, build' },
        { label: 'Préproduction', detail: 'branche develop' },
        { label: 'Production', detail: 'Docker et Nginx' },
      ],
    },
  },

  /* 6. Résultat -------------------------------------------------------- */
  result: {
    headline:
      'L’agence dispose d’un site qui présente ses services, montre ses réalisations et amène les visiteurs à prendre rendez-vous.',
    details:
      'Les projets clients ont désormais une vitrine, de la carte de projet à l’étude de cas. Chaque modification passe par une pull request vérifiée automatiquement (lint, tests, build) avant la préproduction, puis la production.',
    // Chiffre réel à renseigner (ex. value: '30', label: 'demandes reçues par mois'). Vide = ligne masquée.
    metric: { value: '', label: 'demandes de contact par mois' },
    deliverables: ['Site vitrine en 5 pages', 'Chaîne CI/CD', 'Image Docker de production'],
  },
};

