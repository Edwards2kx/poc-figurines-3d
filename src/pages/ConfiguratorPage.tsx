import { AvatarPreview } from '../components/AvatarPreview'
import { useAvatarStore } from '../store/avatarStore'
import { DEFAULT_SHAPE_KEYS, type ConfiguratorStep } from '../types/avatar'

const STEPS: { id: ConfiguratorStep; label: string }[] = [
  { id: 'style', label: 'Estilo' },
  { id: 'face', label: 'Rostro' },
  { id: 'clothing', label: 'Ropa' },
  { id: 'pose', label: 'Pose' },
]

export function ConfiguratorPage() {
  const step = useAvatarStore((s) => s.step)
  const headShapeKeys = useAvatarStore((s) => s.headShapeKeys)
  const setStep = useAvatarStore((s) => s.setStep)
  const setShapeKey = useAvatarStore((s) => s.setShapeKey)
  const reset = useAvatarStore((s) => s.reset)

  return (
    <div className="mx-auto flex min-h-svh max-w-6xl flex-col gap-6 px-4 py-8 lg:flex-row">
      <aside className="flex w-full flex-col gap-6 lg:w-80 lg:shrink-0">
        <header>
          <h1 className="text-2xl font-semibold text-text-heading">
            Configurador
          </h1>
          <p className="mt-1 text-sm text-text">
            Ajusta tu avatar. Los cambios se reflejan en la vista previa 3D.
          </p>
        </header>

        <nav className="flex flex-wrap gap-2">
          {STEPS.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              onClick={() => setStep(id)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
                step === id
                  ? 'bg-accent text-surface'
                  : 'border border-border bg-surface-light text-text hover:border-accent'
              }`}
            >
              {label}
            </button>
          ))}
        </nav>

        {step === 'face' && (
          <section className="space-y-4 rounded-xl border border-border bg-surface-light p-4">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-text-heading">
              Shape keys
            </h2>
            {Object.keys(DEFAULT_SHAPE_KEYS).map((key) => (
              <label key={key} className="block space-y-1">
                <span className="text-xs text-text">{key.replace(/_/g, ' ')}</span>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.01}
                  value={headShapeKeys[key] ?? 0}
                  onChange={(e) => setShapeKey(key, Number(e.target.value))}
                  className="w-full accent-accent"
                />
              </label>
            ))}
          </section>
        )}

        {step !== 'face' && (
          <p className="rounded-xl border border-dashed border-border bg-surface-light p-4 text-sm text-text">
            Paso &quot;{step}&quot; — catálogo pendiente de integrar.
          </p>
        )}

        <button
          type="button"
          onClick={reset}
          className="rounded-lg border border-border px-4 py-2 text-sm text-text transition hover:border-accent hover:text-text-heading"
        >
          Reiniciar configuración
        </button>
      </aside>

      <section className="min-h-[480px] flex-1">
        <AvatarPreview />
      </section>
    </div>
  )
}
