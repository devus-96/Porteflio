import React from 'react';
import StepFlow from '../../components/project/StepFlow';

const STEPS = [
  { title: 'Choix du tarif' },
  { title: 'Paiement Mobile Money' },
  { title: 'Confirmation' },
  { title: 'Billet PDF par e-mail' },
];

/** Parcours d'une réservation. */
const PaymentFlow: React.FC = () => <StepFlow label="Parcours d’une réservation" steps={STEPS} />;

export default PaymentFlow;
