import type { Project } from '../types';
import cover from '../../assets/projet/trace.webp';
import LogFlow from './LogFlow';
import RealtimeFlow from './RealtimeFlow';

/*
 * Écrans tirés de src/assets/trace/, convertis en WebP dans public/projects/trace/.
 * TODO : confirmer que « Repérer les menaces » était fonctionnel dans le prototype, sinon retirer le bloc.
 * TODO : bloc « Gérer les accès » à ajouter si l'écran des utilisateurs est retrouvé (absent des captures).
 */

const ASSETS = '/projects/trace';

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
  stack: ['JavaScript', 'Node.js', 'WebSocket'],
  year: '2025',
  cover,
  links: {},

  /* 1. En-tête --------------------------------------------------------- */
  media: {
    poster: {
      src: `${ASSETS}/hero.webp`,
      alt: 'Écran « Log Explore » de TRACE : filtres actifs par machine, niveau et source, chronologie des volumes sur 7 jours et tableau des journaux.',
      width: 1440,
      height: 900,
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
              alt: 'Écran « Log Explore » : filtres, chronologie des volumes sur 7 jours, bouton de pause du suivi en direct et tableau des journaux avec date, machine, processus et message.',
              title: 'Log Explore',
              caption: 'Les journaux filtrés, sous la chronologie des volumes.',
              path: 'TRACE / Log Explore',
              width: 1440,
              height: 1024,
            },
            {
              src: `${ASSETS}/journal.webp`,
              alt: 'Panneau de détail d’un journal de niveau erreur : date, machine, source, utilisateur, processus, adresse IP et message.',
              title: 'Détail d’un journal',
              caption: 'La machine, la source, le processus et le message d’un événement.',
              path: 'TRACE / Log Explore',
              width: 1440,
              height: 492,
              focus: '100% 0%',
            },
          ],
        },
        {
          type: 'text',
          title: 'Repérer les menaces',
          body: 'Les alertes sont listées avec leur gravité, la machine concernée et la date. Le détail d’une alerte réunit sa description, une recommandation et le contexte de la détection.',
        },
        {
          type: 'media',
          shots: [
            {
              src: `${ASSETS}/menaces.webp`,
              alt: 'Liste des alertes de sécurité : gravité (critique, élevée, moyenne), type, problème détecté, machine et date, avec filtres par type, période et machine.',
              title: 'Alertes',
              caption: 'Chaque alerte avec sa gravité, ses risques et sa machine.',
              path: 'TRACE / Sécurité',
              width: 1440,
              height: 1024,
            },
            {
              src: `${ASSETS}/alerte.webp`,
              alt: 'Détail d’une alerte critique sur une activité PowerShell suspecte : statut, description, recommandation, contexte de détection, machine, technique MITRE et alertes liées.',
              title: 'Détail d’une alerte',
              caption: 'Description, recommandation, machine et alertes liées.',
              path: 'TRACE / Sécurité',
              width: 1440,
              height: 1024,
              focus: '100% 0%',
            },
            {
              src: `${ASSETS}/signaux.webp`,
              alt: 'Écran des signaux : chronologie, filtres et liste des détections avec gravité, machine, problème et moteur à l’origine de la détection.',
              title: 'Signaux',
              caption: 'Les détections dans le temps, avec leur origine.',
              path: 'TRACE / Sécurité',
              width: 1440,
              height: 1024,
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
          body: 'Les journaux arrivent en continu : l’interface devait les afficher sans recharger la page. J’ai utilisé WebSocket, qui garde une connexion ouverte entre le navigateur et le serveur, lequel envoie les nouveaux événements dès leur arrivée.',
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
          body: 'Les pages du prototype fonctionnel, qui récupéraient les informations du serveur Node.js et les affichaient.',
        },
        { type: 'text', title: 'Ce que l’équipe a réalisé', body: 'La partie serveur.' },
        { type: 'text', title: 'La difficulté', body: 'L’affichage en temps réel, résolu avec WebSocket.' },
      ],
    },
  ],
};
