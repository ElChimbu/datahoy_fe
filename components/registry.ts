// Registry that tries to load components from a remote UI package (@mi-org/ui)
// If the remote package is not available (development), falls back to local components.
// This allows you to switch to a private npm package later without changing the orchestrator.

/* eslint-disable import/no-extraneous-dependencies, @typescript-eslint/no-var-requires */
import React from 'react';
// Local components (fallback)
import { Hero } from '@/components/components/Hero';
import { ArticleCard } from '@/components/components/ArticleCard';
import { ArticleList } from '@/components/components/ArticleList';
import { Section } from '@/components/components/Section';
import { Text } from '@/components/components/Text';
import { Image } from '@/components/components/Image';
import { Container } from '@/components/components/Container';
// Create a local HeaderGlobal component
import { HeaderGlobal } from '../node_modules/datahoy-ui/src/components/organisms/index';

type ComponentTypeName =
  | 'Hero'
  | 'ArticleCard'
  | 'ArticleList'
  | 'Section'
  | 'Text'
  | 'Image'
  | 'Container'
  | 'HeaderGlobal'
  | string; // allow unknown types (will be handled as missing in renderer)

let remote: Record<string, React.ComponentType<any>> | null = null;
try {
  // Fallback to @mi-org/ui if datahoy-ui is not available
  const pkg = require('@mi-org/ui');
  if (pkg && typeof pkg === 'object') {
    remote = pkg;
  }
} catch (e2) {
  // Remote packages not available — fallback to local (expected in development)
  console.warn('Remote UI packages (@mi-org/ui) not found, using local components');
  remote = null;
}

export const componentMap: Record<ComponentTypeName, React.ComponentType<any>> = {
  Hero: (remote && (remote.Hero as React.ComponentType<any>)) || Hero,
  ArticleCard: (remote && (remote.ArticleCard as React.ComponentType<any>)) || ArticleCard,
  ArticleList: (remote && (remote.ArticleList as React.ComponentType<any>)) || ArticleList,
  Section: (remote && (remote.Section as React.ComponentType<any>)) || Section,
  Text: (remote && (remote.Text as React.ComponentType<any>)) || Text,
  Image: (remote && (remote.Image as React.ComponentType<any>)) || Image,
  Container: (remote && (remote.Container as React.ComponentType<any>)) || Container,
  HeaderGlobal: (remote && (remote.HeaderGlobal as React.ComponentType<any>)) || HeaderGlobal,
};

export default componentMap;
