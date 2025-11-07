# Prompt para Crear el Frontend Editor de DataHoy

Crea un frontend de administración para DataHoy donde los editores (sin conocimientos de programación) puedan crear y editar páginas arrastrando componentes predefinidos mediante una interfaz visual.

## Stack Tecnológico

- **React** 18.3
- **Next.js** 14.2 (App Router)
- **TypeScript** 5.5
- **Tailwind CSS** 3.4
- **React DnD** o **@dnd-kit/core** para drag and drop
- **React Hook Form** para formularios
- **Zod** para validación

## Estructura del Proyecto

```
datahoy-editor/
├── app/
│   ├── (auth)/
│   │   └── login/
│   ├── (dashboard)/
│   │   ├── pages/
│   │   │   ├── page.tsx              # Lista de páginas
│   │   │   ├── [id]/
│   │   │   │   └── page.tsx          # Editor de página
│   │   │   └── new/
│   │   │       └── page.tsx          # Crear nueva página
│   │   ├── layout.tsx
│   │   └── page.tsx                  # Dashboard principal
│   ├── api/
│   │   └── pages/
│   │       └── route.ts              # API routes proxy si es necesario
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── editor/
│   │   ├── PageEditor.tsx            # Editor principal
│   │   ├── ComponentPalette.tsx      # Paleta de componentes disponibles
│   │   ├── ComponentCanvas.tsx       # Canvas donde se colocan componentes
│   │   ├── ComponentItem.tsx         # Item arrastrable de componente
│   │   └── ComponentInspector.tsx    # Panel de propiedades del componente seleccionado
│   ├── forms/
│   │   ├── PageForm.tsx              # Formulario de metadatos de página
│   │   └── ComponentForm.tsx         # Formulario dinámico por tipo de componente
│   ├── ui/
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Modal.tsx
│   │   └── Card.tsx
│   └── layout/
│       ├── Sidebar.tsx
│       └── Header.tsx
├── lib/
│   ├── api.ts                        # Funciones para llamar al backend
│   ├── components.registry.ts        # Registro de componentes disponibles
│   └── validation.ts                 # Schemas de validación Zod
├── types/
│   └── page.ts                       # Mismos tipos que el frontend consumidor
│                                     # COPIAR EXACTAMENTE desde el frontend consumidor
└── hooks/
    ├── usePageEditor.ts              # Hook para manejar el estado del editor
    └── useDragAndDrop.ts             # Hook para drag and drop
```

## Funcionalidades Principales

### 1. Dashboard Principal
- Lista de todas las páginas creadas
- Botón para crear nueva página
- Acciones: Editar, Eliminar, Ver preview
- Búsqueda y filtrado de páginas

### 2. Editor de Páginas

#### Vista General
El editor debe tener un layout de 3 columnas:

```
┌─────────────┬──────────────────┬──────────────┐
│             │                  │              │
│   PALETA    │     CANVAS       │  INSPECTOR   │
│             │                  │              │
│ Componentes │  [Componentes]   │  Propiedades │
│ Disponibles │  [Arrastrados]   │  Seleccionado│
│             │                  │              │
└─────────────┴──────────────────┴──────────────┘
```

#### Componente: ComponentPalette
Lista de componentes disponibles para arrastrar:
- Hero
- ArticleCard
- ArticleList
- Section
- Text
- Image
- Container

Cada componente debe mostrar:
- Icono o preview visual
- Nombre del componente
- Descripción breve

Debe ser arrastrable hacia el canvas.

#### Componente: ComponentCanvas
Área principal donde se colocan los componentes:
- Muestra la estructura jerárquica de componentes
- Permite seleccionar componentes haciendo click
- Permite reordenar componentes arrastrando
- Permite eliminar componentes
- Muestra preview visual de cómo se verá
- Permite anidar componentes (ej: ArticleCard dentro de ArticleList)

#### Componente: ComponentInspector
Panel lateral que muestra:
- Propiedades editables del componente seleccionado
- Formulario dinámico según el tipo de componente
- Botón para eliminar componente
- Botón para duplicar componente

### 3. Formulario de Propiedades

Cada tipo de componente debe tener un formulario específico:

**Hero:**
- title (text)
- subtitle (text)
- backgroundImage (url)
- ctaText (text)
- ctaLink (url)

**ArticleCard:**
- title (text)
- excerpt (textarea)
- image (url)
- author (text)
- publishedAt (date)
- category (text)
- link (url)

**ArticleList:**
- title (text)
- columns (select: 1, 2, 3, 4)

**Section:**
- backgroundColor (color picker)
- padding (select: none, sm, md, lg, xl)

**Text:**
- content (rich text editor o textarea)
- variant (select: p, h1, h2, h3, h4, h5, h6)
- align (select: left, center, right)

**Image:**
- src (url)
- alt (text)
- width (number)
- height (number)
- objectFit (select)

**Container:**
- maxWidth (select)
- padding (checkbox)

### 4. Formulario de Página
Header del editor con:
- Título de la página
- Slug (generado automáticamente desde título o editable)
- Metadata:
  - Description
  - Keywords (array)
  - OG Image

### 5. Funcionalidades Adicionales

- **Preview**: Botón para ver cómo se verá la página en el frontend consumidor
- **Guardar**: Botón para guardar cambios (POST/PUT al backend)
- **Deshacer/Rehacer**: Historial de cambios
- **Exportar JSON**: Descargar la definición JSON de la página
- **Importar JSON**: Cargar una definición desde JSON
- **Validación**: Validar que todos los campos requeridos estén completos antes de guardar

## Interfaz de Usuario

### Diseño
- Interfaz limpia y moderna
- Uso de Tailwind CSS
- Colores: Azul primario (#2563eb), Grises para fondos
- Iconos: Usar Lucide React o Heroicons

### Responsive
- El editor funciona mejor en desktop (1440px+)
- Adaptar layout para tablets si es necesario
- Mobile no es crítico para el MVP

### UX/UI

1. **Drag and Drop Visual**
   - Feedback visual al arrastrar (ghost image)
   - Indicadores de drop zones
   - Animaciones suaves

2. **Selección de Componentes**
   - Highlight del componente seleccionado en el canvas
   - Breadcrumb de la jerarquía del componente seleccionado

3. **Acciones Rápidas**
   - Click derecho para menú contextual (eliminar, duplicar)
   - Atajos de teclado (Delete para eliminar, Ctrl+C/Ctrl+V)

4. **Feedback**
   - Loading states al guardar
   - Notificaciones de éxito/error
   - Confirmación antes de eliminar

## Integración con Backend

### API Calls

**IMPORTANTE:** Estos endpoints deben coincidir exactamente con los implementados en el backend.

```typescript
// Obtener todas las páginas (para listar en dashboard)
GET /api/pages
Response: { success: true, data: PageDefinition[] }

// Obtener una página por ID (para editar)
// NOTA: El backend debe tener este endpoint para el editor
// Alternativamente, puedes usar el slug si tienes el ID mapeado
GET /api/pages/id/:id  // Si el backend lo soporta
// O almacenar el mapeo ID -> slug en el frontend

// Crear nueva página
POST /api/pages
Body: {
  slug: string;
  title: string;
  metadata?: PageMetadata;
  components: ComponentDefinition[];
}
Response: { success: true, data: PageDefinition }

// Actualizar página
PUT /api/pages/:id  // ID es UUID, no slug
Body: {
  slug: string;
  title: string;
  metadata?: PageMetadata;
  components: ComponentDefinition[];
}
Response: { success: true, data: PageDefinition }

// Eliminar página
DELETE /api/pages/:id  // ID es UUID
Response: { success: true, data: { message: string } }
```

### Notas sobre Endpoints

1. **GET por ID vs Slug:**
   - El frontend consumidor usa `GET /api/pages/:slug` (por slug, puede ser anidado)
   - El frontend editor necesita `GET /api/pages/:id` (por ID para editar)
   - **Solución:** El backend debe tener ambos endpoints, o el editor debe mantener un mapeo ID -> slug

2. **Estructura de Respuesta:**
   - Todas las respuestas siguen el formato `ApiResponse<T>`
   - Siempre incluyen `success: boolean`
   - Datos en `data` o error en `error`

### Manejo de Estado

- Usar React Context o Zustand para estado global del editor
- Estado local para formularios (React Hook Form)
- Estado del canvas (componentes arrastrados, selección actual)

## Tipos TypeScript

**CRÍTICO:** Los tipos deben ser **EXACTAMENTE** los mismos que en el frontend consumidor. 

**Recomendación:** Copia directamente el archivo `types/page.ts` del frontend consumidor, o usa un paquete compartido.

Los tipos deben ser:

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
```

**Nota:** Usa `PageDefinition` (no `Page`) para mantener consistencia con el frontend consumidor.

## Validaciones

Usar Zod para validar:

1. **Página:**
   - slug: string, único, formato válido
   - title: string, requerido
   - components: array, al menos un componente

2. **Componentes:**
   - type: uno de los tipos válidos
   - id: string único dentro de la página
   - props: objeto con propiedades según el tipo

## Componente de Ejemplo: PageEditor

```typescript
import { PageDefinition, ComponentDefinition } from '@/types/page';

export function PageEditor({ pageId }: { pageId?: string }) {
  const [page, setPage] = useState<PageDefinition | null>(null);
  const [selectedComponent, setSelectedComponent] = useState<string | null>(null);
  const [components, setComponents] = useState<ComponentDefinition[]>([]);
  const [loading, setLoading] = useState(false);

  // Cargar página al montar (si existe)
  useEffect(() => {
    if (pageId) {
      loadPage(pageId);
    }
  }, [pageId]);

  const loadPage = async (id: string) => {
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/pages/id/${id}`);
      const result = await response.json();
      if (result.success && result.data) {
        setPage(result.data);
        setComponents(result.data.components);
      }
    } catch (error) {
      console.error('Error loading page:', error);
    } finally {
      setLoading(false);
    }
  };

  const savePage = async () => {
    if (!page) return;
    
    setLoading(true);
    try {
      const url = page.id 
        ? `${API_URL}/pages/${page.id}`  // PUT para actualizar
        : `${API_URL}/pages`;             // POST para crear
      
      const method = page.id ? 'PUT' : 'POST';
      
      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          slug: page.slug,
          title: page.title,
          metadata: page.metadata,
          components: components,
        }),
      });
      
      const result = await response.json();
      if (result.success) {
        // Mostrar notificación de éxito
        setPage(result.data);
      }
    } catch (error) {
      console.error('Error saving page:', error);
      // Mostrar error
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <div className="flex h-screen">
      <ComponentPalette />
      <ComponentCanvas 
        components={components}
        onSelect={setSelectedComponent}
        onUpdate={setComponents}
      />
      <ComponentInspector 
        component={findComponent(selectedComponent)}
        onUpdate={updateComponent}
      />
    </div>
  );
}
```

## Datos de Prueba

Crea una página de ejemplo que coincida con la del backend para poder editarla.

## Variables de Entorno

```env
NEXT_PUBLIC_API_URL=http://localhost:3001/api
```

## Requisitos Adicionales

1. **Autenticación** (Opcional para MVP):
   - Login básico
   - Protección de rutas
   - Session management

2. **Auto-guardado**:
   - Guardar automáticamente cada X segundos (opcional)
   - Indicador de "sin guardar"

3. **Preview en Tiempo Real**:
   - Mostrar preview actualizado mientras se edita
   - Usar iframe o componente de preview que use el mismo ComponentRenderer

4. **Templates**:
   - Plantillas predefinidas (ej: "Página de inicio", "Página de categoría")
   - Cargar template como punto de partida

5. **Historial de Versiones** (Futuro):
   - Guardar versiones de páginas
   - Restaurar versiones anteriores

## Notas de Implementación

1. **Drag and Drop**:
   - Usar `@dnd-kit/core` que es más moderno y flexible que React DnD
   - Implementar tanto drag desde paleta como reordenamiento en canvas

2. **Formularios Dinámicos**:
   - Crear un sistema de schema para cada tipo de componente
   - Generar formularios dinámicamente desde el schema
   - Usar React Hook Form con validación Zod

3. **Preview**:
   - Puedes usar el mismo `ComponentRenderer` del frontend consumidor
   - O crear una versión simplificada solo para preview

4. **IDs Únicos**:
   - Generar IDs únicos para cada componente (usar `uuid` o `nanoid`)
   - Mantener IDs consistentes al duplicar o mover componentes

5. **Jerarquía de Componentes**:
   - Algunos componentes pueden tener children (ArticleList contiene ArticleCards)
   - Validar que solo componentes permitidos puedan ser hijos

## Ejemplo de Uso del Editor

1. Usuario hace click en "Nueva Página"
2. Ingresa título: "Página de Inicio"
3. Arrastra componente "Hero" al canvas
4. Selecciona el Hero y en el inspector ingresa:
   - title: "Bienvenido"
   - subtitle: "Las últimas noticias"
5. Arrastra componente "ArticleList" debajo del Hero
6. Selecciona ArticleList y configura: columns: 3
7. Arrastra 3 componentes "ArticleCard" dentro del ArticleList
8. Configura cada ArticleCard con sus propiedades
9. Hace click en "Guardar"
10. La página se guarda en el backend y está disponible en el frontend consumidor

