import type { Project } from '../types';
import cover from '../../assets/projet/aquacam.png';
import frame from '../../assets/projet/frame/aquacam.webp';

/*
 * Contenu : src/document/aquacam-page-detail.md
 * et src/document/captures-portfolio/dashboard-admin.md (dashboard et section Technique)
 * Les points encore ouverts du document sont signalés par « TODO » et ne sont pas affichés.
 * Captures tirées de src/assets/profip/, réduites en WebP dans public/projects/aquacam/.
 * Celles du dashboard viennent d'un jeu de données fictives (adresses en .test).
 */

const ASSETS = '/projects/aquacam';
const HOST = 'aquacam.net';

export const aquacam: Project = {
  slug: 'aquacam',
  order: 30,
  title: 'AQUACAM',
  tagline: 'Une plateforme pour relier les acteurs de l’aquaculture au Cameroun.',
  type: 'entreprise',
  status: 'En production',
  featured: true,
  role: 'Développeur frontend et backend',
  // Preact d'après dashboard-admin.md et le schéma d'architecture (l'autre document dit « React »)
  stack: ['Laravel', 'Preact', 'TypeScript', 'Tailwind CSS', 'MySQL'],
  year: '2026',
  period: 'Avril à juillet 2026',
  cover,
  frame,
  links: { site: `https://${HOST}/` },
  privateCode: true,

  /* 1. En-tête --------------------------------------------------------- */
  linkCard: {
    href: `https://${HOST}/`,
    label: 'Voir le site',
    description: 'Le site web vitrine de la plateforme',
    thumbnail: `${ASSETS}/accueil.webp`,
  },
  media: {
    // TODO : refaire les captures du site web, elles portent l'ancien nom « ProFip »
    poster: {
      src: `${ASSETS}/accueil.webp`,
      alt: 'Page d’accueil du site : titre « La plateforme digitale de l’aquaculture au Cameroun », boutons « Télécharger l’application » et « Commencer maintenant », et photo d’un pisciculteur consultant son téléphone devant des bassins.',
      width: 1434,
      height: 812,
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
          body: 'Le Cameroun dispose de nombreux plans d’eau favorables à l’aquaculture, mais l’information circule peu entre les acteurs de la filière.',
        },
      ],
    },

    /* 3. Problème ------------------------------------------------------ */
    {
      id: 'probleme',
      title: 'Problème',
      blocks: [
        {
          type: 'list',
          items: [
            'Aucune plateforme centrale pour relier les échanges commerciaux, l’information technique et les services d’appui.',
            'Des producteurs qui trouvent difficilement des fournisseurs fiables et des débouchés.',
          ],
        },
      ],
    },

    /* 4. La plateforme ------------------------------------------------- */
    {
      id: 'plateforme',
      title: 'La plateforme',
      blocks: [
        {
          type: 'features',
          items: [
            { title: 'Site web vitrine', text: 'Pour le grand public et les partenaires.' },
            { title: 'Dashboard admin', text: 'Pour les gestionnaires.' },
            { title: 'Application mobile (Android, iOS)', text: 'Pour les acteurs de la filière.' },
            { title: 'Serveur central (API)', text: 'Relie l’ensemble.' },
          ],
        },
        {
          type: 'text',
          body: 'La plateforme est pensée pour 14 catégories d’acteurs. L’application mobile est publiée ; elle a été réalisée par d’autres développeurs.',
        },
      ],
    },

    /* 5. Mon rôle ------------------------------------------------------ */
    {
      id: 'mon-role',
      title: 'Mon rôle',
      blocks: [
        {
          type: 'text',
          body: 'J’ai développé le frontend du site web et du dashboard d’administration. Côté backend, j’ai travaillé avec un collègue sur la majeure partie des fonctionnalités du dashboard.',
        },
        {
          type: 'stack',
          title: 'Fiche technique',
          groups: [
            { group: 'Interface', items: ['Preact', 'TypeScript', 'Tailwind CSS', 'Chart.js'] },
            { group: 'API', items: ['Laravel', 'Sanctum'] },
            { group: 'Données', items: ['MySQL'] },
            { group: 'Déploiement', items: ['GitHub Actions', 'Nginx'] },
          ],
        },
      ],
    },

    /* 6. Solution ------------------------------------------------------ */
    {
      id: 'solution',
      title: 'Solution',
      blocks: [
        {
          type: 'text',
          title: 'Site web',
          body: 'Il présente le projet, ses objectifs, ses cibles et ses avantages.',
        },
        {
          // TODO : ajouter une vue mobile du site.
          // La page « Marché & Demandes » est écartée : ses photos sont des images de remplissage.
          type: 'media',
          shots: [
            {
              src: `${ASSETS}/site-accueil.webp`,
              alt: 'Suite de la page d’accueil : les défis du secteur, la solution proposée, puis les fonctionnalités clés (fil d’actualité, marketplace, demandes, messagerie, groupes).',
              title: 'Accueil',
              caption: 'Les défis du secteur, la solution et les fonctionnalités clés.',
              path: HOST,
              width: 1434,
              height: 1700,
            },
            {
              src: `${ASSETS}/site-fonctionnement.webp`,
              alt: 'Page « Comment ça marche ? » : quatre étapes illustrées par des écrans de téléphone, de l’inscription à la conclusion d’une transaction.',
              title: 'Fonctionnement',
              caption: 'Les quatre étapes, illustrées par des écrans de l’application mobile.',
              path: `${HOST}/functioning.html`,
              width: 1600,
              height: 1417,
            },
          ],
        },
        {
          type: 'text',
          title: 'Dashboard : comptes et administration',
          body: 'L’équipe retrouve un compte par recherche ou par filtres. Sa fiche réunit le profil, l’activité, les signalements et les sanctions, pour décider d’un avertissement, d’une suspension ou d’une réactivation. Un membre rejoint l’équipe par une invitation par e-mail, valable 7 jours, avec l’un des trois rôles : super admin, administrateur en lecture seule ou modérateur. Le menu n’affiche que les pages autorisées.',
        },
        {
          type: 'media',
          shots: [
            {
              src: `${ASSETS}/admin-utilisateurs.webp`,
              alt: 'Liste des utilisateurs du dashboard : recherche, filtres par statut, région et catégorie, puis tableau paginé. Données de démonstration.',
              title: 'Utilisateurs',
              caption: 'Recherche, filtres et liste paginée (données de démonstration).',
              path: 'Dashboard / Utilisateurs',
              width: 1600,
              height: 1624,
            },
            {
              // Téléphone masqué
              src: `${ASSETS}/admin-utilisateur.webp`,
              alt: 'Fiche d’un utilisateur : boutons « Suspendre » et « Contacter », informations du compte, publications et activité récentes, signalements. Données de démonstration.',
              title: 'Fiche utilisateur',
              caption: 'Profil, activité, signalements et suspension du compte (données de démonstration).',
              path: 'Dashboard / Utilisateurs / Détail',
              width: 1600,
              height: 1888,
            },
          ],
        },
        {
          type: 'media',
          shots: [
            {
              src: `${ASSETS}/admin-parametres.webp`,
              alt: 'Paramètres du dashboard : onglets « Administrateurs », « Invitations » et « Profil », bouton « Inviter un administrateur » et liste des administrateurs. Données de démonstration.',
              title: 'Paramètres',
              caption: 'Les administrateurs, leurs invitations et le profil (données de démonstration).',
              path: 'Dashboard / Paramètres',
              width: 1600,
              height: 1126,
            },
          ],
        },
        {
          // La page « Publicités » existe mais n'est pas dans le menu : elle n'est pas citée ici.
          type: 'text',
          title: 'Dashboard : suivi de l’activité',
          body: 'Tous les écrans sont terminés. Le tableau de bord et l’analytique suivent l’évolution de la plateforme sur la période choisie. Les données du marché comparent volumes et prix par région et par catégorie. La modération traite les signalements, et les notifications s’adressent à tous ou à une cible précise.',
        },
        {
          type: 'media',
          shots: [
            {
              src: `${ASSETS}/admin-tableau-de-bord.webp`,
              alt: 'Tableau de bord : indicateurs clés, activité par jour, nouveaux utilisateurs par catégorie, volume des échanges, répartition géographique et activité récente. Données de démonstration.',
              title: 'Tableau de bord',
              caption: 'Indicateurs, graphiques et activité récente, actualisée toutes les 60 secondes (données de démonstration).',
              path: 'Dashboard / Tableau de bord',
              width: 1600,
              height: 1648,
            },
          ],
        },
        {
          type: 'media',
          shots: [
            {
              src: `${ASSETS}/admin-moderation.webp`,
              alt: 'Modération des contenus : liste des signalements avec leur statut, et détail du signalement sélectionné avec les actions possibles. Données de démonstration.',
              title: 'Modération',
              caption: 'Les contenus signalés et les actions possibles (données de démonstration).',
              path: 'Dashboard / Modération',
              width: 1600,
              height: 1879,
            },
            {
              src: `${ASSETS}/admin-donnees.webp`,
              alt: 'Données du marché : filtres, volume de production, prix moyen, répartition par catégorie et tableau des opportunités par région, avec export CSV. Données de démonstration.',
              title: 'Données et exports',
              caption: 'Volumes et prix par catégorie et par région, avec export CSV (données de démonstration).',
              path: 'Dashboard / Données & exports',
              width: 1600,
              height: 1837,
            },
            {
              src: `${ASSETS}/admin-analytique.webp`,
              alt: 'Analytique : évolution des utilisateurs, interactions sur la plateforme et taux de conversion sur la période choisie. Données de démonstration.',
              title: 'Analytique',
              caption: 'Utilisateurs, interactions et taux de conversion (données de démonstration).',
              path: 'Dashboard / Analytique',
              width: 1600,
              height: 1596,
            },
            {
              src: `${ASSETS}/admin-notifications.webp`,
              alt: 'Notifications : formulaire de diffusion avec titre, message, audience et lien, et historique des envois. Données de démonstration.',
              title: 'Notifications',
              caption: 'Envoi à tout ou partie des utilisateurs, et historique (données de démonstration).',
              path: 'Dashboard / Notifications',
              width: 1600,
              height: 1126,
            },
          ],
        },
      ],
    },

    /* 7. Technique ----------------------------------------------------- */
    {
      id: 'technique',
      title: 'Technique',
      blocks: [
        {
          type: 'text',
          title: 'Une API unique',
          body: 'Une API unique sert le site, le dashboard et l’application mobile.',
        },
        {
          type: 'text',
          title: 'Toutes les règles sont vérifiées par l’API',
          body: 'Le dashboard est une application Preact et TypeScript reliée à une API Laravel. Chaque requête passe par le contrôle d’accès avant d’atteindre les services métier.',
        },
        {
          type: 'diagram',
          src: `${ASSETS}/schema-architecture.webp`,
          alt: 'Schéma d’architecture : le dashboard appelle l’API Laravel en HTTPS avec un jeton Sanctum ; la requête passe par le contrôle d’accès, puis par les services métier, reliés à MySQL et à un serveur temps réel qui pousse les notifications aux utilisateurs.',
          title: 'Architecture',
          caption: 'L’interface ne décide de rien : elle affiche ce que l’API autorise.',
          width: 2400,
          height: 270,
          minWidth: 1000,
        },
        {
          type: 'text',
          title: 'Des droits précis, sans multiplier les rôles',
          body: 'Chaque rôle porte un arbre de permissions, comme read.report ou mutate.post.delete. L’API fusionne les rôles d’un utilisateur et vérifie chaque route. Personne ne peut se sanctionner soi-même ni sanctionner un super admin.',
        },
        {
          type: 'diagram',
          src: `${ASSETS}/schema-permissions.webp`,
          alt: 'Arbre de décision : un compte suspendu reçoit une erreur 403 et son jeton est révoqué ; sinon les permissions sont fusionnées, puis vérifiées. Sans la permission, ou si la cible ne peut pas être modérée, l’accès est refusé ; sinon l’action est exécutée.',
          title: 'Contrôle des permissions',
          caption: 'Un arbre plutôt qu’une liste de rôles permet d’ajouter un droit à une seule personne sans créer un nouveau rôle.',
          width: 1226,
          height: 2400,
          minWidth: 480,
          maxWidth: 620,
        },
        {
          type: 'text',
          title: 'Une décision traite tous les signalements',
          body: 'Quand un contenu est masqué, tous ses signalements sont mis à jour dans la même transaction. L’action est inscrite dans un journal d’audit et l’auteur est prévenu.',
        },
        {
          type: 'diagram',
          src: `${ASSETS}/schema-moderation.webp`,
          alt: 'Diagramme de séquence : le modérateur masque un contenu ; dans une seule transaction, l’API met à jour tous ses signalements et masque le contenu. Elle écrit ensuite le journal d’audit, prévient l’auteur et renvoie le nombre de signalements mis à jour.',
          title: 'Traitement d’un signalement',
          caption: 'La transaction évite un contenu masqué dont les signalements resteraient « en attente » si une étape échoue.',
          width: 2075,
          height: 1074,
          minWidth: 720,
        },
        // Schémas 4 (statistiques) et 5 (notifications) : réservés à une page détaillée ou à un entretien
      ],
    },

    /* 8. Difficulté ---------------------------------------------------- */
    {
      id: 'difficulte',
      title: 'Difficulté',
      heading: 'Travailler à deux sur le même backend',
      blocks: [
        {
          type: 'callout',
          title: 'Se coordonner',
          body: 'La principale difficulté a été la coordination avec mon collègue.',
          details: [
            { label: 'Solution', text: 'nous avons mis en place la méthode Agile.' },
            // TODO : pratiques réellement appliquées (sprints, tableau de tâches, revue de code…)
            // TODO : { label: 'Résultat', text: ce qui s'est amélioré }
          ],
        },
      ],
    },

    // TODO : 9. Bilan, « Ce que je retiens » (section à ajouter quand le texte est écrit)
  ],
};
