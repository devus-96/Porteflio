import type { Project } from '../types';
import cover from '../../assets/projet/cana.png';
// Même maquette, recadrée au ras de l'ordinateur (sans la marge transparente)
import frame from '../../assets/projet/frame/cana.webp';
import PaymentFlow from './PaymentFlow';

/*
 * Contenu : src/document/cana-page-detail.md
 * Les points encore ouverts du document sont signalés par « TODO » et ne sont pas affichés.
 */

const ASSETS = '/projects/cana';
const HOST = 'cana.symphonisocial.com';

export const cana: Project = {
  slug: 'cana',
  order: 10,
  title: 'CANA',
  tagline:
    'Le site et l’outil de gestion de la Communauté Missionnaire de Cana : réservations payées en ligne, dons, boutique et enseignements au même endroit.',
  type: 'entreprise',
  status: 'En production',
  featured: true,
  role: 'Développeur full stack',
  // TODO : confirmer Node.js (absent de la fiche technique du document)
  stack: ['React', 'TypeScript', 'Laravel', 'MariaDB', 'Node.js', 'Tailwind CSS'],
  year: '2025',
  period: 'Déc. 2025 à janv. 2026',
  cover,
  frame,
  links: { site: `https://${HOST}/` },
  privateCode: true,

  /* 1. En-tête --------------------------------------------------------- */
  intro:
    'J’ai participé, au sein de l’équipe Symphoni Social, à la création de la plateforme de la Communauté Missionnaire de Cana. L’objectif : réunir les réservations, les dons, la boutique et les enseignements, et toucher un public plus large.',
  linkCard: {
    href: `https://${HOST}/`,
    label: 'Voir le site',
    description: 'Réservations · Dons · Boutique · Enseignements',
    thumbnail: `${ASSETS}/demo-poster.webp`,
  },
  media: {
    // Version compressée de src/assets/cana/cana.mp4 (5 Mo au lieu de 17)
    video: { src: `${ASSETS}/demo.mp4`, width: 1600, height: 804 },
    poster: {
      src: `${ASSETS}/demo-poster.webp`,
      alt: 'Page d’accueil du site de la Communauté Missionnaire de Cana : bandeau photo d’une assemblée en prière, boutons « Découvrir Cana » et « Nous contacter », et chiffres clés de la communauté.',
      width: 1600,
      height: 804,
    },
  },

  sections: [
    /* 2. Résultats ----------------------------------------------------- */
    {
      id: 'resultats',
      title: 'Résultats',
      blocks: [
        {
          type: 'stats',
          items: [
            { value: '50', label: 'fonctionnalités prévues intégrées' },
            { value: '13', label: 'fonctionnalités ajoutées' },
            { value: '2', label: 'moyens de paiement mobile' },
            { value: '3', label: 'rôles d’administration' },
          ],
          note: 'La plateforme est en ligne.',
        },
      ],
    },

    /* 3. Contexte ------------------------------------------------------ */
    {
      id: 'contexte',
      title: 'Contexte',
      heading: 'Contexte et objectif',
      blocks: [
        {
          type: 'text',
          body: 'La Communauté Missionnaire de Cana est une communauté catholique née à Yaoundé en 1982, présente dans plusieurs pays. Elle organise des retraites, des formations, des groupes de prière et des œuvres caritatives.',
        },
        {
          type: 'list',
          intro: 'Élargir l’audience de la communauté et toucher plus de personnes :',
          items: [
            'automatiser les réservations ;',
            'recevoir des dons en ligne ;',
            'faire connaître ses valeurs ;',
            'diffuser ses enseignements.',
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
          type: 'list',
          intro: 'Au sein de l’équipe Symphoni Social, j’ai suivi le projet des échanges avec le client jusqu’à la maintenance :',
          items: [
            'Relation client : présenter le projet et faire l’intermédiaire entre le client et l’équipe.',
            'Frontend : développer les interfaces.',
            'Backend : développer toutes les fonctionnalités.',
            'Mise en ligne et maintenance de la plateforme.',
          ],
        },
        {
          type: 'stack',
          title: 'Fiche technique',
          groups: [
            { group: 'Application', items: ['Laravel', 'React', 'MariaDB'] },
            { group: 'Paiement', items: ['MTN MoMo', 'Orange Money', 'NoKash'] },
            { group: 'Hébergement', items: ['Hostinger', 'Railway'] },
          ],
        },
      ],
    },

    /* 5. Solution ------------------------------------------------------ */
    // TODO : ajouter les captures panier et connexion
    {
      id: 'solution',
      title: 'Solution',
      blocks: [
        {
          type: 'text',
          title: 'Réservation et billetterie',
          body: 'Le visiteur choisit un évènement et un tarif, paie par Mobile Money et reçoit son billet PDF par e-mail. Il retrouve ses réservations dans son espace et peut demander un remboursement ou un transfert. En cas de report ou d’annulation d’une date, les participants sont prévenus par e-mail.',
        },
        { type: 'custom', component: PaymentFlow },
        {
          type: 'media',
          shots: [
            {
              src: `${ASSETS}/visitor-evenements.webp`,
              alt: 'Page publique des évènements de Cana : bandeau, filtres, puis la liste des évènements avec date, lieu, tarif et bouton.',
              title: 'Évènements',
              caption: 'Date, lieu et tarif de chaque évènement, avec des filtres.',
              path: `${HOST}/events`,
              width: 1600,
              height: 3414,
            },
            {
              // TODO : remplacer par un billet propre (celui-ci est un test : titre et symboles « ? »)
              src: `${ASSETS}/billet.webp`,
              alt: 'Billet d’entrée PDF généré par la plateforme : évènement, participant, détail des billets, total et mention « Réservation confirmée ». Les données personnelles sont masquées.',
              title: 'Billet PDF',
              caption: 'Exemple de billet généré après le paiement (réservation de test, données masquées).',
              path: 'billet.pdf',
              width: 1600,
              height: 2006,
            },
          ],
        },
        {
          type: 'media',
          shots: [
            {
              // Recadrée sur le formulaire : l'en-tête de la capture d'origine contient du lorem ipsum
              src: `${ASSETS}/visitor-reservation.webp`,
              alt: 'Formulaire de réservation de Cana : choix du tarif et du nombre de tickets, coordonnées, choix entre Orange Money et MTN MoMo, puis total à payer.',
              title: 'Réservation',
              caption: 'Tarif, nombre de places, coordonnées et moyen de paiement sur une seule page.',
              path: `${HOST}/form/reservation`,
              width: 1400,
              height: 1990,
            },
            {
              // Noms, téléphones, e-mails et codes masqués : ne pas utiliser admin-reservations.webp
              src: `${ASSETS}/admin-reservations-anonyme.webp`,
              alt: 'Suivi des réservations dans l’administration de Cana : totaux, demandes de remboursement et de transfert, puis la liste, dont les données personnelles sont masquées.',
              title: 'Suivi des réservations',
              caption: 'Réservations, remboursements et transferts côté administration (données masquées).',
              path: `${HOST}/admin/reservations`,
              width: 1600,
              height: 1131,
            },
          ],
        },
        {
          type: 'text',
          title: 'Boutique',
          body: 'Catalogue, panier, commande et paiement mobile, avec gestion du stock, facture PDF et suivi du retrait des commandes par l’administration.',
        },
        {
          type: 'media',
          shots: [
            {
              src: `${ASSETS}/visitor-boutique.webp`,
              alt: 'Catalogue public de la boutique de Cana : eau bénite, chapelets et livre, chacun avec son prix et un bouton « Voir l’article ».',
              title: 'Catalogue',
              caption: 'Les articles disponibles et leur prix.',
              path: `${HOST}/ecommerce/products`,
              width: 1600,
              height: 2046,
            },
            {
              src: `${ASSETS}/admin-catalogue.webp`,
              alt: 'Gestion du catalogue dans l’administration de Cana : prix, stock, statut et montant collecté par article.',
              title: 'Suivi admin',
              caption: 'Prix, stock et statut de chaque article.',
              path: `${HOST}/admin/ecommerce/products`,
              width: 1600,
              height: 1131,
            },
          ],
        },
        {
          type: 'text',
          title: 'Dons',
          body: 'Le visiteur choisit un montant prédéfini ou libre et paie par MTN Mobile Money ou Orange Money. L’administration consulte l’historique des dons.',
        },
        {
          type: 'media',
          shots: [
            // TODO : ajouter dons.png (page publique « Faire un don ») avant cette capture
            {
              // Téléphone, e-mail et référence masqués : ne pas utiliser admin-dons.webp
              src: `${ASSETS}/admin-dons-anonyme.webp`,
              alt: 'Suivi des dons dans l’administration de Cana : montants collectés et déjà retirés, bouton « Faire un retrait général », puis la liste des dons. Les coordonnées du donateur sont masquées.',
              title: 'Historique des dons',
              caption: 'Montants collectés et liste des dons côté administration (données masquées).',
              path: `${HOST}/admin/donations`,
              width: 1600,
              height: 1136,
            },
          ],
        },
        {
          type: 'text',
          title: 'Retraits des fonds',
          body: 'L’administration peut retirer les fonds collectés (dons, projets, évènements, produits).',
        },
        {
          type: 'text',
          title: 'Comptes et accès',
          body: 'Inscription avec vérification de l’e-mail, profil et tableau de bord du membre. Côté administration : trois rôles (Super Admin, Admin, Responsable d’état de vie), invitations par e-mail et confirmation de connexion par code et par appareil. Chaque responsable ne gère que les contenus de son groupe.',
        },
        {
          type: 'media',
          shots: [
            {
              src: `${ASSETS}/admin-profil.webp`,
              alt: 'Tableau de bord de Cana : menu d’administration et profil d’un Super Admin.',
              title: 'Tableau de bord',
              caption: 'Le profil d’un Super Admin et le menu d’administration.',
              path: `${HOST}/admin/dashboard`,
              width: 1600,
              height: 1160,
            },
            {
              // E-mails et téléphone masqués
              src: `${ASSETS}/admin-invitations.webp`,
              alt: 'Gestion des administrateurs de Cana : bouton « Inviter un admin », liste des administrateurs avec leurs rôles, et invitations en cours. Les coordonnées sont masquées.',
              title: 'Invitations et rôles',
              caption: 'Inviter un administrateur, lui attribuer un rôle et suivre son invitation (données masquées).',
              path: `${HOST}/admin/invitations`,
              width: 1600,
              height: 1136,
            },
          ],
        },
        {
          type: 'features',
          title: 'Aussi dans la plateforme',
          items: [
            { title: 'Projets à soutenir' },
            { title: 'Calendrier', text: 'Avec évènements récurrents.' },
            { title: 'Blog', text: 'Avec publication programmée.' },
            { title: 'Verset et méditation du jour' },
            { title: 'Médiathèque', text: 'Photos, vidéos et audios.' },
            { title: 'États de vie et activités', text: 'Une page pour chacun.' },
          ],
        },
        // TODO : ajouter ici mobile-accueil.png (environ 280 px de large, centrée), légende « Le site sur téléphone. »
      ],
    },

    /* 6. Technique ----------------------------------------------------- */
    {
      id: 'technique',
      title: 'Technique',
      blocks: [
        {
          type: 'text',
          title: 'Suivre des paiements asynchrones',
          body: 'Les paiements en attente sont contrôlés toutes les 2 minutes, et les réservations et commandes expirées sont annulées.',
        },
        {
          type: 'text',
          title: 'Sécuriser l’accès à l’administration',
          body: 'Personne ne peut créer seul un compte administrateur : il faut recevoir une invitation. La connexion se fait ensuite en deux étapes (2FA), et le rôle attribué à chacun détermine ce qu’il peut gérer.',
        },
        {
          type: 'text',
          title: 'Automatiser les tâches de fond',
          body: 'Déploiement Docker avec tâches planifiées et file d’attente, gérées par supervisord.',
        },
      ],
    },

    /* 7. Difficulté ---------------------------------------------------- */
    {
      id: 'difficulte',
      title: 'Difficulté',
      heading: 'Quand l’intégration ne s’arrête pas au code',
      blocks: [
        {
          type: 'callout',
          title: 'Débloquer les retraits',
          body: 'Le système de retrait des fonds nécessitait de fournir des documents administratifs avant d’être débloqué.',
          // TODO : compléter les deux textes. NE PAS PUBLIER tant que les crochets sont là.
          details: [
            { label: 'Ce que j’ai fait', text: '[à compléter par moi]' },
            { label: 'Résultat', text: '[à compléter par moi]' },
          ],
        },
        // TODO : leçon à confirmer : demander les pièces exigées par le prestataire dès le début du projet
      ],
    },

    /* 8. Bilan --------------------------------------------------------- */
    {
      id: 'bilan',
      title: 'Bilan',
      heading: 'Bilan et suite',
      blocks: [
        {
          type: 'text',
          title: 'Ce qui a changé',
          // TODO : écrire « passent désormais » si les trois sont réellement utilisés
          body: 'Les réservations, les dons et la boutique peuvent désormais passer par la plateforme.',
        },
        {
          type: 'text',
          title: 'Ce que je retiens',
          body: 'Même avec un cahier des charges, la communication avec le client reste essentielle. C’est en comprenant sa structure, ses membres et la vie de sa communauté que l’on peut modéliser au mieux ses besoins.',
        },
      ],
    },
  ],
};
