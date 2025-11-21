import { useEffect, useState } from 'react';
import { fetchPageById } from '@/lib/api';
import { PageDefinition } from '@/types/page';

const PageComponent = ({ pageId }: { pageId: string }) => {
  const [page, setPage] = useState<PageDefinition | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    console.log('Buscando página con ID:', pageId);
    fetchPageById(pageId)
      .then((data: PageDefinition | null) => {
        if (data) {
          // Handle the fetched page data
        } else {
          // Handle the case where no page is found
        }
      })
      .catch((err: Error) => {
        console.error('Error:', err);
        setError(err.message);
      });
  }, [pageId]);

  if (error) return <div>Error: {error}</div>;
  if (!page) return <div>Cargando...</div>;

  return (
    <div>
      <h1>{page?.title}</h1>
      <p>Slug: {page?.slug}</p>
      <div>
        <h2>Componentes:</h2>
        <ul>
          {page?.components.map(component => (
            <li key={component.id}>{component.type}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default PageComponent;