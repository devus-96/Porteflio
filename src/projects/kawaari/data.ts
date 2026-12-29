import type { Project, Shot } from '../types';
import cover from '../../assets/projet/kawaari.webp';

/*
 * Écrans tirés de src/assets/kawaari/ (430 x 932), convertis en WebP dans public/projects/kawaari/.
 * TODO : l'écran « statistics » fourni est vide ; la fiche produit le remplace dans l'étape 2.
 */

const ASSETS = '/projects/kawaari';

const screen = (file: string, title: string, caption: string, alt: string): Shot => ({
  src: `${ASSETS}/${file}.webp`,
  title,
  caption,
  alt,
  width: 430,
  height: 932,
});

export const kawaari: Project = {
  slug: 'kawaari',
  order: 5,
  title: 'Kawaari',
  tagline: 'Une messagerie pensée pour vendre : discuter, gérer son stock, suivre commandes et livraisons.',
  type: 'prototype',
  status: 'Prototype',
  badge: 'Hackathon, Douala 2024',
  featured: false,
  role: 'Développeur frontend',
  stack: ['React', 'PHP', 'Laravel', 'MySQL'],
  year: '2024',
  cover,
  links: {},

  /* 1. En-tête --------------------------------------------------------- */
  team: {
    src: `${ASSETS}/equipe.webp`,
    alt: 'L’équipe de Kawaari au travail pendant le hackathon : cinq personnes autour d’une table, chacune devant son ordinateur portable.',
    caption: 'Pendant les 48 heures du hackathon.',
    width: 1280,
    height: 960,
  },
  media: {
    poster: {
      src: `${ASSETS}/hero.webp`,
      alt: 'Écran de démarrage de Kawaari, avec son logo sur fond vert, entouré de la liste des conversations et du détail d’une commande.',
      width: 1600,
      height: 1000,
    },
  },

  sections: [
    /* 2. Le défi ------------------------------------------------------- */
    {
      id: 'defi',
      title: 'Défi',
      heading: 'Le défi',
      blocks: [
        {
          type: 'text',
          body: 'Les défis des étapes régionales du hackathon s’articulaient autour des grands axes du sommet national : l’innovation numérique et l’entrepreneuriat au service du développement durable. Les sous-thèmes étaient adaptés aux réalités locales : fintech, inclusion financière, agritech, santé, éducation, énergie ou gestion urbaine.',
        },
      ],
    },

    /* 3. Le parcours --------------------------------------------------- */
    {
      id: 'parcours',
      title: 'Parcours',
      heading: 'De la discussion à la livraison',
      blocks: [
        { type: 'text', title: '1. Discuter', body: 'Le client contacte le vendeur au sujet d’un produit.' },
        {
          type: 'screens',
          shots: [
            screen(
              'conversations',
              'Conversations',
              'Tous les échanges avec les clients.',
              'Liste des conversations : photo et nom du client, début du message, heure et statut.',
            ),
            screen(
              'discussion',
              'Discussion',
              'La réponse part ici via WhatsApp.',
              'Discussion ouverte avec un client intéressé par un produit, avec la mention « reply via whatsapp » au-dessus du clavier.',
            ),
          ],
        },
        { type: 'text', title: '2. Gérer le stock', body: 'Le vendeur suit ses produits et leur disponibilité.' },
        {
          type: 'screens',
          shots: [
            screen(
              'stock',
              'Stock',
              'Chaque produit affiche sa disponibilité.',
              'Inventaire, onglet stock : liste de produits avec référence, description et mention « not available ».',
            ),
            screen(
              'produit',
              'Fiche produit',
              'Description et quantité, à modifier ou à supprimer.',
              'Fiche d’un ordinateur portable : nom, description, quantité de 30, boutons pour modifier ou supprimer le produit.',
            ),
          ],
        },
        { type: 'text', title: '3. Commander', body: 'La commande réunit produits, paiement et client.' },
        {
          type: 'screens',
          shots: [
            screen(
              'commandes',
              'Commandes',
              'Date, paiement et état de livraison.',
              'Liste des commandes : numéro, client, mode de paiement, date et état de livraison.',
            ),
            screen(
              'commande',
              'Détail d’une commande',
              'Produits, paiement et client sur un seul écran.',
              'Détail d’une commande : trois lignes de produits avec prix, mode de paiement, partenaires de livraison et de paiement, puis coordonnées du client.',
            ),
          ],
        },
        { type: 'text', title: '4. Livrer', body: 'Le livreur voit l’adresse, vérifie le colis et confirme.' },
        {
          type: 'screens',
          shots: [
            screen(
              'livraisons',
              'Livraisons',
              'Les colis à livrer, avec leur adresse.',
              'Liste des livraisons : numéro, boutique, adresse à Douala et date prévue ; la première est livrée.',
            ),
            screen(
              'livraison',
              'Détail d’une livraison',
              'La boutique, le client et le colis.',
              'Détail d’une livraison : informations de la boutique, du client et du colis, et bouton pour commencer.',
            ),
            screen(
              'verification',
              'Vérification par photo',
              'Le colis est comparé aux photos du produit.',
              'Deuxième étape sur quatre de la livraison : trois photos du produit et une case pour confirmer que le colis reçu correspond.',
            ),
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
          title: 'Fiche technique',
          groups: [
            { group: 'Front', items: ['React', 'PWA'] },
            { group: 'Serveur', items: ['PHP', 'Laravel'] },
            { group: 'Données', items: ['MySQL'] },
          ],
        },
      ],
    },

    /* 5. L'expérience du hackathon ------------------------------------- */
    {
      id: 'hackathon',
      title: 'Hackathon',
      heading: 'L’expérience du hackathon',
      blocks: [
        {
          type: 'text',
          title: 'Ce qui a été réalisé',
          body: 'Dans le temps imparti : le front de l’application, sous forme de PWA fonctionnelle, et un serveur Laravel simple.',
        },
        {
          type: 'text',
          title: 'La difficulté',
          body: 'Réaliser le prototype d’un projet en 48 heures.',
        },
        {
          type: 'text',
          title: 'Ce que j’ai appris',
          body: 'J’ai amélioré mes compétences en développement web, et travaillé pour la deuxième fois sur une PWA fonctionnelle.',
        },
      ],
    },
  ],
};
