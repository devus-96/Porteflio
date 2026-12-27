import type { Project } from '../types';

export const prototypeFigma: Project = {
  slug: 'prototype-figma',
  order: 10,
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
};

