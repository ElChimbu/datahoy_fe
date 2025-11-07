# Sistema de Rutas Dinámicas - DataHoy

## Visión General

El sistema de rutas dinámicas de DataHoy permite que **todas las rutas se generen desde la base de datos**. Esto significa que cuando creas una nueva página desde el frontend editor, automáticamente estará disponible en el frontend consumidor sin necesidad de hacer deploy.

## Cómo Funciona

### 1. Creación de Páginas desde el Editor

Cuando un editor crea una nueva página en el frontend editor:

1. El editor define un **slug** para la página (ej: `noticias/tecnologia`)
2. Configura los componentes y contenido
3. Guarda la página → Se envía al backend con `POST /api/pages`
4. El backend almacena la página en la base de datos

### 2. Acceso desde el Frontend Consumidor

Cuando un usuario visita una URL:

1. Next.js captura la ruta con el catch-all `app/[...slug]/page.tsx`
2. Convierte el array de segmentos en slug: `["noticias", "tecnologia"]` → `"noticias/tecnologia"`
3. Hace una petición al backend: `GET /api/pages/noticias/tecnologia`
4. El backend devuelve la definición de la página desde la base de datos
5. El `ComponentRenderer` renderiza los componentes
6. La página se muestra al usuario

## Ejemplos de Rutas

### Rutas Simples
- `/home` → Slug: `"home"`
- `/noticias` → Slug: `"noticias"`
- `/sobre-nosotros` → Slug: `"sobre-nosotros"`

### Rutas Anidadas
- `/noticias/tecnologia` → Slug: `"noticias/tecnologia"`
- `/categoria/subcategoria/articulo` → Slug: `"categoria/subcategoria/articulo"`

## Configuración Técnica

### Enrutado Dinámico

El archivo `app/[...slug]/page.tsx` utiliza el catch-all route de Next.js:

```typescript
// Captura cualquier ruta: /home, /noticias, /noticias/tecnologia, etc.
export default async function DynamicPage({ params }: PageProps) {
  const { slug } = await params; // ["noticias", "tecnologia"]
  const pageSlug = pathArrayToSlug(slug); // "noticias/tecnologia"
  const page = await getPageBySlug(pageSlug);
  // ... renderizar página
}
```

### Generación de Rutas Estáticas (Opcional)

Para mejorar el rendimiento, Next.js puede pre-renderizar las páginas conocidas:

```typescript
export async function generateStaticParams() {
  // Obtiene todos los slugs desde la base de datos
  const slugs = await getAllSlugs();
  
  // Convierte a formato de Next.js
  return slugs.map(slug => ({
    slug: slug.split('/').filter(Boolean),
  }));
}
```

**Configuración:**
- `dynamicParams = true`: Permite generar páginas dinámicamente que no estén pre-renderizadas
- `revalidate = 60`: Revalida las páginas cada 60 segundos (ISR)

### Flujo Completo

```
┌─────────────────────┐
│  Frontend Editor    │
│  Crea página con    │
│  slug: "noticias"   │
└──────────┬──────────┘
           │
           │ POST /api/pages
           ▼
┌─────────────────────┐
│      Backend        │
│  Guarda en DB:      │
│  - slug: "noticias" │
│  - components: [...]│
└──────────┬──────────┘
           │
           │ Almacenado en NeonSQL
           ▼
┌─────────────────────┐
│   Base de Datos     │
│   pages table       │
└──────────┬──────────┘
           │
           │ Usuario visita /noticias
           ▼
┌─────────────────────┐
│ Frontend Consumer   │
│ GET /api/pages/     │
│     noticias        │
└──────────┬──────────┘
           │
           │ Backend devuelve PageDefinition
           ▼
┌─────────────────────┐
│  ComponentRenderer  │
│  Renderiza página   │
└─────────────────────┘
```

## Ventajas

### 1. **Sin Deploy para Nuevas Páginas**
Las páginas nuevas creadas desde el editor están disponibles inmediatamente sin necesidad de hacer build y deploy del frontend.

### 2. **Rutas Completamente Dinámicas**
Cualquier slug es válido, incluyendo rutas anidadas de cualquier profundidad.

### 3. **SEO Optimizado**
- Metadata dinámica por página
- URLs semánticas
- Open Graph tags configurables

### 4. **Rendimiento Optimizado**
- ISR (Incremental Static Regeneration) para páginas conocidas
- Generación dinámica para páginas nuevas
- Cache inteligente

## Consideraciones

### Slugs Únicos
- Cada slug debe ser único en la base de datos
- El backend valida esto antes de guardar

### Normalización de Slugs
- Los slugs se normalizan (sin barras al inicio/final)
- Se manejan casos especiales como `/` → `"home"`

### Manejo de Errores
- Si una página no existe, se muestra 404
- Si el backend no está disponible, se muestra página de error

### Rendimiento
- Las páginas populares se pre-renderizan en build time
- Las páginas nuevas se generan bajo demanda
- Revalidación automática cada 60 segundos

## Ejemplo Práctico

### Crear una Nueva Página

1. **En el Editor:**
   ```
   Título: "Últimas Noticias"
   Slug: "noticias/ultimas"
   Componentes: [Hero, ArticleList]
   ```

2. **Guardar:**
   - Se envía al backend: `POST /api/pages`
   - Backend guarda en DB

3. **Acceder:**
   - Usuario visita: `https://datahoy.com/noticias/ultimas`
   - Next.js captura la ruta
   - Backend devuelve la página
   - Se renderiza automáticamente

### Rutas Especiales

- `/` (raíz): Intenta cargar la página con slug `"home"`, si no existe muestra página de bienvenida
- `/*` (cualquier otra ruta): Busca en la base de datos, si no existe muestra 404

## Testing

Para probar el sistema:

1. **Crear una página desde el editor:**
   ```json
   {
     "slug": "test",
     "title": "Página de Prueba",
     "components": [...]
   }
   ```

2. **Verificar en el frontend:**
   - Visitar: `http://localhost:3000/test`
   - Debería renderizar la página

3. **Crear ruta anidada:**
   ```json
   {
     "slug": "test/nested/route",
     "title": "Ruta Anidada",
     "components": [...]
   }
   ```
   - Visitar: `http://localhost:3000/test/nested/route`
   - Debería funcionar correctamente

## Conclusión

El sistema de rutas dinámicas permite que DataHoy sea verdaderamente un headless CMS donde:
- Los editores crean páginas sin tocar código
- Las rutas se generan automáticamente
- El contenido se actualiza en tiempo real
- No se requiere deploy para nuevas páginas

