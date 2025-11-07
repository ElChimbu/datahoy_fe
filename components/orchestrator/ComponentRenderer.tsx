'use client';

import React from 'react';
import { ComponentDefinition, ComponentType } from '@/types/page';
import { Hero } from '@/components/components/Hero';
import { ArticleCard } from '@/components/components/ArticleCard';
import { ArticleList } from '@/components/components/ArticleList';
import { Section } from '@/components/components/Section';
import { Text } from '@/components/components/Text';
import { Image } from '@/components/components/Image';
import { Container } from '@/components/components/Container';

/**
 * Mapa de componentes disponibles
 * Cada componente debe estar registrado aquí para poder ser renderizado
 */
const componentMap: Record<ComponentType, React.ComponentType<any>> = {
  Hero,
  ArticleCard,
  ArticleList,
  Section,
  Text,
  Image,
  Container,
};

interface ComponentRendererProps {
  component: ComponentDefinition;
}

/**
 * ComponentRenderer - Orchestrator que renderiza componentes dinámicamente
 * desde definiciones JSON
 */
export function ComponentRenderer({ component }: ComponentRendererProps) {
  const Component = componentMap[component.type];

  if (!Component) {
    console.warn(`Component type "${component.type}" not found`);
    return (
      <div className="p-4 bg-red-100 border border-red-400 text-red-700 rounded">
        Component type "{component.type}" is not registered
      </div>
    );
  }

  // Si el componente tiene hijos, los renderizamos recursivamente
  if (component.children && component.children.length > 0) {
    return (
      <Component {...component.props} id={component.id}>
        {component.children.map((child) => (
          <ComponentRenderer key={child.id} component={child} />
        ))}
      </Component>
    );
  }

  return <Component {...component.props} id={component.id} />;
}
