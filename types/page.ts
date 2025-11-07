/**
 * Tipos para el sistema de componentes dinámicos
 * Estos tipos definen la estructura JSON que vendrá del backend
 */

export type ComponentType = 
  | 'Hero'
  | 'ArticleCard'
  | 'ArticleList'
  | 'Section'
  | 'Text'
  | 'Image'
  | 'Container';

export interface ComponentProps {
  [key: string]: any;
}

export interface ComponentDefinition {
  type: ComponentType;
  id: string;
  props: ComponentProps;
  children?: ComponentDefinition[];
}

export interface PageDefinition {
  id: string;
  slug: string;
  title: string;
  metadata?: {
    description?: string;
    keywords?: string[];
    ogImage?: string;
  };
  components: ComponentDefinition[];
  createdAt?: string;
  updatedAt?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

