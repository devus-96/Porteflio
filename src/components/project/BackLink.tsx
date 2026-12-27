import React from 'react';
import { Link } from 'react-router';
import { ArrowIcon, FOCUS_RING } from '../ProjectMeta';

const BackLink: React.FC = () => (
  <Link
    to="/projets"
    className={`inline-flex items-center gap-2 rounded-sm text-sm text-[var(--project-body)] transition-colors hover:text-[var(--project-heading)] ${FOCUS_RING}`}
  >
    <ArrowIcon diagonal={false} className="h-4 w-4 rotate-180" />
    Tous les projets
  </Link>
);

export default BackLink;
