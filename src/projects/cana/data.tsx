import type { Project } from '../types';
import cover from '../../assets/projet/cana.png';
// Même maquette, recadrée au ras de l'ordinateur (sans la marge transparente)
import frame from '../../assets/projet/frame/cana.webp';
import PaymentFlow from './PaymentFlow';
import RequestFlow from './RequestFlow';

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
    'Le site est une plateforme web complète pour une communauté spirituelle : vitrine institutionnelle, médiathèque multimédia, diffusion de contenus quotidiens et système de réservation pour les retraites et événements.',
  type: 'entreprise',
  status: 'En production',
  featured: true,
  role: 'Développeur full stack',
  // Pas de Node.js : aucun serveur Node ne tourne en production (SSR préparé mais non activé)
  stack: ['React', 'TypeScript', 'Laravel', 'Inertia.js', 'MariaDB', 'Tailwind CSS'],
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
          intro: "ELle voulais la créeaion un site web moderne, sécurisé et évolutif dans le bur d'élargir l’audience de la communauté et toucher plus de personnes :",
          items: [
              "Présenter son histoire, sa mission et ses responsables, ses activités et projets",
              "Gérer les réservations pour les retraites et autres événements",
              "Proposer une plateforme médias (vidéos, audios, photos)",
              "Diffuser les actualités et enseignements",
              "Donner une visibilité distincte à chaque état de vie",
              "Partager la lecture quotidienne (verset du jour, méditation du jour)",
              "Faciliter l’interaction et la croissance spirituelle des membres"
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
              alt: 'Page publique des évènements de Cana : bandeau, filtres, puis la liste des évènements (retraite, veillée, forum des jeunes…) avec date, lieu, tarif et bouton de réservation. Données de démonstration.',
              title: 'Évènements',
              caption: 'Date, lieu et tarif de chaque évènement, avec des filtres (données de démonstration).',
              path: `${HOST}/events`,
              width: 1600,
              height: 4142,
            },
            {
              // TODO : corriger les symboles « ? » dans le modèle PDF de l'application, puis regénérer le billet
              src: `${ASSETS}/billet.webp`,
              alt: 'Billet d’entrée PDF généré par la plateforme : évènement « Forum des jeunes », participant, deux places en prévente, total de 4 000 FCFA et mention « Réservation confirmée ». Données de démonstration.',
              title: 'Billet PDF',
              caption: 'Exemple de billet généré après le paiement (données de démonstration).',
              path: 'billet.pdf',
              width: 1600,
              height: 2005,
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
              // Données de démonstration
              src: `${ASSETS}/admin-reservations-anonyme.webp`,
              alt: 'Suivi des réservations dans l’administration de Cana : totaux, demandes de remboursement et de transfert, puis la liste avec client, évènement, montant et statut. Données de démonstration.',
              title: 'Suivi des réservations',
              caption: 'Réservations, remboursements et transferts côté administration (données de démonstration).',
              path: `${HOST}/admin/reservations`,
              width: 1600,
              height: 1504,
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
              alt: 'Catalogue public de la boutique de Cana : sac, calendrier, mug, bougie, t-shirt, chapelet et livres, chacun avec sa description, son prix et un bouton « Voir l’article ». Articles de démonstration.',
              title: 'Catalogue',
              caption: 'Les articles disponibles et leur prix (données de démonstration).',
              path: `${HOST}/ecommerce/products`,
              width: 1600,
              height: 2269,
            },
            {
              src: `${ASSETS}/admin-catalogue.webp`,
              alt: 'Gestion du catalogue dans l’administration de Cana : prix, stock, statut et montant collecté par article.',
              title: 'Suivi admin',
              caption: 'Prix, stock et statut de chaque article (données de démonstration).',
              path: `${HOST}/admin/ecommerce/products`,
              width: 1600,
              height: 1000,
            },
          ],
        },
        {
          type: 'media',
          shots: [
            {
              src: `${ASSETS}/admin-commandes.webp`,
              alt: 'Suivi des commandes dans l’administration de Cana : recherche, filtres « Toutes », « À retirer » et « Terminées », puis la liste avec numéro, date, client, montant et statut (à retirer, terminé ou annulé). Données de démonstration.',
              title: 'Commandes',
              caption: 'Les commandes à retirer, terminées ou annulées (données de démonstration).',
              path: `${HOST}/admin/ecommerce/orders`,
              width: 1600,
              height: 1000,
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
              // Données de démonstration
              src: `${ASSETS}/admin-dons-anonyme.webp`,
              alt: 'Suivi des dons dans l’administration de Cana : montants collectés et déjà retirés, bouton « Faire un retrait général », puis la liste des dons avec projet, montant, moyen de paiement et statut. Données de démonstration.',
              title: 'Historique des dons',
              caption: 'Montants collectés et liste des dons côté administration (données de démonstration).',
              path: `${HOST}/admin/donations`,
              width: 1600,
              height: 1591,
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
              // Données de démonstration
              src: `${ASSETS}/admin-invitations.webp`,
              alt: 'Gestion des administrateurs de Cana : bouton « Inviter un admin », liste des administrateurs avec leurs rôles, et invitations en cours. Données de démonstration.',
              title: 'Invitations et rôles',
              caption: 'Inviter un administrateur, lui attribuer un rôle et suivre son invitation (données de démonstration).',
              path: `${HOST}/admin/invitations`,
              width: 1600,
              height: 1330,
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

    /* 6. Technique ----------------------------------------------------- */
    {
      id: 'technique',
      title: 'Technique',
      heading: 'Architecture et choix techniques',
      blocks: [
        {
          type: 'text',
          title: 'Un monolithe moderne',
          body: 'J’ai choisi une seule application plutôt qu’une API et un front séparés. Laravel gère les routes, les données, les droits et les règles métier. React construit l’interface. Inertia.js relie les deux : le contrôleur envoie directement ses données à une page React.',
        },
        { type: 'custom', component: RequestFlow },
        {
          type: 'text',
          body: 'La navigation reste fluide, sans rechargement complet, et il n’y a qu’un projet à maintenir et à déployer.',
        },
        {
          type: 'stack',
          title: 'Fiche technique',
          groups: [
            { group: 'Backend', items: ['PHP 8.4', 'Laravel 12', 'Eloquent'] },
            { group: 'Frontend', items: ['React 19', 'TypeScript', 'Inertia 2', 'TanStack Query'] },
            { group: 'Interface', items: ['Tailwind CSS 4', 'Radix UI'] },
            { group: 'Données', items: ['MySQL / MariaDB'] },
            { group: 'Paiement', items: ['API NoKash', 'MTN MoMo', 'Orange Money'] },
            { group: 'Déploiement', items: ['Vite 7', 'Docker', 'Nginx', 'Supervisor', 'GitHub Actions'] },
            { group: 'Hébergement', items: ['Hostinger', 'Railway'] },
          ],
        },
        {
          type: 'callout',
          title: 'Pourquoi Laravel ?',
          body: 'Le projet comporte beaucoup de règles métier, et Laravel fournit un cadre solide pour les traiter.',
          details: [
            {
              label: 'Fiabilité',
              text: 'les transactions et verrous SQL protègent les places et les stocks lorsque plusieurs personnes réservent ou achètent en même temps.',
            },
            {
              label: 'Automatisation',
              text: 'le planificateur publie les contenus programmés, vérifie les paiements en attente et libère les réservations non payées.',
            },
            {
              label: 'Tâches de fond',
              text: 'les e-mails de report ou d’annulation d’évènement passent par une file d’attente.',
            },
            {
              label: 'Sécurité',
              text: 'un compte administrateur ne se crée que sur invitation. Les droits reposent sur des rôles et des policies, la connexion admin demande un code reçu par e-mail, et les reçus sont accessibles par des liens signés et temporaires.',
            },
          ],
        },
        {
          type: 'text',
          title: 'Le paiement, point le plus délicat',
          body: 'Un paiement Mobile Money n’est pas immédiat : l’utilisateur doit le valider sur son téléphone. Un service unique suit donc les réservations, les commandes et les dons, et contrôle les paiements en attente toutes les 2 minutes. Chaque confirmation n’est appliquée qu’une fois, même si plusieurs vérifications se croisent. En cas d’échec, les places ou le stock sont remis à disposition.',
        },
        {
          type: 'text',
          title: 'Rendu des pages et SSR',
          body: 'Aujourd’hui, Laravel envoie la page avec ses données, puis React l’affiche dans le navigateur. Cela évite un appel API supplémentaire au premier affichage et suffit pour les espaces membre et admin.',
        },
        {
          // Le SSR n'est PAS actif : ne pas le présenter comme un acquis
          type: 'text',
          body: 'Le rendu côté serveur (SSR) serait surtout utile aux pages publiques : contenu visible plus tôt, meilleur référencement et aperçus de partage plus fiables. Son point d’entrée est préparé avec Inertia. Je ne l’ai pas encore activé, car il ajoute un processus Node à héberger et à surveiller.',
        },
        {
          type: 'text',
          title: 'Performance',
          body: 'Chaque page charge son propre code JavaScript. Les fichiers sont compressés en Brotli dès le build et gardés en cache par le navigateur. L’image principale de l’accueil est préchargée, et les requêtes sont limitées pour économiser les données mobiles.',
        },
        {
          type: 'text',
          title: 'Ce que ces choix m’ont appris',
          body: 'Ce projet m’a appris à choisir une architecture adaptée au besoin : assez simple pour être maintenue facilement, assez rigoureuse pour gérer des paiements et des réservations.',
        },
      ],
    },

    /* 7. Difficulté ---------------------------------------------------- */
   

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
