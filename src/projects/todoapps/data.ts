import type { Project } from '../types';
import cover from '../../assets/projet/todoapps.webp';

/*
 * Contenu : src/document/todoapps-page-finale.md
 * Captures de la version Laravel, tirées de src/assets/todo/ et réduites en WebP dans public/projects/todoapps/.
 * Les points encore ouverts du document sont signalés par « TODO » et ne sont pas affichés.
 */

const ASSETS = '/projects/todoapps';
const GITHUB = 'https://github.com/devus-96';

export const todoapps: Project = {
  slug: 'todoapps',
  order: 10,
  title: 'TodoApps',
  tagline: 'Une application pour organiser ses tâches, ses habitudes et ses projets.',
  type: 'academique',
  status: 'Projet académique',
  badge: 'Projet académique, niveau 1',
  featured: false,
  // TODO : préciser si la première version a été faite à deux (commits d'un second auteur dans l'API et le front)
  role: 'Développeur full stack',
  stack: ['Laravel', 'PHP', 'Inertia.js', 'React', 'Next.js', 'TypeScript', 'Tailwind CSS'],
  year: '2025',
  period: '2024 – 2025',
  cover,
  links: { github: `${GITHUB}/todo_app` },
  buttons: [
    { label: 'Version Laravel (la plus récente)', href: `${GITHUB}/todo_app` },
    { label: 'API en PHP pur', href: `${GITHUB}/todoApps_api` },
    // TODO, seulement APRÈS nettoyage du dépôt : { label: 'Front Next.js', href: `${GITHUB}/todoApps` }
  ],

  sections: [
    /* 2. Objectif ------------------------------------------------------ */
    {
      id: 'objectif',
      title: 'Objectif',
      blocks: [
        {
          type: 'text',
          body: 'Projet réalisé pendant ma formation pour apprendre les bases du développement backend avec PHP et Laravel, faire communiquer le frontend et le backend d’une application et comprendre leurs échanges.',
        },
      ],
    },

    /* 3. Ce que fait l'application ------------------------------------- */
    {
      id: 'application',
      title: 'Application',
      heading: 'Ce que fait l’application',
      blocks: [
        {
          type: 'text',
          title: 'Plusieurs vues',
          body: 'Les mêmes tâches en liste, en tableau par statut ou en calendrier.',
        },
        {
          // TODO : refaire la capture après correction de « Waitting » en « Waiting » dans l'application
          type: 'media',
          shots: [
            {
              src: `${ASSETS}/tableau.webp`,
              alt: 'Page des tâches en vue tableau : quatre colonnes par statut (non commencé, en cours, en attente, en pause) et des cartes avec priorité, dates et horaires.',
              title: 'Tableau',
              caption: 'Les tâches classées par statut, avec leur priorité et leurs dates.',
              path: 'TodoApps / Tasks',
              width: 1920,
              height: 968,
              focus: '0% 0%',
            },
          ],
        },
        {
          type: 'text',
          title: 'Projets',
          body: 'Chaque projet a des objectifs, des tâches et un taux d’avancement.',
        },
        {
          type: 'media',
          shots: [
            {
              src: `${ASSETS}/projet.webp`,
              alt: 'Détail du projet « Application mobile de livraison » : image de couverture, dates, deux objectifs cochés et liste de trois tâches avec statut, priorité et échéance.',
              title: 'Détail d’un projet',
              caption: 'Les objectifs du projet, puis ses tâches.',
              path: 'TodoApps / Projects',
              width: 1920,
              height: 1121,
              focus: '0% 0%',
            },
          ],
        },
        {
          type: 'text',
          title: 'Calendrier',
          body: 'Les tâches sont placées sur le mois ou la semaine.',
        },
        {
          type: 'media',
          shots: [
            {
              src: `${ASSETS}/calendrier.webp`,
              alt: 'Vue mensuelle de décembre 2026 : chaque jour affiche les tâches en cours, avec leurs dates et leur statut.',
              title: 'Vue mensuelle',
              caption: 'Chaque tâche apparaît sur tous les jours qu’elle couvre.',
              path: 'TodoApps / Tasks',
              width: 1920,
              height: 2246,
              focus: '50% 85%',
            },
          ],
        },
        {
          type: 'features',
          title: 'Aussi dans l’application',
          items: [
            { title: 'Habitudes' },
            { title: 'Priorités et statuts' },
            { title: 'Filtres et recherche' },
            { title: 'Historique' },
            { title: 'Corbeille' },
          ],
        },
      ],
    },

    /* 4. Stack --------------------------------------------------------- */
    {
      id: 'stack',
      title: 'Stack',
      blocks: [
        {
          type: 'stack',
          title: 'Première version : front et API séparés',
          groups: [
            { group: 'Front', items: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Zustand'] },
            { group: 'API', items: ['PHP sans framework'] },
          ],
        },
        {
          type: 'stack',
          title: 'Seconde version : une seule application',
          groups: [
            { group: 'Front', items: ['React', 'TypeScript', 'Tailwind CSS', 'Radix'] },
            { group: 'Serveur', items: ['Laravel', 'Inertia.js'] },
          ],
        },
      ],
    },

    /* 5. Ce que j'ai appris -------------------------------------------- */
    {
      id: 'appris',
      title: 'Bilan',
      heading: 'Ce que j’ai appris',
      blocks: [
        {
          type: 'text',
          title: 'Réutiliser plutôt que tout refaire',
          body: 'J’ai développé à la main des composants qu’un outil comme shadcn aurait fournis en une seule intégration, ce qui a allongé le développement.',
        },
        {
          type: 'text',
          title: 'L’intérêt d’un framework',
          body: 'Structurer un serveur PHP de zéro a été un réel défi. Laravel apporte une structure et fait gagner du temps.',
        },
        {
          type: 'text',
          title: 'Aujourd’hui',
          body: 'Je choisirais un framework comme Laravel ou Django pour le serveur, React ou Svelte pour le front, avec shadcn, Tailwind et Zustand.',
        },
      ],
    },
  ],
};
