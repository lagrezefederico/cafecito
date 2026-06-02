import { useState, useMemo } from 'react'
import cafes from '../data/cafeterias.json'
import CafeCard from '../components/CafeCard'
import { IconSearch, IconClose } from '../components/Icons'
import './Home.css'

const HOODS = ['all', ...new Set(cafes.map(c => c.hood))]

export default function Home() {
  const [query, setQuery]   = useState('')
  const [hood, setHood]     = useState('all')
  const [sort, setSort]     = useState('score')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    let list = cafes.filter(c => {
      const matchHood  = hood === 'all' || c.hood === hood
      const matchQuery = !q || c.name.toLowerCase().includes(q) || c.hood.toLowerCase().includes(q)
      return matchHood && matchQuery
    })
    if (sort === 'score')  list = [...list].sort((a, b) => b.overall - a.overall)
    if (sort === 'coffee') list = [...list].sort((a, b) => b.scores.coffee - a.scores.coffee)
    if (sort === 'name')   list = [...list].sort((a, b) => a.name.localeCompare(b.name))
    return list
  }, [query, hood, sort])

  const hoodCount = (h) => h === 'all' ? cafes.length : cafes.filter(c => c.hood === h).length

  const metaCopy = () => {
    const n = filtered.length
    if (n === 0) return 'Sin resultados'
    if (hood !== 'all' && query) return `${n} ${n === 1 ? 'resultado' : 'resultados'} para "${query}" en ${hood}`
    if (hood !== 'all') return `${n} ${n === 1 ? 'cafetería' : 'cafeterías'} en ${hood}`
    if (query) return `${n} ${n === 1 ? 'resultado' : 'resultados'} para "${query}"`
    return `${n} cafeterías en la ciudad`
  }

  return (
    <div className="home">

      {/* ── Editorial header ── */}
      <header className="home__framing fade-in">
        <div className="home__kicker">Edición primavera · MMXXVI</div>
        <h1 className="home__title">
          Tomá <em>buen</em> café,<br />sin esfuerzo.
        </h1>
        <p className="home__lede">
          Brew rankea cafeterías de especialidad en <strong>Buenos Aires</strong> por
          su café, ambiente y precio — con reseñas de gente que se toma el café en serio.
        </p>
      </header>

      {/* ── Search + sort ── */}
      <div className="home__controls">
        <label className="home__search">
          <IconSearch />
          <input
            type="search"
            placeholder="Buscar por nombre o barrio…"
            value={query}
            onChange={e => setQuery(e.target.value)}
            aria-label="Buscar cafeterías"
          />
          {query && (
            <button className="home__search-clear" onClick={() => setQuery('')} aria-label="Limpiar">
              <IconClose />
            </button>
          )}
        </label>
        <div className="home__sort" role="tablist">
          {[['score','Score'],['coffee','Café'],['name','A → Z']].map(([v, label]) => (
            <button key={v} className={sort === v ? 'active' : ''} onClick={() => setSort(v)}>{label}</button>
          ))}
        </div>
      </div>

      {/* ── Barrio chips ── */}
      <div className="home__chips">
        {HOODS.map(h => (
          <button
            key={h}
            className={`home__chip ${hood === h ? 'active' : ''}`}
            onClick={() => setHood(h)}
          >
            {h === 'all' ? 'Todos los barrios' : h}
            <span className="home__chip-count">{hoodCount(h)}</span>
          </button>
        ))}
      </div>

      {/* ── Meta row ── */}
      <div className="home__meta">
        <span className="home__meta-count">
          {filtered.length > 0 ? <><em>{filtered.length}</em> {filtered.length === 1 ? 'cafetería' : 'cafeterías'}</> : null}
        </span>
        <span className="home__meta-sub">{metaCopy()}</span>
      </div>

      {/* ── List ── */}
      {filtered.length > 0 ? (
        <div className="home__list fade-in" key={`${hood}-${query}-${sort}`}>
          {filtered.map(c => <CafeCard key={c.id} cafe={c} />)}
        </div>
      ) : (
        <div className="home__empty fade-in">
          <div className="home__empty-mark">☕</div>
          <h2 className="home__empty-title">Nada coincide{query ? ` con "${query}"` : ''}.</h2>
          <p className="home__empty-body">
            Probá con otro término o ampliá la búsqueda a todos los barrios.
          </p>
          <button className="home__empty-action" onClick={() => { setQuery(''); setHood('all') }}>
            Limpiar filtros
          </button>
        </div>
      )}

      <footer className="home__footer">
        <span>Brew · Coffee Co. · Buenos Aires</span>
        <span>V1 · Datos de muestra</span>
      </footer>
    </div>
  )
}
