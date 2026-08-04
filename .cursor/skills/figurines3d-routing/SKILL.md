---
name: figurines3d-routing
description: >-
  React Router v7 navigation patterns for Figurines3D. Use when adding routes,
  pages, links, lazy loading, or when the user mentions react-router, navegación,
  rutas, or BrowserRouter.
---

# React Router — Figurines3D

## Stack

- **react-router-dom 7** con `BrowserRouter` en `src/App.tsx`
- Una **página = un archivo** en `src/pages/`
- Layout compartido (header/nav) vive en `App.tsx`, no en cada página

## Rutas actuales

| Path | Componente | Propósito |
|------|------------|-----------|
| `/` | `HomePage` | Landing |
| `/configurador` | `ConfiguratorPage` | Configurador 3D |

## Añadir una ruta

1. Crear `src/pages/NuevaPage.tsx` (export named function).
2. Registrar en `App.tsx`:

```tsx
<Route path="/nueva" element={<NuevaPage />} />
```

3. Añadir `<Link to="/nueva">` en el nav si es pública.

## Convenciones

- **Links internos**: siempre `<Link to="...">`, nunca `<a href>` para SPA.
- **Navegación programática**: `useNavigate()` desde componentes de página o hooks.
- **Params**: `useParams()` para IDs (`/pedido/:id`); validar en la página.
- **404**: añadir `<Route path="*" element={<NotFoundPage />} />` al final de `<Routes>`.

## Code-splitting (recomendado para rutas pesadas)

El configurador carga Three.js (~1 MB). Usar lazy load:

```tsx
import { lazy, Suspense } from 'react'

const ConfiguratorPage = lazy(() =>
  import('./pages/ConfiguratorPage').then((m) => ({ default: m.ConfiguratorPage }))
)

<Route
  path="/configurador"
  element={
    <Suspense fallback={<div className="p-8 text-text">Cargando…</div>}>
      <ConfiguratorPage />
    </Suspense>
  }
/>
```

Aplicar lazy load a rutas con R3F, checkout o formularios grandes; mantener HomePage eager.

## Estructura futura sugerida

```
/                 → HomePage
/configurador     → ConfiguratorPage
/checkout         → CheckoutPage (react-hook-form)
/pedido/:id       → OrderStatusPage
```

No usar Next.js file-based routing; este proyecto es **Vite SPA**.
