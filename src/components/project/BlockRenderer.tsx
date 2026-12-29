import React from 'react';
import type { Block } from '../../projects';
import Callout from './blocks/Callout';
import DiagramBlock from './blocks/DiagramBlock';
import FeatureGrid from './blocks/FeatureGrid';
import ListBlock from './blocks/ListBlock';
import MediaBlock from './blocks/MediaBlock';
import ProgressBlock from './blocks/ProgressBlock';
import ScreensBlock from './blocks/ScreensBlock';
import StackBlock from './blocks/StackBlock';
import StatGrid from './blocks/StatGrid';
import TextBlock from './blocks/TextBlock';

/** Associe chaque type de bloc à son composant. */
const BlockRenderer: React.FC<{ block: Block }> = ({ block }) => {
  switch (block.type) {
    case 'text':
      return <TextBlock block={block} />;
    case 'list':
      return <ListBlock block={block} />;
    case 'stats':
      return <StatGrid block={block} />;
    case 'features':
      return <FeatureGrid block={block} />;
    case 'media':
      return <MediaBlock block={block} />;
    case 'screens':
      return <ScreensBlock block={block} />;
    case 'diagram':
      return <DiagramBlock block={block} />;
    case 'progress':
      return <ProgressBlock block={block} />;
    case 'stack':
      return <StackBlock block={block} />;
    case 'callout':
      return <Callout block={block} />;
    case 'custom': {
      const Custom = block.component;
      return <Custom />;
    }
  }
};

export default BlockRenderer;
