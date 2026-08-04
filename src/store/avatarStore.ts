import { create } from 'zustand'
import {
  DEFAULT_AVATAR_CONFIG,
  type AvatarConfig,
  type ConfiguratorStep,
} from '../types/avatar'

interface AvatarStore extends AvatarConfig {
  setStep: (step: ConfiguratorStep) => void
  setShapeKey: (key: string, value: number) => void
  reset: () => void
}

export const useAvatarStore = create<AvatarStore>((set) => ({
  ...DEFAULT_AVATAR_CONFIG,

  setStep: (step) => set({ step }),

  setShapeKey: (key, value) =>
    set((state) => ({
      headShapeKeys: {
        ...state.headShapeKeys,
        [key]: Math.max(0, Math.min(1, value)),
      },
    })),

  reset: () => set({ ...DEFAULT_AVATAR_CONFIG }),
}))
