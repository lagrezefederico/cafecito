import { Routes, Route, useNavigate, NavLink } from 'react-router-dom'
import Home from './pages/Home'
import Ranking from './pages/Ranking'
import MiLista from './pages/MiLista'
import Newsletter from './pages/Newsletter'
import DetalleCafeteria from './pages/DetalleCafeteria'
import BrewLogo from './components/BrewLogo'
import { useFavoritos } from './context/FavoritosContext'
import './App.css'

function Nav() {
  const navigate = useNavigate()
  const { favs } = useFavoritos()

  return (
    <nav className="nav">
      <div className="nav-inner">
        <button className="nav-logo" onClick={() => navigate('/')}>
          <BrewLogo size={40} />
          <div className="nav-brand">
            <span className="nav-brand-main">Brew</span>
            <span className="nav-brand-sub">Buenos Aires</span>
          </div>
        </button>

        <div className="nav-links">
          <NavLink to="/" end className={({ isActive }) => isActive ? 'active' : ''}>Descubrir</NavLink>
          <NavLink to="/ranking" className={({ isActive }) => isActive ? 'active' : ''}>Ranking</NavLink>
          <NavLink to="/mi-lista" className={({ isActive }) => isActive ? 'active' : ''}>
            Mi lista
            {favs.length > 0 && <span className="nav-count">{favs.length}</span>}
          </NavLink>
          <NavLink to="/newsletter" className={({ isActive }) => isActive ? 'active' : ''}>
            Newsletter
          </NavLink>
        </div>

        <div className="nav-right">
          <span className="nav-beta"><span className="nav-dot" />V1 · Beta privada</span>
        </div>
      </div>
    </nav>
  )
}

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Routes>
          <Route path="/"              element={<Home />} />
          <Route path="/ranking"       element={<Ranking />} />
          <Route path="/mi-lista"      element={<MiLista />} />
          <Route path="/newsletter"    element={<Newsletter />} />
          <Route path="/cafeteria/:id" element={<DetalleCafeteria />} />
        </Routes>
      </main>
    </>
  )
}
