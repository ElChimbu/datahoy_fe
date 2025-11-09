import { notFound } from 'next/navigation';
import { fetchPageById, getAllPages } from '@/lib/api';
import { ComponentRenderer } from '@/components/orchestrator/ComponentRenderer';
import type { Metadata } from 'next';
import { fetchPageBySlug } from '@/lib/api';

interface PageProps {
  params: Promise<{ slug: string[] }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const pageSlug = slug[0]; // Usamos el slug directamente
  const page = await fetchPageBySlug(pageSlug);

  if (!page) {
    return {
      title: 'Página no encontrada - DataHoy',
    };
  }

  return {
    title: `${page.title} - DataHoy`,
    description: page.metadata?.description || page.title,
    keywords: page.metadata?.keywords,
    openGraph: {
      title: page.title,
      description: page.metadata?.description || page.title,
      images: page.metadata?.ogImage ? [page.metadata.ogImage] : [],
    },
  };
}

export default async function DynamicPage({ params }: PageProps) {
  const { slug } = await params;
  const pageSlug = slug[0]; // Usamos el slug directamente
  const page = await fetchPageBySlug(pageSlug);

  if (!page) {
    notFound();
  }

  return (
    <main className="min-h-screen">
      {page.components.map((component) => (
        <ComponentRenderer key={component.id} component={component} />
      ))}
    </main>
  );
}

/**
 * Genera los parámetros estáticos para las páginas conocidas
 * Esto permite pre-renderizar las páginas más comunes en build time
 * Las páginas nuevas creadas desde el editor se generarán dinámicamente
 */
export async function generateStaticParams() {
  try {
    // Obtener todas las páginas desde la base de datos
    const pages = await getAllPages();

    // Convertir cada página en un array de segmentos para Next.js
    // Ej: "123" -> { slug: ["123"] }
    return pages.map(page => ({
      slug: [page.slug], // Usamos el slug directamente
    }));
  } catch (error) {
    console.error('Error generating static params:', error);
    // Si hay error, retornar array vacío para que se generen dinámicamente
    return [];
  }
}

// Configuración para el comportamiento de las rutas dinámicas
export const dynamicParams = true; // Permitir generar páginas dinámicamente que no estén en generateStaticParams
export const revalidate = 60; // Revalidar cada 60 segundos (ISR)

