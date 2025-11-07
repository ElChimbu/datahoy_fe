# DataHoy - Sistema de Noticias Dinámico

Sistema de noticias headless CMS donde las páginas y componentes se definen mediante JSON, permitiendo a editores sin conocimientos de programación crear vistas mediante un frontend de administración.

## Arquitectura

Este es el **frontend consumidor** que renderiza las páginas basándose en definiciones JSON que vienen del backend.

### Stack Tecnológico

- **React** 18.3
- **Next.js** 14.2 (App Router)
- **TypeScript** 5.5
- **Tailwind CSS** 3.4

## Estructura del Proyecto

```
datahoy/
├── app/                    # Páginas de Next.js (App Router)
│   ├── [...slug]/         # Páginas dinámicas
│   ├── layout.tsx         # Layout principal
│   ├── page.tsx           # Página de inicio
│   └── globals.css        # Estilos globales
├── components/
│   ├── components/        # Componentes predefinidos
│   │   ├── Hero.tsx
│   │   ├── ArticleCard.tsx
│   │   ├── ArticleList.tsx
│   │   ├── Section.tsx
│   │   ├── Text.tsx
│   │   ├── Image.tsx
│   │   └── Container.tsx
│   └── orchestrator/      # Sistema de renderizado
│       └── ComponentRenderer.tsx
├── lib/
│   └── api.ts            # Funciones de API
├── types/
│   └── page.ts           # Tipos TypeScript
└── package.json
```

## Componentes Disponibles

Los siguientes componentes pueden ser utilizados en las definiciones JSON:

1. **Hero** - Banner principal con título, subtítulo y CTA
2. **ArticleCard** - Tarjeta de artículo con imagen, título, resumen
3. **ArticleList** - Lista de artículos en grid
4. **Section** - Sección contenedora con padding y background
5. **Text** - Texto con diferentes variantes (h1-h6, p)
6. **Image** - Imagen con opciones de tamaño y object-fit
7. **Container** - Contenedor con ancho máximo configurable

## Formato JSON de Páginas

Las páginas se definen mediante JSON con la siguiente estructura:

```json
{
  "id": "page-1",
  "slug": "home",
  "title": "Página Principal",
  "metadata": {
    "description": "Descripción de la página",
    "keywords": ["noticias", "datahoy"],
    "ogImage": "https://example.com/image.jpg"
  },
  "components": [
    {
      "type": "Hero",
      "id": "hero-1",
      "props": {
        "title": "Bienvenido a DataHoy",
        "subtitle": "Las últimas noticias",
        "ctaText": "Ver más",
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
            "title": "Título del artículo",
            "excerpt": "Resumen del artículo...",
            "image": "https://example.com/image.jpg",
            "author": "Juan Pérez",
            "publishedAt": "2024-01-15",
            "category": "Tecnología",
            "link": "/articulo/1"
          }
        }
      ]
    }
  ]
}
```

## Configuración

1. Instalar dependencias:
```bash
npm install
```

2. Configurar variables de entorno:
Crea un archivo `.env.local`:
```
NEXT_PUBLIC_API_URL=http://localhost:3001/api
```

3. Ejecutar en desarrollo:
```bash
npm run dev
```

4. Compilar para producción:
```bash
npm run build
npm start
```

## API Endpoints Esperados

El backend debe proporcionar los siguientes endpoints:

- `GET /api/pages/:slug` - Obtener una página por slug (puede ser anidado: `noticias/tecnologia`)
- `GET /api/pages` - Obtener todas las páginas
- `POST /api/pages` - Crear una nueva página (desde el editor)
- `PUT /api/pages/:id` - Actualizar una página existente
- `DELETE /api/pages/:id` - Eliminar una página

Formato de respuesta esperado:
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "slug": "noticias/tecnologia",
    "title": "Noticias de Tecnología",
    "metadata": {...},
    "components": [...]
  }
}
```

**Importante:** El slug puede ser simple (`"home"`) o anidado (`"noticias/tecnologia"`). El sistema maneja ambos casos automáticamente.

## Cómo Funciona

### Sistema de Rutas Dinámicas

**Todas las rutas se generan desde la base de datos.** Cuando creas una página desde el frontend editor, automáticamente estará disponible en el frontend consumidor.

1. **Creación desde el Editor:**
   - Un editor crea una página con slug `"noticias/tecnologia"` desde el frontend editor
   - Se guarda en la base de datos mediante el backend

2. **Acceso desde el Frontend:**
   - Un usuario visita `/noticias/tecnologia`
   - Next.js captura la ruta mediante el catch-all `[...slug]`
   - Se hace una petición al backend: `GET /api/pages/noticias/tecnologia`
   - El backend devuelve la definición desde la base de datos
   - El `ComponentRenderer` (orchestrator) renderiza cada componente recursivamente
   - Se muestra la página completa renderizada

**Ventajas:**
- ✅ No requiere deploy para nuevas páginas
- ✅ Rutas completamente dinámicas (incluyendo anidadas)
- ✅ SEO optimizado con metadata dinámica
- ✅ Rendimiento optimizado con ISR (Incremental Static Regeneration)

Para más detalles, ver [docs/DYNAMIC_ROUTING.md](./docs/DYNAMIC_ROUTING.md)

## Agregar Nuevos Componentes

1. Crea el componente en `components/components/`
2. Define sus props en una interfaz TypeScript
3. Agrega el tipo al union type `ComponentType` en `types/page.ts`
4. Registra el componente en `componentMap` de `ComponentRenderer.tsx`

## Próximos Pasos

- Ver los prompts para crear el backend y frontend editor en los archivos:
  - `PROMPT_BACKEND.md`
  - `PROMPT_FRONTEND_EDITOR.md`

