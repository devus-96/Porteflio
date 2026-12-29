import React from 'react';
import type { Project, Section } from '../../projects';
import Footer, { FOOTER_LABELS_FR } from '../Footer';
import Navbar, { NAVBAR_LABELS_FR } from '../Navbar';
import HeroMedia from './HeroMedia';
import NextProject from './NextProject';
import ProjectHeader from './ProjectHeader';
import ProjectSection from './ProjectSection';
import ProjectToc from './ProjectToc';

/** Page de détail en blocs : sommaire à gauche, contenu décrit par `sections` à droite. */
const ProjectLayout: React.FC<{ project: Project; sections: Section[] }> = ({ project, sections }) => (
  <div className="project-page flex min-h-screen flex-col" lang="fr">
    <Navbar labels={NAVBAR_LABELS_FR} />

    <div className="mx-auto w-full max-w-7xl flex-1 px-6 pb-16 lg:grid lg:grid-cols-[10rem_minmax(0,1fr)] lg:gap-16 lg:pt-12">
      <ProjectToc sections={sections} />

      <main className="min-w-0 pt-8 lg:pt-0">
        <ProjectHeader project={project} />
        {project.media ? (
          <div className="my-12 md:my-16">
            <HeroMedia media={project.media} title={project.title} />
            {project.media.caption && (
              <p className="mt-3 text-sm leading-relaxed text-[var(--project-body)]">{project.media.caption}</p>
            )}
          </div>
        ) : (
          <div className="h-12 md:h-16" />
        )}
        {sections.map((section) => (
          <ProjectSection key={section.id} section={section} />
        ))}
        <NextProject project={project} />
      </main>
    </div>

    <Footer labels={FOOTER_LABELS_FR} showCta={false} />
  </div>
);

export default ProjectLayout;
