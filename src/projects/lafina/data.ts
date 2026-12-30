import type { Project } from '../types';
import cover from '../../assets/projet/lafina.png';
import frame from '../../assets/projet/frame/lafina.webp';
import VoucherFlow from './VoucherFlow';
// Importée (et non dans public/) : l'image n'est publiée que si le projet l'est
import maquette from './maquette-dashboard.webp';

/*
 * Projet NON LIVRÉ : n'annoncer comme fait que ce qui fonctionne.
 * TODO : obtenir l'accord du client et de l'équipe AVANT de mettre cette page en ligne.
 * Ne pas publier : documentation, modèle de données, règles de sécurité, contrats d'API, cahier des charges.
 * Les points encore ouverts sont signalés par « TODO » et ne sont pas affichés.
 */

export const lafina: Project = {
  slug: 'lafina',
  order: 20,
  title: 'LA FINA',
  tagline: 'Une plateforme de finance inclusive pour les agriculteurs camerounais.',
  type: 'entreprise',
  status: 'En cours de développement',
  featured: true,
  role: 'Développeur frontend et backend',
  // TODO : confirmer. Laravel vient du document ; React et Tailwind CSS, du dashboard en ligne.
  stack: ['Laravel', 'React', 'Tailwind CSS'],
  year: '2026',
  period: 'Depuis août 2026',
  cover,
  frame,
  links: {}, // pas de lien tant qu'il n'y a pas de version publique

  /* 1. En-tête --------------------------------------------------------- */
  media: {
    // TODO : remplacer par une vraie capture du dashboard, avec des données fictives.
    // Source : src/assets/lafina/Desktop - 4.png, recadrée au-dessus de l'activité récente.
    poster: {
      src: maquette,
      alt: 'Maquette du dashboard : membres et portefeuilles actifs, ABBIA en circulation, transactions par jour, courbe du volume des transactions et répartition par région. Données fictives.',
      width: 1440,
      height: 624,
    },
    caption: 'Maquette du dashboard d’administration (données fictives).',
  },

  sections: [
    /* 2. Contexte et problème ------------------------------------------ */
    {
      id: 'contexte',
      title: 'Contexte',
      heading: 'Contexte et problème',
      blocks: [
        {
          type: 'text',
          body: 'Les agriculteurs ont besoin d’argent avant la récolte, mais leurs revenus arrivent après.',
        },
      ],
    },

    /* 3. La solution prévue -------------------------------------------- */
    {
      id: 'solution',
      title: 'Solution',
      heading: 'La solution prévue',
      blocks: [
        {
          type: 'text',
          title: 'Le coupon numérique ABBIA',
          body: 'Un ABBIA vaudra 1 franc CFA (XAF). Le coupon permettra d’acheter des intrants chez des fournisseurs agréés, puis se remboursera après la récolte.',
        },
        { type: 'custom', component: VoucherFlow },
        {
          type: 'features',
          title: 'Les composants prévus',
          items: [
            { title: 'Application mobile' },
            { title: 'Accès USSD' },
            { title: 'Dashboard de gouvernance' },
            { title: 'API' },
          ],
        },
      ],
    },

    /* 4. Mon rôle ------------------------------------------------------ */
    {
      id: 'mon-role',
      title: 'Mon rôle',
      blocks: [
        {
          type: 'text',
          body: 'Je développe le frontend du dashboard d’administration. Côté backend, je travaille avec un collègue sur la majeure partie de ses fonctionnalités.',
        },
      ],
    },

    /* 5. Avancement (remplace « Résultats ») --------------------------- */
    {
      id: 'avancement',
      title: 'Avancement',
      heading: 'Avancement du dashboard',
      blocks: [
        {
          type: 'progress',
          label: 'Avancement des fonctionnalités du dashboard',
          items: [
            { title: 'Comptes : membres, agents, fournisseurs', state: 'Terminé' },
            { title: 'Demandes de vouchers et remboursements', state: 'Terminé' },
            { title: 'Indicateurs et graphiques', state: 'Terminé' },
            // TODO : { title: 'Réserves et ABBIA en circulation', state: ? }
            { title: 'Audit, exports, journal', state: 'En cours' },
            { title: 'Gel d’urgence et validation à plusieurs', state: 'En cours' },
          ],
        },
      ],
    },

    /* 6. Technique ----------------------------------------------------- */
    {
      id: 'technique',
      title: 'Technique',
      blocks: [
        {
          type: 'stack',
          title: 'Fiche technique',
          groups: [
            { group: 'Interface', items: ['React', 'Tailwind CSS'] },
            { group: 'API', items: ['Laravel'] },
            // TODO : { group: 'Données', items: [base de données réellement utilisée] }
          ],
        },
        // TODO, seulement si c'est codé : rôles et permissions, validation à plusieurs, journalisation, documentation de l'API
      ],
    },

    /* 8. Suite --------------------------------------------------------- */
    {
      id: 'suite',
      title: 'Suite',
      blocks: [
        {
          // TODO : confirmer. Phrase déduite des lignes « En cours » du tableau d'avancement.
          type: 'text',
          body: 'Prochaine étape : terminer l’audit, les exports et le journal, puis le gel d’urgence et la validation à plusieurs des opérations sensibles.',
        },
      ],
    },
  ],
};
