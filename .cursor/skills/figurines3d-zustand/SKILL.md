---
name: figurines3d-zustand
description: >-
  Zustand state management conventions for Figurines3D. Use when adding or
  modifying stores, avatar configuration state, selectors, actions, or when the
  user mentions Zustand, estado global, or useAvatarStore.
---

# Zustand — Figurines3D

## Stack

- **Zustand 5** (no Redux, no Context para estado de dominio)
- Tipos de dominio en `src/types/`; stores en `src/store/`

## Patrón de store

1. Definir la **forma del estado** como interface en `src/types/` (ej. `AvatarConfig`).
2. Extender con **acciones** en el store: `interface XStore extends XConfig { setX: ... }`.
3. Exportar defaults desde types: `DEFAULT_AVATAR_CONFIG`, `DEFAULT_SHAPE_KEYS`.
4. Crear store con `create<Store>((set) => ({ ...defaults, actions }))`.

```typescript
// src/store/avatarStore.ts
interface AvatarStore extends AvatarConfig {
  setStep: (step: ConfiguratorStep) => void
  reset: () => void
}

export const useAvatarStore = create<AvatarStore>((set) => ({
  ...DEFAULT_AVATAR_CONFIG,
  setStep: (step) => set({ step }),
  reset: () => set({ ...DEFAULT_AVATAR_CONFIG }),
}))
```

## Reglas

| Hacer | Evitar |
|-------|--------|
| Selectores granulares: `useAvatarStore((s) => s.step)` | `useAvatarStore()` sin selector (re-render global) |
| Validar rangos en acciones (ej. shape keys 0–1) | Mutar state fuera de acciones del store |
| Un store por dominio (`avatarStore`, `checkoutStore`) | Un mega-store con UI + dominio mezclados |
| `set((state) => ({ ... }))` para merges anidados | Duplicar tipos entre store y types |

## Avatar config (fuente de verdad)

El JSON de configuración del avatar viaja a backend y Blender. Mantener:

- Nombres de shape keys idénticos al pipeline (`ancho_mandibula`, `tamano_nariz`, …).
- Tipos en `src/types/avatar.ts` como contrato compartido.
- `reset()` siempre restaura `DEFAULT_AVATAR_CONFIG`.

## Nuevo store

```
src/types/checkout.ts     → interfaces + defaults
src/store/checkoutStore.ts → create + acciones
```

No persistir en localStorage hasta que el producto lo requiera; si se añade, usar middleware `persist` de zustand con una key namespaced (`figurines3d-avatar`).

## Componentes 3D (R3F)

Stores pueden leerse dentro de hijos del `<Canvas>`. Usar selectores mínimos para no re-renderizar la escena entera en cada cambio de UI.
