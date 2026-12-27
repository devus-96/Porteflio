import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router';
import Footer, { FOOTER_LABELS_FR } from '../components/Footer';
import Navbar, { NAVBAR_LABELS_FR } from '../components/Navbar';
import { FOCUS_RING } from '../components/ProjectMeta';
import ClassicProjectLayout from '../components/project/ClassicProjectLayout';
import ProjectLayout from '../components/project/ProjectLayout';
import { BODY, HEADING } from '../components/project/styles';
import { getProjectBySlug } from '../projects';

const NotFound: React.FC = () => (
  <div className="project-page flex min-h-screen flex-col" lang="fr">
    <Navbar labels={NAVBAR_LABELS_FR} />
    <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col items-start justify-center px-6 py-24">
      <p aria-hidden="true" className="text-8xl font-extrabold tracking-tighter text-[var(--project-label)] opacity-40 sm:text-9xl">
        404
      </p>
      <h1 className={`mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl ${HEADING}`}>Ce projet n’existe pas.</h1>
      <p className={`mt-3 max-w-md ${BODY}`}>Le lien est peut-être ancien ou mal copié. Tous les projets sont listés sur la page Projets.</p>
      <Link
        to="/projets"
        className={`mt-8 rounded-full bg-[var(--btn-light)] px-6 py-3 text-sm font-bold text-[#111] hover:bg-[var(--btn-light-hover)] ${FOCUS_RING}`}
      >
        Voir tous les projets
      </Link>
    </main>
    <Footer labels={FOOTER_LABELS_FR} />
  </div>
);

const ProjectPage: React.FC = () => {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);

  // Titre d'onglet et langue du document (le reste du site est en anglais)
  useEffect(() => {
    const root = document.documentElement;
    const previousTitle = document.title;
    const previousLang = root.lang;
    document.title = project ? `${project.title} · Projets` : 'Projet introuvable';
    root.lang = 'fr';
    return () => {
      document.title = previousTitle;
      root.lang = previousLang;
    };
  }, [project]);

  if (!project) return <NotFound />;

  // key : vidéo, sommaire et visionneuse repartent de zéro à chaque projet
  return project.sections ? (
    <ProjectLayout key={project.slug} project={project} sections={project.sections} />
  ) : (
    <ClassicProjectLayout key={project.slug} project={project} />
  );
};

export default ProjectPage;
