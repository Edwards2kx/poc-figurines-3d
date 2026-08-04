---
name: figurines3d-threejs
description: >-
  Three.js and React Three Fiber patterns for the Figurines3D configurator.
  Use when loading GLB models, morph targets, OrbitControls, Draco compression,
  or when the user mentions three.js, R3F, @react-three, preview 3D, or GLB.
---

# Three.js / R3F — Figurines3D

## Stack

- `three` — motor WebGL
- `@react-three/fiber` — Canvas declarativo
- `@react-three/drei` — `useGLTF`, `OrbitControls`, `Environment`, helpers Draco

Componente principal: `src/components/AvatarPreview.tsx`.

## Patrón Canvas

```tsx
// Wrapper DOM con altura fija (Tailwind)
<div className="h-full min-h-[420px] ...">
  <Canvas camera={{ position: [0, 1, 2.8], fov: 45 }}>
    <ambientLight />
    <directionalLight />
    {/* escena */}
    <OrbitControls enablePan={false} target={[0, 0.9, 0]} />
    <Environment preset="studio" />
  </Canvas>
</div>
```

- Luces y controles **dentro** de `<Canvas>`.
- Clases Tailwind **fuera** de `<Canvas>` (solo en wrapper DOM).

## Cargar GLB

Preferir `useGLTF` de drei:

```tsx
import { useGLTF } from '@react-three/drei'

function HeadModel(props: JSX.IntrinsicElements['group']) {
  const { scene } = useGLTF('/models/head.glb')
  return <primitive object={scene} {...props} />
}

useGLTF.preload('/models/head.glb')
```

Modelos en `public/models/`. Referencia POC: `facecap.glb` (morph targets ARKit) — ver `docs/documentacion_tecnica_avatar_3d.md` §4.

## Morph targets (shape keys)

Mismo patrón que la demo `webgl_morphtargets_face.html`:

1. Cargar mesh con `morphTargetDictionary` / `morphTargetInfluences`.
2. Leer valor del store Zustand (`headShapeKeys.ancho_mandibula`).
3. Asignar: `mesh.morphTargetInfluences[index] = value` (0–1).

Nombres de shape keys **idénticos** al pipeline Blender (`ancho_mandibula`, `tamano_nariz`, …).

## Parentar cabeza al cuerpo

Usar anclajes con nombre fijo (`cuello_anclaje`). En R3F: `<group ref={socket}>` en el cuerpo; cabeza como hijo del socket.

## Draco (catálogo grande)

```tsx
import { useGLTF } from '@react-three/drei'

// drei configura DRACOLoader; colocar decoders en public/draco/
useGLTF.setDecoderPath('/draco/')
```

GLB web = subdivisión baja + Draco; STL impresión = pipeline Blender separado.

## Estado + rendimiento

- Selectores Zustand mínimos dentro de meshes (`useAvatarStore((s) => s.headShapeKeys.x)`).
- `useMemo` / `useFrame` solo cuando el cálculo sea costoso.
- Lazy-load la ruta `/configurador` para no cargar three.js en home.

## Evitar

- Manipular la escena three.js imperativamente fuera de R3F hooks.
- Importar `three` loaders manualmente si drei ya expone el helper.
- Mezclar lógica de checkout o routing dentro de componentes 3D.
