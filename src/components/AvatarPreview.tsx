import { useMemo } from 'react'
import { Canvas } from '@react-three/fiber'
import { Environment, OrbitControls } from '@react-three/drei'
import { useAvatarStore } from '../store/avatarStore'

function PlaceholderAvatar() {
  const jawWidth = useAvatarStore((s) => s.headShapeKeys.ancho_mandibula ?? 0)

  const scale = useMemo(
    () => [1 + jawWidth * 0.4, 1, 1 + jawWidth * 0.2] as const,
    [jawWidth],
  )

  return (
    <group scale={scale}>
      <mesh position={[0, 1.1, 0]}>
        <sphereGeometry args={[0.35, 32, 32]} />
        <meshStandardMaterial color="#f5c6a5" roughness={0.6} />
      </mesh>
      <mesh position={[0, 0.45, 0]}>
        <boxGeometry args={[0.55, 0.9, 0.3]} />
        <meshStandardMaterial color="#4a90d9" roughness={0.7} />
      </mesh>
    </group>
  )
}

export function AvatarPreview() {
  return (
    <div className="h-full w-full min-h-[420px] rounded-xl overflow-hidden border border-border bg-surface-light">
      <Canvas camera={{ position: [0, 1, 2.8], fov: 45 }}>
        <ambientLight intensity={0.45} />
        <directionalLight position={[4, 6, 4]} intensity={1.2} castShadow />
        <PlaceholderAvatar />
        <OrbitControls
          enablePan={false}
          minDistance={1.5}
          maxDistance={5}
          target={[0, 0.9, 0]}
        />
        <Environment preset="studio" />
      </Canvas>
    </div>
  )
}
