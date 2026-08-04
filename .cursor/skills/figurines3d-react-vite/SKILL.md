---
name: figurines3d-react-vite
description: >-
  React 19 + Vite 8 architecture and best practices for Figurines3D. Use when
  scaffolding features, organizing folders, TypeScript setup, imports, builds,
  or when the user asks about project structure, arquitectura, or convenciones.
---

# React + Vite — Figurines3D

## Estructura de carpetas

```
src/
├── components/   # UI reutilizable + piezas R3F (AvatarPreview)
├── pages/        # Una ruta = una página
├── store/        # Zustand stores
├── types/        # Interfaces, unions, defaults de dominio
├── App.tsx       # Router + layout shell
├── main.tsx      # Entry point
└── index.css     # Tailwind + @theme
```

| Capa | Responsabilidad |
|------|-----------------|
| `pages/` | Composición de layout de ruta, conecta store + components |
| `components/` | Presentación y lógica local; sin rutas |
| `store/` | Estado global de dominio |
| `types/` | Contratos (avatar JSON, checkout, catálogo) |

## TypeScript

- **Strict mode** activo (`tsconfig.app.json`).
- Tipos de dominio en `types/`, no inline en componentes grandes.
- Imports de tipos: `import type { X } from '...'`.
- `verbatimModuleSyntax`: usar `type` en imports de tipos.

## React 19

- Function components + hooks; sin class components.
- Named exports para páginas y componentes (`export function HomePage`).
- Default export solo en `App.tsx` si conviene al entry.
- `StrictMode` en `main.tsx` (doble render en dev — esperado).

## Vite

- Config en `vite.config.ts` (TypeScript).
- Alias `@/` no configurado aún; usar imports relativos (`../store/...`).
- Scripts: `dev`, `build`, `preview`, `lint` (oxlint).

## Checklist al añadir feature

1. ¿Es estado compartido? → `types/` + `store/`
2. ¿Es una pantalla? → `pages/` + ruta en `App.tsx`
3. ¿Es UI reutilizable? → `components/`
4. ¿Carga Three.js? → considerar `lazy()` en la ruta
5. Ejecutar `npm run build` y `npm run lint` antes de cerrar

## Imports y dependencias

- **3D**: `@react-three/fiber`, `@react-three/drei`, `three` — solo en components 3D.
- **Forms** (checkout): `react-hook-form` — no mezclar con Zustand salvo valores derivados del avatar.
- **No añadir** Redux, styled-components, ni CSS-in-JS sin acuerdo explícito.

## Performance

- Selectores Zustand granulares en listas y Canvas.
- Lazy routes para bundles > 500 KB (configurador, checkout).
- `useMemo` en cálculos 3D derivados de shape keys.
- Assets GLB en `public/models/` o import estático según tamaño.

## Referencia de producto

Ver `docs/documentacion_tecnica_avatar_3d.md` para convenciones del pipeline (shape keys, anclajes, JSON end-to-end). El frontend debe respetar los mismos nombres que Blender.

## Skills relacionadas

- Estado: `figurines3d-zustand`
- Rutas: `figurines3d-routing`
- Estilos: `figurines3d-tailwind`
- 3D: documentación sección 2.2 y skill futura `threejs-configurator` (doc §5)
