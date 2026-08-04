---
name: figurines3d-tailwind
description: >-
  Tailwind CSS v4 styling conventions for Figurines3D. Use when writing UI
  classes, theme tokens, layout, responsive design, or when the user mentions
  Tailwind, estilos, CSS, or design tokens.
---

# Tailwind CSS v4 — Figurines3D

## Setup

- Plugin: `@tailwindcss/vite` en `vite.config.ts`
- Entrada única: `@import 'tailwindcss'` en `src/index.css`
- **No** usar `tailwind.config.js` (v4 usa `@theme` en CSS)

## Tokens del proyecto

Definidos en `src/index.css` → `@theme`. Generan utilidades automáticas:

| Token CSS | Clase Tailwind | Uso |
|-----------|----------------|-----|
| `--color-surface` | `bg-surface`, `text-surface` | Fondo base, texto sobre accent |
| `--color-surface-light` | `bg-surface-light` | Paneles, cards |
| `--color-accent` | `bg-accent`, `text-accent`, `border-accent` | CTAs, links activos |
| `--color-accent-muted` | `bg-accent-muted` | Fondos sutiles |
| `--color-text` | `text-text` | Cuerpo |
| `--color-text-heading` | `text-text-heading` | Títulos |
| `--color-border` | `border-border` | Bordes |

**Nuevo color**: añadirlo en `@theme`, no hardcodear hex en componentes salvo excepciones 3D (materiales Three.js).

## Reglas de estilo

1. **Utility-first** en JSX; evitar CSS modules o archivos `.css` por componente.
2. **Layout**: `max-w-6xl mx-auto px-4` para contenido; `min-h-svh` para altura viewport.
3. **Estados**: `hover:`, `focus-visible:`, `transition` en interactivos.
4. **Responsive**: mobile-first (`lg:flex-row`, `sm:text-5xl`).
5. **Accesibilidad**: `type="button"` en botones no-submit; contraste sobre `surface`.

## Patrones del configurador

```tsx
// Panel lateral
className="rounded-xl border border-border bg-surface-light p-4"

// Tab activo / inactivo
step === id
  ? 'bg-accent text-surface'
  : 'border border-border bg-surface-light text-text hover:border-accent'

// CTA principal
className="rounded-lg bg-accent px-6 py-3 font-semibold text-surface hover:opacity-90"
```

## Evitar

- Clases arbitrarias repetidas → extraer componente UI (`Button`, `Panel`) si se repite 3+ veces.
- `@apply` masivo (preferir utilidades en JSX).
- Estilos inline `style={{}}` en UI React (ok en R3F/Three.js).

## Canvas 3D

El contenedor del preview necesita altura explícita:

```tsx
className="h-full w-full min-h-[420px] rounded-xl overflow-hidden border border-border bg-surface-light"
```

No poner Tailwind dentro del `<Canvas>`; solo en wrappers DOM.
