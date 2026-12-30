import type { Project } from '../types';
import cover from '../../assets/projet/trace.webp';
import LogFlow from './LogFlow';
import RealtimeFlow from './RealtimeFlow';

/*
 * Captures de l'application tirées de src/assets/trace/new/, recadrées et converties en WebP dans public/projects/trace/.
 * Tableau de bord : seuls les graphiques CPU et mémoire viennent du serveur, le reste est factice dans le dépôt.
 * Dans le dépôt, la page des alertes utilise des données d'exemple : ne pas la présenter comme reliée au serveur.
 * TODO : bloc « Gérer les accès » à ajouter si l'écran des utilisateurs est retrouvé (absent des captures).
 */

const ASSETS = '/projects/trace';
const GITHUB = 'https://github.com/devus-96/TRACE';

export const trace: Project = {
  slug: 'trace',
  order: 5,
  title: 'TRACE',
  tagline: 'Centraliser les journaux d’un parc informatique pour repérer les erreurs et les menaces.',
  type: 'academique',
  status: 'Projet académique',
  badge: 'Contribution à un projet de soutenance',
  featured: false,
  role: 'Développeur frontend, en renfort de l’équipe',
  // Stack du front, d'après le dépôt ; le serveur Node.js (équipe) n'y figure pas
  stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Server-Sent Events'],
  year: '2025',
  cover,
  links: { github: GITHUB },
  buttons: [{ label: 'Code sur GitHub', href: GITHUB }],

  /* 1. En-tête --------------------------------------------------------- */
  media: {
    poster: {
      src: `${ASSETS}/hero.webp`,
      alt: 'Écran « Logs Explorer » de TRACE : nombre d’événements par minute, filtres par machine, source et niveau, et tableau des journaux.',
      width: 1920,
      height: 1200,
    },
  },

  sections: [
    /* 2. Contexte ------------------------------------------------------ */
    {
      id: 'contexte',
      title: 'Contexte',
      blocks: [
        {
          type: 'text',
          body: 'TRACE n’était pas ma soutenance, mais celle d’un aîné de promotion. J’ai rejoint l’équipe qui réalisait le projet en tant que développeur frontend.',
        },
      ],
    },

    /* 3. Problème ------------------------------------------------------ */
    {
      id: 'probleme',
      title: 'Problème',
      blocks: [
        {
          type: 'text',
          body: 'Les événements sont dispersés entre les machines et les applications : les erreurs et les menaces sont difficiles à repérer à temps.',
        },
      ],
    },

    /* 4. Fonctionnement ------------------------------------------------ */
    {
      id: 'fonctionnement',
      title: 'Fonctionnement',
      blocks: [{ type: 'custom', component: LogFlow }],
    },

    /* 5. Solution ------------------------------------------------------ */
    {
      id: 'solution',
      title: 'Solution',
      blocks: [
        {
          type: 'text',
          title: 'Explorer les journaux',
          body: 'Filtrer par machine, source et niveau, avec une chronologie des volumes et un suivi en direct.',
        },
        {
          type: 'media',
          shots: [
            {
              src: `${ASSETS}/log-explore.webp`,
              alt: 'Écran « Logs Explorer » : nombre d’événements par minute, bouton du suivi en direct, filtres et tableau des journaux avec date, machine, processus et message.',
              title: 'Logs Explorer',
              caption: 'Les derniers journaux, sous le nombre d’événements par minute.',
              path: 'TRACE / Logs Explorer',
              width: 1920,
              height: 1200,
            },
            {
              src: `${ASSETS}/journal.webp`,
              alt: 'Panneau de détail d’un journal de niveau erreur : date, machine, source, utilisateur, processus, adresse IP et message.',
              title: 'Détail d’un journal',
              caption: 'La machine, la source, le processus et le message d’un événement.',
              path: 'TRACE / Logs Explorer',
              width: 1920,
              height: 561,
              focus: '100% 0%',
            },
          ],
        },
        {
          type: 'text',
          title: 'Repérer les menaces',
          body: 'Les alertes sont listées avec leur gravité, la machine concernée et la date. Le détail d’une alerte réunit sa description, une recommandation et le contexte de la détection. Interface réalisée avec des données d’exemple.',
        },
        {
          type: 'media',
          shots: [
            {
              src: `${ASSETS}/menaces.webp`,
              alt: 'Liste des alertes de sécurité : gravité (élevée, moyenne, faible), type, problème détecté, machine et date, avec filtres par type, période et machine.',
              title: 'Alertes',
              caption: 'Chaque alerte avec sa gravité, son type et sa machine.',
              path: 'TRACE / Sécurité',
              width: 1920,
              height: 1200,
            },
            {
              src: `${ASSETS}/alerte.webp`,
              alt: 'Détail d’une alerte de gravité élevée sur un envoi massif de données vers une adresse inconnue : statut, description, recommandation, contexte de détection, machine et utilisateur.',
              title: 'Détail d’une alerte',
              caption: 'Description, recommandation, contexte et machine.',
              path: 'TRACE / Sécurité',
              width: 1920,
              height: 1200,
              focus: '100% 0%',
            },
          ],
        },
        {
          type: 'text',
          title: 'Suivre l’état du parc',
          body: 'Le tableau de bord réunit l’usage du processeur et de la mémoire sur les deux dernières heures, l’espace disque et les derniers signaux de sécurité. Les deux graphiques lisent les données du serveur ; les autres cartes affichent des données d’exemple.',
        },
        {
          type: 'media',
          shots: [
            {
              src: `${ASSETS}/dashboard.webp`,
              alt: 'Tableau de bord : courbes d’usage du processeur et de la mémoire sur deux heures, espace disque utilisé à 80 %, score de sécurité de 55 % et liste des signaux de sécurité.',
              title: 'Tableau de bord',
              caption: 'Processeur, mémoire, disque et signaux de sécurité.',
              path: 'TRACE / Dashboard',
              width: 1920,
              height: 1200,
            },
          ],
        },
      ],
    },

    /* 6. Technique ----------------------------------------------------- */
    {
      id: 'technique',
      title: 'Technique',
      heading: 'Afficher les journaux en temps réel',
      blocks: [
        {
          type: 'text',
          body: 'Les journaux arrivent en continu : l’interface devait les afficher sans recharger la page. J’ai utilisé les Server-Sent Events : le navigateur garde une connexion ouverte, par laquelle le serveur envoie les nouveaux événements. Les données ne circulent que du serveur vers l’interface, ce qui suffit pour des journaux. L’interface se reconnecte seule après une coupure, et le flux peut être mis en pause.',
        },
        { type: 'custom', component: RealtimeFlow },
      ],
    },

    /* 7. Mon apport ---------------------------------------------------- */
    {
      id: 'apport',
      title: 'Mon apport',
      blocks: [
        {
          type: 'text',
          title: 'Ce que j’ai réalisé pour l’équipe',
          body: 'Les pages du prototype. Celle des journaux récupérait les informations du serveur Node.js et les affichait en direct.',
        },
        { type: 'text', title: 'Ce que l’équipe a réalisé', body: 'La partie serveur.' },
        { type: 'text', title: 'La difficulté', body: 'L’affichage en temps réel, résolu avec les Server-Sent Events.' },
      ],
    },
  ],
};
