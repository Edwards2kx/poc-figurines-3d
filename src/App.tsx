import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import { ConfiguratorPage } from './pages/ConfiguratorPage'
import { HomePage } from './pages/HomePage'

export default function App() {
  return (
    <BrowserRouter>
      <header className="border-b border-border px-4 py-3">
        <nav className="mx-auto flex max-w-6xl items-center gap-6">
          <Link
            to="/"
            className="text-sm font-semibold text-text-heading hover:text-accent"
          >
            Figurines3D
          </Link>
          <Link
            to="/configurador"
            className="text-sm text-text hover:text-accent"
          >
            Configurador
          </Link>
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/configurador" element={<ConfiguratorPage />} />
      </Routes>
    </BrowserRouter>
  )
}
