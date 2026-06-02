import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import cafes from '../data/cafeterias.json'
import { useFavoritos } from '../context/FavoritosContext'
import './Ranking.css'

const sorted = [...cafes].sort((a, b) => b.overall - a.overall)

const AWARDS = [
  { key: 'coffee',  label: 'Mejor café',     icon: '☕' },
  { key: 'ambient', label: 'Mejor ambiente',  icon: '✨' },
  { key: 'price',   label: 'Mejor precio',    icon: '💸' },
  { key: 'wifi',    label: 'Mejor wifi',      icon: '⚡' },
].map(a => ({
  ...a,
  winner: cafes.reduce((best, c) => c.scores[a.key] > best.scores[a.key] ? c : best, cafes[0]),
}))

const SCORE_COLOR = { coffee: '#8B4513', ambient: '#6B5B3E', price: '#2E7D32', wifi: '#1565C0' }
const SCORE_LABEL = { coffee: 'Café', ambient: 'Amb.', price: 'Precio', wifi: 'Wifi' }

function HeartIcon({ filled }) {
  return (
    <svg width="19" height="19" viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'} stroke="currentColor"
      strokeWidth="1.8" strokeLinecap="round">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  )
}

export default function Ranking() {
  const navigate = useNavigate()
  const { toggle, isFav } = useFavoritos()

  const cafeAwards = useMemo(() => {
    const map = {}
    AWARDS.forEach(a => {
      if (!map[a.winner.id]) map[a.winner.id] = []
      map[a.winner.id].push(a)
    })
    return map
  }, [])

  return (
    <div className="ranking">

      {/* ── Header editorial ── */}
      <header className="ranking__framing fade-in">
        <div className="ranking__kicker">Edición primavera · MMXXVI · Ranking oficial</div>
        <div className="ranking__header-grid">
          <h1 className="ranking__title">El ranking <em>definitivo</em><br />de Buenos Aires.</h1>
          <p className="ranking__lede">
            Los mejores lugares para tomar café, rankeados por nuestra comunidad según
            café, ambiente, precio y wifi. Actualizado con cada nueva reseña.
          </p>
        </div>
      </header>

      {/* ── Premios por categoría ── */}
      <section className="ranking__awards-section">
        <div className="ranking__section-head">
          <h2 className="ranking__section-title">Premios <em>por categoría</em></h2>
        </div>
        <div className="ranking__awards-grid">
          {AWARDS.map(a => (
            <button key={a.key} className="ranking__award"
              onClick={() => navigate(`/cafeteria/${a.winner.id}`)}>
              <div className="ranking__award-icon">{a.icon}</div>
              <div className="ranking__award-label">{a.label}</div>
              <div className="ranking__award-name">{a.winner.name}</div>
              <div className="ranking__award-score">
                {a.winner.scores[a.key].toFixed(1)}<span> / 10</span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* ── Lista editorial ── */}
      <section className="ranking__list-section">
        <div className="ranking__section-head">
          <h2 className="ranking__section-title">El <em>top {sorted.length}</em></h2>
          <div className="ranking__section-aside">{sorted.length} cafeterías rankeadas</div>
        </div>

        <div className="ranking__list">
          {sorted.map((c, i) => (
            <article key={c.id} className={`ranking__entry ${i === 0 ? 'is-first' : ''}`}>

              <div className="ranking__entry-num">{String(i + 1).padStart(2, '0')}</div>

              <button className="ranking__entry-main" onClick={() => navigate(`/cafeteria/${c.id}`)}>
                <div className="ranking__entry-photo">
                  <img src={c.photos[0]} alt={c.name} loading="lazy" />
                </div>
                <div className="ranking__entry-content">
                  <div className="ranking__entry-head">
                    <div>
                      <div className="ranking__entry-meta">{c.hood} · {c.descriptor}</div>
                      <h3 className="ranking__entry-name">{c.name}</h3>
                    </div>
                    <div className="ranking__entry-score">
                      {c.overall.toFixed(1)}<sup>/10</sup>
                    </div>
                  </div>
                  <p className="ranking__entry-desc">{c.description}</p>
                  <div className="ranking__entry-bars">
                    {Object.entries(c.scores).map(([k, v]) => (
                      <div key={k} className="ranking__mini-bar">
                        <span className="ranking__mini-label">{SCORE_LABEL[k]}</span>
                        <div className="ranking__mini-track">
                          <div className="ranking__mini-fill"
                            style={{ width: `${(v / 10) * 100}%`, background: SCORE_COLOR[k] }} />
                        </div>
                        <span className="ranking__mini-val">{v.toFixed(1)}</span>
                      </div>
                    ))}
                  </div>
                  {cafeAwards[c.id] && (
                    <div className="ranking__entry-awards">
                      {cafeAwards[c.id].map(a => (
                        <span key={a.key} className="ranking__entry-award-badge">
                          {a.icon} {a.label}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </button>

              <button
                className={`ranking__entry-fav ${isFav(c.id) ? 'active' : ''}`}
                onClick={() => toggle(c.id)}
                aria-label={isFav(c.id) ? 'Quitar de mi lista' : 'Guardar en mi lista'}
              >
                <HeartIcon filled={isFav(c.id)} />
              </button>

            </article>
          ))}
        </div>
      </section>

      <footer className="ranking__footer">
        <span>Brew · Coffee Co. · Buenos Aires</span>
        <span>Ranking V1 · Datos de muestra</span>
      </footer>
    </div>
  )
}
