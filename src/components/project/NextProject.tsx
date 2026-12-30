import React from 'react';
import { Link } from 'react-router';
import { getNextProject, projectPath, type Project } from '../../projects';
import { CONTACT_HREF } from '../../site';
import { ArrowIcon, FOCUS_RING, PrivateCodeNote } from '../ProjectMeta';
import { BODY, HEADING, LABEL } from './styles';

/** Fin de page : projet suivant et contact. */
const NextProject: React.FC<{ project: Project }> = ({ project }) => {
  const next = getNextProject(project);
  return (
    <footer className="border-t border-[var(--project-border)] pt-12">
      <div className="grid gap-6 md:grid-cols-2">
        {next && (
          <nav aria-label="Autres projets">
            <Link
              to={projectPath(next)}
              rel="next"
              className={`group flex h-full flex-col justify-between gap-6 rounded-2xl border border-[var(--project-border)] p-6 transition-colors hover:border-[var(--project-heading)] ${FOCUS_RING}`}
            >
              <span className={LABEL}>Projet suivant</span>
              <span className="flex items-center justify-between gap-4">
                <span className={`text-2xl font-extrabold tracking-tight ${HEADING}`}>{next.title}</span>
                <ArrowIcon
                  diagonal={false}
                  className="h-6 w-6 shrink-0 text-[var(--project-body)] transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
                />
              </span>
            </Link>
          </nav>
        )}

        <div className="flex flex-col justify-between gap-6 rounded-2xl border border-[var(--project-border)] bg-[var(--bg-surface)] p-6">
          <div>
            <h2 className={`text-xl font-bold ${HEADING}`}>Un projet du même genre en tête ?</h2>
            <p className={`mt-2 ${BODY}`}>Décrivez-moi votre besoin : je vous dis comment je m’y prendrais.</p>
          </div>
          <a
            href={CONTACT_HREF}
            className={`inline-flex w-fit items-center gap-2 rounded-full bg-[var(--btn-light)] px-5 py-2.5 text-sm font-bold text-[#111] transition-colors hover:bg-[var(--btn-light-hover)] ${FOCUS_RING}`}
          >
            Me contacter
            <ArrowIcon diagonal={false} />
          </a>
        </div>
      </div>

      {project.privateCode && (
        <div className="mt-6">
          <PrivateCodeNote>Code privé (projet client) : je peux le présenter en entretien.</PrivateCodeNote>
        </div>
      )}
    </footer>
  );
};

export default NextProject;
