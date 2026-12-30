import React from 'react';
import StepFlow from '../../components/project/StepFlow';

/* TODO : à vérifier avec l'équipe. N'ajouter « Analyse » ou « Alerte » que si l'étape existait. */
const STEPS = [
  { title: 'Machines et applications' },
  { title: 'Serveur Node.js' },
  { title: 'Server-Sent Events' },
  { title: 'Interface' },
];

/** Trajet des journaux, de la machine à l'écran. */
const LogFlow: React.FC = () => <StepFlow label="Trajet des journaux" steps={STEPS} />;

export default LogFlow;
