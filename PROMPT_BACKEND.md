# Prompt para Crear el Backend de DataHoy

Crea un backend REST API para el sistema de noticias DataHoy que permita almacenar y servir definiciones de páginas en formato JSON.

## Stack Tecnológico

- **Node.js** (versión 18 o superior)
- **Express.js** como framework web
- **NeonSQL** (PostgreSQL serverless) como base de datos
- **TypeScript** para type safety
- **dotenv** para variables de entorno

## Estructura del Proyecto

```
datahoy-backend/
├── src/
│   ├── controllers/
│   │   └── pages.controller.ts
│   ├── models/
│   │   └── Page.model.ts
│   ├── routes/
│   │   └── pages.routes.ts
│   ├── services/
│   │   └── pages.service.ts
│   ├── middleware/
│   │   ├── errorHandler.ts
│   │   └── validation.ts
│   ├── db/
│   │   └── connection.ts
│   ├── types/
│   │   └── page.types.ts
│   └── app.ts
├── migrations/
│   └── 001_create_pages_table.sql
├── package.json
├── tsconfig.json
└── .env.example
```

## Esquema de Base de Datos

Crea una tabla `pages` con la siguiente estructura:

```sql
CREATE TABLE pages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug VARCHAR(255) UNIQUE NOT NULL,
  title VARCHAR(255) NOT NULL,
  metadata JSONB,
  components JSONB NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_pages_slug ON pages(slug);
```

El campo `components` debe almacenar el array de `ComponentDefinition` completo.
El campo `metadata` es opcional y almacena información SEO.

## Tipos TypeScript

**IMPORTANTE:** Estos tipos DEBEN coincidir exactamente con los del frontend consumidor (`types/page.ts`).

Define los siguientes tipos:

```typescript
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

export interface PageMetadata {
  description?: string;
  keywords?: string[];
  ogImage?: string;
}

// Este tipo coincide con PageDefinition del frontend
export interface Page {
  id: string;
  slug: string;
  title: string;
  metadata?: PageMetadata;
  components: ComponentDefinition[];
  createdAt?: string;  // Opcional, se genera en DB
  updatedAt?: string;  // Opcional, se genera en DB
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}
```

**Nota:** Los campos `createdAt` y `updatedAt` son opcionales en la interfaz porque se generan automáticamente en la base de datos, pero deben incluirse en las respuestas.

## Endpoints Requeridos

### 1. GET /api/pages
Obtiene todas las páginas disponibles.

**Respuesta exitosa (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "slug": "home",
      "title": "Página Principal",
      "metadata": {
        "description": "...",
        "keywords": ["..."],
        "ogImage": "..."
      },
      "components": [...],
      "createdAt": "2024-01-15T10:00:00Z",
      "updatedAt": "2024-01-15T10:00:00Z"
    }
  ]
}
```

### 2. GET /api/pages/:slug
Obtiene una página específica por su slug. **Este endpoint es usado por el frontend consumidor.**

**Parámetros:**
- `slug` (string): El slug de la página (puede ser "home" o "noticias/tecnologia" para rutas anidadas)
- El slug puede contener barras para rutas anidadas. Ejemplo: `/api/pages/noticias/tecnologia`

**IMPORTANTE:** El backend debe manejar slugs anidados correctamente. Cuando Express recibe `/api/pages/noticias/tecnologia`, el parámetro `:slug` capturará solo "noticias". Debes usar un wildcard o capturar todo el path después de `/api/pages/`.

**Solución recomendada:** Usar `app.get('/api/pages/*', ...)` y parsear manualmente el slug completo.

**Respuesta exitosa (200):**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "slug": "home",
    "title": "Página Principal",
    "metadata": {
      "description": "...",
      "keywords": ["..."],
      "ogImage": "..."
    },
    "components": [...],
    "createdAt": "2024-01-15T10:00:00Z",
    "updatedAt": "2024-01-15T10:00:00Z"
  }
}
```

**Respuesta de error (404):**
```json
{
  "success": false,
  "error": "Page not found"
}
```

### 3. POST /api/pages
Crea una nueva página.

**Body:**
```json
{
  "slug": "home",
  "title": "Página Principal",
  "metadata": {...},
  "components": [...]
}
```

**Validaciones:**
- `slug` es requerido, único, y solo puede contener letras, números, guiones y barras
- `title` es requerido
- `components` es requerido y debe ser un array válido
- Cada componente debe tener `type`, `id`, y `props`

**Respuesta exitosa (201):**
```json
{
  "success": true,
  "data": {
    // Página creada
  }
}
```

### 4. PUT /api/pages/:id
Actualiza una página existente. **Este endpoint es usado por el frontend editor.**

**Parámetros:**
- `id` (UUID): El ID de la página (no el slug)

**Body:** (mismo formato que POST)
```json
{
  "slug": "home",
  "title": "Página Principal Actualizada",
  "metadata": {...},
  "components": [...]
}
```

**Validaciones:**
- Si el slug cambia, validar que el nuevo slug sea único
- Validar estructura de componentes

**Respuesta exitosa (200):**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "slug": "home",
    "title": "Página Principal Actualizada",
    "metadata": {...},
    "components": [...],
    "createdAt": "...",
    "updatedAt": "..." // Actualizado automáticamente
  }
}
```

### 5. GET /api/pages/id/:id
Obtiene una página por su ID (UUID). **Este endpoint es usado por el frontend editor.**

**Parámetros:**
- `id` (UUID): El ID único de la página

**Respuesta exitosa (200):**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "slug": "home",
    "title": "Página Principal",
    "metadata": {...},
    "components": [...],
    "createdAt": "...",
    "updatedAt": "..."
  }
}
```

**Respuesta de error (404):**
```json
{
  "success": false,
  "error": "Page not found"
}
```

### 6. DELETE /api/pages/:id
Elimina una página. **Este endpoint es usado por el frontend editor.**

**Parámetros:**
- `id` (UUID): El ID único de la página

**Respuesta exitosa (200):**
```json
{
  "success": true,
  "data": { "message": "Page deleted successfully" }
}
```

**Respuesta de error (404):**
```json
{
  "success": false,
  "error": "Page not found"
}
```

## Middleware y Validaciones

1. **Error Handler**: Middleware centralizado para manejar errores y devolver respuestas consistentes
2. **Validation**: Validar que el JSON de componentes sea válido antes de guardarlo
3. **CORS**: Configurar CORS para permitir requests desde `http://localhost:3000` (frontend)
4. **JSON Parser**: Usar `express.json()` para parsear body

## Configuración de NeonSQL

1. Obtener la connection string de NeonSQL
2. Usar un cliente PostgreSQL como `pg` o `@neondatabase/serverless`
3. Crear pool de conexiones
4. Implementar migraciones básicas

## Ejemplo de Datos de Prueba

Crea un script de seed que inserte una página de ejemplo:

```json
{
  "slug": "home",
  "title": "Bienvenido a DataHoy",
  "metadata": {
    "description": "Página principal de DataHoy",
    "keywords": ["noticias", "datahoy"],
    "ogImage": "https://example.com/og-image.jpg"
  },
  "components": [
    {
      "type": "Hero",
      "id": "hero-1",
      "props": {
        "title": "Bienvenido a DataHoy",
        "subtitle": "Las últimas noticias al instante",
        "ctaText": "Ver Noticias",
        "ctaLink": "/noticias"
      }
    },
    {
      "type": "ArticleList",
      "id": "article-list-1",
      "props": {
        "title": "Últimas Noticias",
        "columns": 3
      },
      "children": [
        {
          "type": "ArticleCard",
          "id": "article-1",
          "props": {
            "title": "Ejemplo de Noticia",
            "excerpt": "Esta es una noticia de ejemplo que muestra cómo funciona el sistema.",
            "image": "https://images.unsplash.com/photo-1504711434969-e33886168f5c",
            "author": "Editor DataHoy",
            "publishedAt": "2024-01-15T10:00:00Z",
            "category": "Tecnología",
            "link": "/noticias/ejemplo"
          }
        },
        {
          "type": "ArticleCard",
          "id": "article-2",
          "props": {
            "title": "Otra Noticia Importante",
            "excerpt": "Contenido de otra noticia importante para los lectores.",
            "image": "https://images.unsplash.com/photo-1495020689067-958852a7765e",
            "author": "Editor DataHoy",
            "publishedAt": "2024-01-14T15:30:00Z",
            "category": "Política",
            "link": "/noticias/otra-noticia"
          }
        }
      ]
    }
  ]
}
```

## Variables de Entorno

Crea un archivo `.env.example`:

```env
PORT=3001
NODE_ENV=development
DATABASE_URL=postgresql://user:password@host.neon.tech/dbname
CORS_ORIGIN=http://localhost:3000
```

## Requisitos Adicionales

1. **Logging**: Usar un logger (winston o console) para registrar requests y errores
2. **TypeScript**: Configuración estricta de TypeScript
3. **Scripts npm**: 
   - `dev`: Ejecutar con nodemon/ts-node-dev
   - `build`: Compilar TypeScript
   - `start`: Ejecutar versión compilada
   - `migrate`: Ejecutar migraciones
   - `seed`: Ejecutar seed de datos
4. **Documentación**: Comentar el código adecuadamente
5. **Manejo de Errores**: Respuestas de error consistentes con códigos HTTP apropiados

## Testing

Aunque no es crítico para el MVP, considera:
- Tests unitarios para servicios
- Tests de integración para endpoints

## Notas Importantes

### Rutas Anidadas (CRÍTICO)
- El slug puede ser anidado (ej: "noticias/tecnologia"), almacénalo como string completo en la DB
- **PROBLEMA COMÚN:** Express.js por defecto no captura rutas anidadas con `:slug`
- **SOLUCIÓN:** Usa una de estas opciones:
  1. `app.get('/api/pages/*', handler)` - captura todo después de `/api/pages/`
  2. `app.get('/api/pages/:slug(*)', handler)` - sintaxis de Express con wildcard
  3. Middleware personalizado que parsee `req.path` o `req.url`

### Ejemplo de Implementación para Rutas Anidadas:

```typescript
// Opción 1: Usar wildcard
app.get('/api/pages/*', async (req, res) => {
  // req.path será "/api/pages/noticias/tecnologia"
  const slug = req.path.replace('/api/pages/', '');
  // slug será "noticias/tecnologia"
  const page = await getPageBySlug(slug);
  // ...
});

// Opción 2: Middleware personalizado
app.use('/api/pages', (req, res, next) => {
  // Extraer slug completo del path
  const slug = req.path.split('/').slice(2).join('/'); // Remueve "/api/pages"
  req.slug = slug;
  next();
});
```

- El campo `components` es JSONB en PostgreSQL para permitir consultas eficientes
- Implementa actualización automática de `updated_at` con triggers o en el código
- Valida que los componentes referenciados sean válidos según los tipos definidos
- El endpoint `GET /api/pages` ya está implementado y sirve para generar sitemaps

## Ejemplo de Respuesta de Error

```json
{
  "success": false,
  "error": "Validation failed: slug is required"
}
```

o

```json
{
  "success": false,
  "error": "Internal server error"
}
```

