'use client';

import React from 'react';
import { ComponentDefinition, ComponentType } from '@/types/page';
import componentMap from '@/components/registry';

/**
 * Mapa de componentes disponibles
 * Cada componente debe estar registrado aquí para poder ser renderizado
 */
interface ComponentRendererProps {
  component: ComponentDefinition;
}

function isValidComponentDef(c: any): c is ComponentDefinition {
  if (!c || typeof c !== 'object') return false;
  if (typeof c.id !== 'string' || typeof c.type !== 'string') return false;
  if (c.props && typeof c.props !== 'object') return false;
  if (c.children && !Array.isArray(c.children)) return false;
  return true;
}

/**
 * Maps backend component props to the expected component interface
 * @param componentType The component type or display_name
 * @param backendProps Props from backend including metadata
 */
function mapComponentProps(componentType: string, backendProps: any) {
  // Remove metadata fields that shouldn't be passed to the component
  const { version, category, display_name, subElements, ...cleanProps } = backendProps || {};
  
  // Handle specific component mappings
  switch (componentType) {
    case 'HeaderGlobal':
      return {
        ...cleanProps,
        navItems: subElements?.map((item: any) => ({
          href: item.href,
          label: item.subelement_name,
          ...item.options
        })) || [],
        // Map any other specific props for HeaderGlobal
        date: cleanProps.date,
        searchPlaceholder: cleanProps.searchPlaceholder,
        showSubscribe: cleanProps.showSubscribe,
        subscribeLabel: "hola",
      };
    default:
      return cleanProps;
  }
}

/**
 * ComponentRenderer - Orchestrator que renderiza componentes dinámicamente
 * desde definiciones JSON proporcionadas por el backend.
 * Ahora consume `componentMap` desde `components/registry` para soportar
 * componentes remotos (paquete npm) o locales.
 * 
 * Soporta tanto 'type' como 'display_name' para identificar componentes.
 */
export function ComponentRenderer({ component }: ComponentRendererProps) {
  if (!isValidComponentDef(component)) {
    console.error('Invalid component definition:', component);
    return (
      <div className="p-4 bg-red-100 border border-red-400 text-red-700 rounded">
        Invalid component definition
      </div>
    );
  }

  // Use display_name if available, fallback to type
  const componentType = (component as any).props?.display_name || component.type;
  const Component = componentMap[componentType as ComponentType];

  if (!Component) {
    console.warn(`Component type "${componentType}" not found in registry`);
    return (
      <div className="p-4 bg-yellow-50 border border-yellow-200 text-yellow-800 rounded">
        Component type "{componentType}" is not registered
      </div>
    );
  }

  // Map backend props to component props
  const mappedProps = mapComponentProps(componentType, component.props);

  // Si el componente tiene hijos, los renderizamos recursivamente
  if (component.children && component.children.length > 0) {
    return (
      <Component {...mappedProps} id={component.id}>
        {component.children.map((child) => (
          <ComponentRenderer key={child.id} component={child} />
        ))}
      </Component>
    );
  }

  return <Component {...mappedProps} id={component.id} />;
}
