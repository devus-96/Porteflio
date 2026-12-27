import React from 'react';
import type { FeatureBlock, Shot } from '../../projects';
import { CroppedShot } from './FeatureBlock';

/**
 * Carte compacte pour les fonctionnalités secondaires (au-delà des trois plus fortes).
 * La vignette ouvre la visionneuse ; les vues Admin restent accessibles en y naviguant.
 */
const FeatureCard: React.FC<{
  feature: FeatureBlock;
  onOpenShot: (shot: Shot) => void;
  enlargeLabel?: string;
}> = ({ feature, onOpenShot, enlargeLabel = 'agrandir' }) => (
  <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--project-border)] bg-[var(--bg-surface)]">
    <CroppedShot
      shot={feature.visitor}
      onOpen={onOpenShot}
      enlargeLabel={enlargeLabel}
      className="border-b border-[var(--project-border)]"
    />
    <div className="flex flex-1 flex-col p-5">
      <h4 className="text-lg font-bold text-[var(--project-heading)]">{feature.title}</h4>
      <p className="mt-2 text-sm leading-relaxed text-[var(--project-body)]">{feature.summary}</p>
    </div>
  </article>
);

export default FeatureCard;
