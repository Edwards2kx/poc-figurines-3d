import { Link } from 'react-router-dom'

export function HomePage() {
  return (
    <main className="mx-auto flex min-h-svh max-w-3xl flex-col items-center justify-center gap-8 px-6 py-16 text-center">
      <div className="space-y-4">
        <p className="text-sm font-medium uppercase tracking-widest text-accent">
          Figurines3D
        </p>
        <h1 className="text-4xl font-semibold text-text-heading sm:text-5xl">
          Crea tu avatar 3D personalizado
        </h1>
        <p className="mx-auto max-w-xl text-lg text-text">
          Configura estilo, rostro, ropa y pose. Preview en tiempo real con
          Three.js — listo para impresión 3D.
        </p>
      </div>

      <Link
        to="/configurador"
        className="rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-surface transition hover:opacity-90"
      >
        Abrir configurador
      </Link>
    </main>
  )
}
