# Arquitectura del Sistema DataHoy

## Visión General

DataHoy es un sistema de noticias headless CMS compuesto por tres partes principales:

1. **Frontend Consumidor** (Este proyecto) - Renderiza las páginas públicas
2. **Backend API** - Almacena y sirve las definiciones de páginas
3. **Frontend Editor** - Interfaz de administración para crear/editar páginas

## Flujo de Datos

```
┌─────────────────┐         ┌──────────────┐         ┌──────────────────┐
│                 │         │              │         │                  │
│ Frontend Editor │────────▶│   Backend    │◀────────│ Frontend Consumer│
│                 │  POST   │   (Node.js   │  GET    │   (Next.js)      │
│  (Next.js)      │  PUT    │  + NeonSQL)  │         │                  │
│                 │         │              │         │                  │
└─────────────────┘         └──────────────┘         └──────────────────┘
       │                            │                         │
       │                            │                         │
       │                            ▼                         │
       │                    ┌──────────────┐                 │
       │                    │   NeonSQL    │                 │
       │                    │  PostgreSQL  │                 │
       │                    └──────────────┘                 │
       │                                                      │
       │                                                      │
       └──────────────────────────────────────────────────────┘
                        JSON PageDefinition
```

## Componentes del Sistema

### 1. Frontend Consumidor (Este Proyecto)

**Responsabilidades:**
- Renderizar páginas públicas basándose en definiciones JSON
- Manejar enrutado dinámico
- Consumir API del backend
- Renderizar componentes de forma reactiva

**Tecnologías:**
- Next.js 14 (App Router)
- React 18
- TypeScript
- Tailwind CSS

**Estructura Clave:**
- `app/[...slug]/page.tsx` - Páginas dinámicas
- `components/orchestrator/ComponentRenderer.tsx` - Orchestrator principal
- `components/components/` - Componentes predefinidos
- `lib/api.ts` - Cliente API

**Flujo de Renderizado:**
1. Usuario visita `/noticias`
2. Next.js captura la ruta
3. `getPageBySlug('noticias')` llama al backend
4. Backend devuelve `PageDefinition` con array de `ComponentDefinition`
5. `ComponentRenderer` renderiza cada componente recursivamente
6. Página se muestra al usuario

### 2. Backend API

**Responsabilidades:**
- Almacenar definiciones de páginas en PostgreSQL
- Servir páginas por slug
- Validar estructura de componentes
- Manejar CRUD de páginas

**Endpoints:**
- `GET /api/pages/:slug` - Obtener página
- `GET /api/pages` - Listar todas
- `POST /api/pages` - Crear página
- `PUT /api/pages/:id` - Actualizar
- `DELETE /api/pages/:id` - Eliminar

**Esquema de Base de Datos:**
```sql
pages (
  id UUID PRIMARY KEY,
  slug VARCHAR(255) UNIQUE,
  title VARCHAR(255),
  metadata JSONB,
  components JSONB,  -- Array de ComponentDefinition
  created_at TIMESTAMP,
  updated_at TIMESTAMP
)
```

### 3. Frontend Editor

**Responsabilidades:**
- Interfaz visual para crear/editar páginas
- Drag & drop de componentes
- Edición de propiedades
- Preview en tiempo real

**Flujo de Edición:**
1. Editor abre página o crea nueva
2. Arrastra componentes desde paleta al canvas
3. Selecciona componente y edita propiedades en inspector
4. Guarda → POST/PUT al backend
5. Backend almacena en DB
6. Frontend consumidor puede servir la página actualizada

## Formato de Datos

### PageDefinition

```typescript
{
  id: string;
  slug: string;  // Puede ser anidado: "noticias/tecnologia"
  title: string;
  metadata?: {
    description?: string;
    keywords?: string[];
    ogImage?: string;
  };
  components: ComponentDefinition[];
}
```

### ComponentDefinition

```typescript
{
  type: ComponentType;  // 'Hero' | 'ArticleCard' | ...
  id: string;           // Único dentro de la página
  props: {
    // Propiedades específicas del componente
    [key: string]: any;
  };
  children?: ComponentDefinition[];  // Componentes anidados
}
```

### Ejemplo Completo

```json
{
  "slug": "home",
  "title": "Página Principal",
  "components": [
    {
      "type": "Hero",
      "id": "hero-1",
      "props": {
        "title": "Bienvenido",
        "subtitle": "Las noticias"
      }
    },
    {
      "type": "ArticleList",
      "id": "list-1",
      "props": { "columns": 3 },
      "children": [
        {
          "type": "ArticleCard",
          "id": "card-1",
          "props": {
            "title": "Noticia 1",
            "excerpt": "..."
          }
        }
      ]
    }
  ]
}
```

## Componentes Disponibles

### Hero
Banner principal con título, subtítulo, imagen de fondo y CTA.

### ArticleCard
Tarjeta de artículo con imagen, título, resumen, autor, fecha, categoría.

### ArticleList
Contenedor de artículos en grid configurable (1-4 columnas).

### Section
Sección contenedora con padding y background configurable.

### Text
Texto con variantes (h1-h6, p) y alineación.

### Image
Imagen con opciones de tamaño y object-fit.

### Container
Contenedor con ancho máximo configurable.

## Extensibilidad

### Agregar Nuevo Componente

1. **Frontend Consumidor:**
   - Crear componente en `components/components/NewComponent.tsx`
   - Agregar tipo a `ComponentType` en `types/page.ts`
   - Registrar en `componentMap` de `ComponentRenderer.tsx`

2. **Backend:**
   - No requiere cambios (acepta cualquier tipo válido)

3. **Frontend Editor:**
   - Agregar a `components.registry.ts`
   - Crear formulario de propiedades
   - Agregar a la paleta

## Consideraciones de Rendimiento

1. **Caching:**
   - En producción, implementar ISR (Incremental Static Regeneration) en Next.js
   - Cachear respuestas del backend

2. **Optimización:**
   - Lazy loading de componentes pesados
   - Optimización de imágenes (next/image)

3. **Base de Datos:**
   - Índices en `slug` para búsquedas rápidas
   - JSONB permite consultas eficientes en PostgreSQL

## Seguridad

1. **Backend:**
   - Validar estructura de componentes antes de guardar
   - Sanitizar inputs
   - Autenticación para endpoints de escritura

2. **Frontend Consumidor:**
   - Sanitizar HTML en componentes Text
   - Validar URLs de imágenes

3. **Frontend Editor:**
   - Autenticación requerida
   - Validación de esquemas con Zod

## Despliegue

### Frontend Consumidor
- Vercel, Netlify, o cualquier plataforma que soporte Next.js
- Variable de entorno: `NEXT_PUBLIC_API_URL`

### Backend
- Railway, Render, Fly.io, o cualquier plataforma Node.js
- Variable de entorno: `DATABASE_URL` (NeonSQL connection string)

### Frontend Editor
- Mismo proceso que Frontend Consumidor
- Puede estar en subdominio separado: `admin.datahoy.com`

## Próximos Pasos

1. Implementar autenticación completa
2. Agregar más componentes (Video, Gallery, Newsletter, etc.)
3. Sistema de templates predefinidos
4. Historial de versiones
5. Preview en tiempo real en el editor
6. SEO optimizations
7. Analytics y tracking

