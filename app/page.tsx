import { redirect } from 'next/navigation';
import { fetchPageBySlug, getAllPages } from '@/lib/api';

export default async function Home() {
  const pages = await getAllPages();
  console.log('Páginas disponibles desde el backend:', pages);

  // Por defecto, intentamos cargar la página "home" desde la base de datos
  // Si existe, redirigimos a esa página
  const page = await fetchPageBySlug('home');
  
  if (page) {
    // Redirigir a la ruta de la página (que puede ser "home" o cualquier otro slug)
    redirect(`/${page.slug}`);
  }

  // Página de bienvenida si no hay página home en la base de datos
  // Esta página solo se muestra si no hay backend configurado o no hay páginas creadas
  return (
    <main className="min-h-screen p-8">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-4xl font-bold mb-4">Bienvenido a DataHoy</h1>
        <p className="text-xl text-gray-600 mb-8">
          Sistema de noticias dinámico con componentes configurables
        </p>
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h2 className="text-2xl font-semibold mb-4">Configuración inicial</h2>
          <p className="text-gray-700 mb-4">
            Para empezar, asegúrate de que:
          </p>
          <ul className="text-left max-w-md mx-auto space-y-2 text-gray-600">
            <li>
              ✓ Origen del backend (NEXT_BACKEND_ORIGIN):{' '}
              {process.env.NEXT_BACKEND_ORIGIN || 'http://localhost:3003'}
            </li>
            <li>
              ✓ Base pública del FE para llamadas: {process.env.NEXT_PUBLIC_API_URL || '/api'} (usa proxy de Next)
            </li>
            <li>✓ Hay al menos una página creada en el backend</li>
          </ul>
          <div className="mt-6 p-4 bg-white rounded border">
            <p className="text-sm text-gray-600">
              <strong>Nota:</strong> Las rutas son completamente dinámicas y se generan desde la base de datos. 
              Crea páginas desde el frontend editor y estarán disponibles automáticamente.
            </p>
          </div>
        </div>
        <div className="mt-8">
          <h2 className="text-2xl font-bold mb-4">Rutas disponibles:</h2>
          <ul className="text-left max-w-md mx-auto space-y-2 text-gray-600">
            {pages.map((page) => (
              <li key={page.slug}>
                <a href={`/${page.slug}`} className="text-blue-600 hover:underline">
                  <strong>{page.title}</strong> - Slug: {page.slug}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </main>
  );
}

