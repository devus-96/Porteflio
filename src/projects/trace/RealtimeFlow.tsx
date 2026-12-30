import React from 'react';
import StepFlow from '../../components/project/StepFlow';

const STEPS = [
  { title: 'Nouvel événement' },
  { title: 'Serveur Node.js' },
  { title: 'Server-Sent Events' },
  { title: 'Nouvelle ligne dans le tableau' },
];

/** Arrivée d'un événement dans le tableau, sans recharger la page. */
const RealtimeFlow: React.FC = () => <StepFlow label="Affichage d’un événement en temps réel" steps={STEPS} />;

export default RealtimeFlow;
