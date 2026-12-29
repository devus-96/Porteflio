import React from 'react';
import StepFlow from '../../components/project/StepFlow';

const STEPS = [
  { title: 'Navigateur' },
  { title: 'Nginx' },
  { title: 'Laravel', detail: 'Session, droits, logique métier' },
  { title: 'Inertia' },
  { title: 'Page React' },
];

/** Parcours d'une requête dans l'application. */
const RequestFlow: React.FC = () => <StepFlow label="Parcours d’une requête" steps={STEPS} />;

export default RequestFlow;
