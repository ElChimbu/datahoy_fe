import { PageDefinition, ApiResponse } from '@/types/page';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

/**
 * Obtiene la definición de una página por su slug
 * El slug puede ser anidado (ej: "noticias/tecnologia")
 */
export async function getPageBySlug(slug: string): Promise<PageDefinition | null> {
  try {
    // Normalizar el slug: eliminar barras al inicio y final
    const normalizedSlug = slug.replace(/^\/+|\/+$/g, '') || 'home';
    
    const response = await fetch(`${API_BASE_URL}/pages/${normalizedSlug}`, {
      cache: 'no-store', // Para desarrollo, en producción se puede usar revalidate
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      if (response.status === 404) {
        return null;
      }
      throw new Error(`Error fetching page: ${response.statusText}`);
    }

    const result: ApiResponse<PageDefinition> = await response.json();
    
    if (!result.success || !result.data) {
      throw new Error(result.error || 'Unknown error');
    }

    return result.data;
  } catch (error) {
    console.error('Error fetching page:', error);
    return null;
  }
}

/**
 * Obtiene todas las páginas disponibles
 * Útil para generar sitemaps o pre-generar rutas estáticas
 */
export async function getAllPages(): Promise<PageDefinition[]> {
  try {
    const response = await fetch(`${API_BASE_URL}/pages`, {
      // En producción, se puede cachear por un tiempo
      next: { revalidate: 60 }, // Revalidar cada 60 segundos
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`Error fetching pages: ${response.statusText}`);
    }

    const result: ApiResponse<PageDefinition[]> = await response.json();
    
    if (!result.success || !result.data) {
      throw new Error(result.error || 'Unknown error');
    }

    return result.data;
  } catch (error) {
    console.error('Error fetching pages:', error);
    return [];
  }
}

/**
 * Obtiene todos los slugs disponibles
 * Útil para generateStaticParams en Next.js
 */
export async function getAllSlugs(): Promise<string[]> {
  try {
    const pages = await getAllPages();
    return pages.map(page => page.slug);
  } catch (error) {
    console.error('Error fetching slugs:', error);
    return [];
  }
}

/**
 * Convierte un slug en un array de segmentos para Next.js
 * Ej: "noticias/tecnologia" -> ["noticias", "tecnologia"]
 */
export function slugToPathArray(slug: string): string[] {
  return slug.split('/').filter(Boolean);
}

/**
 * Convierte un array de segmentos en un slug
 * Ej: ["noticias", "tecnologia"] -> "noticias/tecnologia"
 */
export function pathArrayToSlug(pathArray: string[]): string {
  return pathArray.join('/');
}

