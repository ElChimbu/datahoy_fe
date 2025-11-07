# Checklist de Integración - DataHoy

Este documento asegura que el backend y frontend editor estén correctamente integrados con el frontend consumidor.

## ✅ Tipos TypeScript

- [ ] Los tipos en `backend/src/types/page.types.ts` coinciden EXACTAMENTE con `frontend-consumidor/types/page.ts`
- [ ] Los tipos en `frontend-editor/types/page.ts` coinciden EXACTAMENTE con `frontend-consumidor/types/page.ts`
- [ ] `ComponentType` incluye todos los componentes: Hero, ArticleCard, ArticleList, Section, Text, Image, Container
- [ ] `PageDefinition` tiene los campos: id, slug, title, metadata?, components, createdAt?, updatedAt?

## ✅ Endpoints del Backend

### Frontend Consumidor
- [ ] `GET /api/pages/:slug` - Maneja slugs anidados correctamente (ej: `noticias/tecnologia`)
- [ ] `GET /api/pages` - Devuelve todas las páginas
- [ ] Respuestas siguen el formato `{ success: boolean, data?: T, error?: string }`

### Frontend Editor
- [ ] `GET /api/pages/id/:id` - Obtiene página por ID (UUID)
- [ ] `POST /api/pages` - Crea nueva página
- [ ] `PUT /api/pages/:id` - Actualiza página por ID
- [ ] `DELETE /api/pages/:id` - Elimina página por ID
- [ ] `GET /api/pages` - Lista todas las páginas (para dashboard)

## ✅ Manejo de Rutas Anidadas (CRÍTICO)

- [ ] El backend captura correctamente slugs anidados en `GET /api/pages/:slug`
- [ ] Implementación usando wildcard (`/api/pages/*`) o middleware personalizado
- [ ] Los slugs se almacenan como string completo en la base de datos (ej: `"noticias/tecnologia"`)
- [ ] El frontend consumidor normaliza slugs correctamente (elimina barras al inicio/final)

## ✅ Formato de Datos

### PageDefinition
```typescript
{
  id: string;              // UUID
  slug: string;            // Puede ser anidado: "noticias/tecnologia"
  title: string;
  metadata?: {
    description?: string;
    keywords?: string[];
    ogImage?: string;
  };
  components: ComponentDefinition[];
  createdAt?: string;      // ISO 8601
  updatedAt?: string;      // ISO 8601
}
```

### ComponentDefinition
```typescript
{
  type: ComponentType;     // 'Hero' | 'ArticleCard' | ...
  id: string;              // Único dentro de la página
  props: {
    [key: string]: any;    // Props específicas del componente
  };
  children?: ComponentDefinition[];  // Componentes anidados
}
```

## ✅ Validaciones

### Backend
- [ ] Slug es único en la base de datos
- [ ] Slug solo contiene letras, números, guiones y barras
- [ ] Title es requerido
- [ ] Components es un array válido
- [ ] Cada componente tiene type, id, y props
- [ ] IDs de componentes son únicos dentro de una página

### Frontend Editor
- [ ] Validación de slug antes de guardar
- [ ] Validación de componentes antes de guardar
- [ ] IDs únicos para componentes (usar uuid o nanoid)
- [ ] Validación de props según el tipo de componente

## ✅ CORS y Configuración

### Backend
- [ ] CORS configurado para permitir requests desde `http://localhost:3000` (frontend consumidor)
- [ ] CORS configurado para permitir requests desde `http://localhost:3002` (frontend editor, si está en puerto diferente)
- [ ] Variables de entorno configuradas: PORT, DATABASE_URL, CORS_ORIGIN

### Frontend Consumidor
- [ ] Variable de entorno: `NEXT_PUBLIC_API_URL=http://localhost:3001/api`
- [ ] Manejo de errores cuando el backend no está disponible

### Frontend Editor
- [ ] Variable de entorno: `NEXT_PUBLIC_API_URL=http://localhost:3001/api`
- [ ] Manejo de errores cuando el backend no está disponible

## ✅ Flujo Completo de Integración

### Crear Página desde Editor
1. [ ] Editor crea página con slug `"noticias/tecnologia"`
2. [ ] Frontend editor envía `POST /api/pages` con PageDefinition
3. [ ] Backend valida y guarda en base de datos
4. [ ] Backend devuelve página creada con ID y timestamps
5. [ ] Frontend editor muestra éxito

### Acceder desde Frontend Consumidor
1. [ ] Usuario visita `/noticias/tecnologia`
2. [ ] Frontend consumidor llama `GET /api/pages/noticias/tecnologia`
3. [ ] Backend devuelve página desde base de datos
4. [ ] Frontend consumidor renderiza página con ComponentRenderer
5. [ ] Página se muestra correctamente

### Editar Página desde Editor
1. [ ] Editor carga página existente por ID
2. [ ] Editor modifica componentes
3. [ ] Editor guarda con `PUT /api/pages/:id`
4. [ ] Backend actualiza en base de datos
5. [ ] Frontend consumidor puede acceder a la página actualizada inmediatamente

## ✅ Pruebas

### Backend
- [ ] Test: Crear página con slug simple (`"home"`)
- [ ] Test: Crear página con slug anidado (`"noticias/tecnologia"`)
- [ ] Test: Obtener página por slug anidado
- [ ] Test: Validar slug único
- [ ] Test: Validar estructura de componentes

### Frontend Consumidor
- [ ] Test: Renderizar página con Hero
- [ ] Test: Renderizar página con ArticleList y ArticleCards anidados
- [ ] Test: Manejar 404 cuando página no existe
- [ ] Test: Manejar error cuando backend no está disponible

### Frontend Editor
- [ ] Test: Crear nueva página
- [ ] Test: Cargar página existente
- [ ] Test: Guardar cambios
- [ ] Test: Eliminar página
- [ ] Test: Drag and drop de componentes
- [ ] Test: Editar propiedades de componente

## ✅ Documentación

- [ ] README del backend explica los endpoints
- [ ] README del frontend consumidor explica el sistema de rutas dinámicas
- [ ] README del frontend editor explica cómo usar el editor
- [ ] Todos los tipos están documentados
- [ ] Ejemplos de uso incluidos

## Notas Importantes

1. **Rutas Anidadas:** El manejo de slugs anidados es crítico. Asegúrate de que el backend use wildcard o middleware personalizado.

2. **Consistencia de Tipos:** Los tipos deben ser idénticos en los tres proyectos. Considera usar un paquete compartido o copiar directamente.

3. **IDs vs Slugs:** 
   - Frontend consumidor usa slugs (pueden ser anidados)
   - Frontend editor usa IDs (UUID) para editar
   - Backend debe soportar ambos

4. **Timestamps:** `createdAt` y `updatedAt` son opcionales en la interfaz pero deben incluirse en las respuestas del backend.

