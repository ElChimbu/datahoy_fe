import { PageDefinition, ApiResponse } from '@/types/page';
import { validate as validateUUID } from 'uuid';

// Para Server Components: URLs absolutas requeridas
// Para Client Components: puede usar URLs relativas como /api
const getApiBaseUrl = () => {
  // En servidor (SSR/generateStaticParams): necesita URL absoluta
  if (typeof window === 'undefined') {
    return process.env.NEXT_BACKEND_ORIGIN || 'http://localhost:3000';
  }
  // En cliente: usa proxy relativo o URL pública
  return process.env.NEXT_PUBLIC_API_URL || '/api';
};

const API_BASE_URL = getApiBaseUrl();

/**
 * Obtiene todas las páginas disponibles
 * Útil para generar sitemaps o pre-generar rutas estáticas
 */
export async function getAllPages(): Promise<PageDefinition[]> {
  try {
    const baseUrl = getApiBaseUrl();
    const url = `${baseUrl}/api/pages`;
    console.log('Fetching all pages:', url);

    const response = await fetch(url, {
      // En producción, se puede cachear por un tiempo
      next: { revalidate: 60 }, // Revalidar cada 60 segundos
      headers: {
        'Content-Type': 'application/json',
      },
    });

    console.log('Response status:', response.status);

    if (!response.ok) {
      throw new Error(`Error fetching pages: ${response.statusText}`);
    }

    const result: ApiResponse<PageDefinition[]> = await response.json();
    console.log('Response data:', result);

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

/**
 * Obtiene una página por su slug
 * Ej: "pages/tecnologia" -> {"id": "123", "title": "Página 123"}
 */
export async function fetchPageBySlug(slug: string): Promise<PageDefinition | null> {
  try {
    const baseUrl = getApiBaseUrl();
    const url = `${baseUrl}/api/pages/${slug}`;
    console.log('Fetching page by slug:', url);

    const response = await fetch(url, {
      cache: 'no-store',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    console.log('Response status:', response.status);

    if (!response.ok) {
      if (response.status === 404) {
        return null;
      }
      throw new Error(`Error fetching page by slug: ${response.statusText}`);
    }

    const result: ApiResponse<PageDefinition> = await response.json();
    console.log('Response data:', result);

    if (!result.success || !result.data) {
      throw new Error(result.error || 'Unknown error');
    }

    return result.data;
  } catch (error) {
    console.error('Error fetching page by slug:', error);
    return null;
  }
}

/**
 * Obtiene una página por su ID
 * Ej: "pages/123" -> {"id": "123", "title": "Página 123"}
 */
export async function fetchPageById(id: string): Promise<PageDefinition | null> {
  try {
    const baseUrl = getApiBaseUrl();
    const url = `${baseUrl}/api/pages/${id}`;
    console.log('Fetching page by ID:', url);

    const response = await fetch(url, {
      cache: 'no-store',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    console.log('Response status:', response.status);

    if (!response.ok) {
      if (response.status === 404) {
        return null;
      }
      throw new Error(`Error fetching page by ID: ${response.statusText}`);
    }

    const result: ApiResponse<PageDefinition> = await response.json();
    console.log('Response data:', result);

    if (!result.success || !result.data) {
      throw new Error(result.error || 'Unknown error');
    }

    return result.data;
  } catch (error) {
    console.error('Error fetching page by ID:', error);
    return null;
  }
}

