import type { Project } from '../types';

export const projetAcademique: Project = {
  slug: 'projet-academique',
  order: 10,
  title: '[À REMPLACER] Projet académique',
  tagline: '[À REMPLACER] Une phrase qui résume ce que le projet démontre.',
  type: 'academique',
  status: 'Projet académique',
  featured: false,
  role: '[À REMPLACER] Chef de projet et développeur back-end dans une équipe de 4.',
  stack: ['Python', 'FastAPI', 'Docker'],
  year: '2024',
  links: {
    github: 'https://github.com/', // [À REMPLACER] dépôt public
    demo: 'https://www.loom.com/share/', // [À REMPLACER] vidéo de démo
  },
  academic: {
    objective: '[À REMPLACER] Objectif pédagogique du projet et compétences évaluées.',
    howToRun: `# [À REMPLACER]
git clone https://github.com/<utilisateur>/<depot>.git
cd <depot>
docker compose up --build`,
  },
};

