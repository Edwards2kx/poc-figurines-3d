export type ConfiguratorStep = 'style' | 'face' | 'clothing' | 'pose'

export interface AvatarConfig {
  step: ConfiguratorStep
  headShapeKeys: Record<string, number>
  bodyId: string | null
  clothingIds: string[]
  poseId: string | null
}

export const DEFAULT_SHAPE_KEYS: Record<string, number> = {
  ancho_mandibula: 0,
  tamano_nariz: 0,
}

export const DEFAULT_AVATAR_CONFIG: AvatarConfig = {
  step: 'style',
  headShapeKeys: { ...DEFAULT_SHAPE_KEYS },
  bodyId: null,
  clothingIds: [],
  poseId: null,
}
