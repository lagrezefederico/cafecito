import { useState, useLayoutEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import cafes from '../data/cafeterias.json'
import ScoreBar from '../components/ScoreBar'
import Stars from '../components/Stars'
import { IconArrowLeft, IconLock } from '../components/Icons'
import './DetalleCafeteria.css'

export default function DetalleCafeteria() {
  const { id } = useParams()
  const navigate = useNavigate()
  const cafe = cafes.find(c => c.id === parseInt(id))

  const [activePhoto, setActivePhoto] = useState(0)
  const [shake, setShake] = useState(false)
  const [showTip, setShowTip] = useState(false)

  useLayoutEffect(() => { window.scrollTo(0, 0) }, [])

  if (!cafe) {
    return (
      <div className="detalle__notfound fade-in">
        <div className="detalle__empty-mark">404</div>
        <h2 className="detalle__empty-title">Esa cafetería no existe (aún).</h2>
        <p className="detalle__empty-body">Puede que haya cerrado o que el link esté roto.</p>
        <button className="detalle__empty-action" onClick={() => navigate('/')}>Volver al ranking</button>
      </div>
    )
  }

  const reviewAvg = cafe.reviews.length
    ? cafe.reviews.reduce((a, r) => a + r.stars, 0) / cafe.reviews.length
    : 0

  const handleCTA = () => {
    setShake(true); setShowTip(true)
    setTimeout(() => setShake(false), 420)
    setTimeout(() => setShowTip(false), 1800)
  }

  return (
    <div className="detalle fade-in">

      {/* ── Back ── */}
      <button className="detalle__back" onClick={() => navigate(-1)}>
        <IconArrowLeft /> Volver al ranking
      </button>

      {/* ── Hero: foto izq | info der ── */}
      <div className="detalle__hero">
        <div className="detalle__hero-media">
          <img src={cafe.photos[activePhoto]} alt={cafe.name} key={activePhoto} className="fade-in" />
          {cafe.photos.length > 1 && (
            <div className="detalle__thumbs">
              {cafe.photos.map((p, i) => (
                <button key={i} className={`detalle__thumb ${i === activePhoto ? 'active' : ''}`}
                  onClick={() => setActivePhoto(i)} aria-label={`Foto ${i + 1}`}>
                  <img src={p} alt="" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="detalle__hero-info">
          <div>
            <div className="detalle__hood">{cafe.hood} · Buenos Aires</div>
            <h1 className="detalle__name">{cafe.name}</h1>
            <p className="detalle__desc">{cafe.description}</p>
          </div>
          <div className="detalle__stats">
            <div className="detalle__stat">
              <div className="detalle__stat-label">Score general</div>
              <div className="detalle__stat-value detalle__stat-value--big">
                {cafe.overall.toFixed(1)}<sup>/ 10</sup>
              </div>
            </div>
            <div className="detalle__stat">
              <div className="detalle__stat-label">Reseñas</div>
              <div className="detalle__stat-value"><em>{cafe.reviews.length}</em></div>
            </div>
            <div className="detalle__stat">
              <div className="detalle__stat-label">Precio</div>
              <div className="detalle__stat-value">{cafe.price}</div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Scores + Reviews en dos columnas ── */}
      <div className="detalle__content">
        {/* Columna izquierda: scores */}
        <section>
          <div className="detalle__section-head">
            <h2 className="detalle__section-title">Scores por <em>categoría</em></h2>
            <div className="detalle__section-aside">{cafe.reviews.length} reseñas</div>
          </div>
          <div className="detalle__scores">
            <ScoreBar kind="coffee"  value={cafe.scores.coffee}  />
            <ScoreBar kind="ambient" value={cafe.scores.ambient} />
            <ScoreBar kind="price"   value={cafe.scores.price}   />
            <ScoreBar kind="wifi"    value={cafe.scores.wifi}    />
          </div>
        </section>

        {/* Columna derecha: reviews */}
        <section>
          <div className="detalle__section-head">
            <h2 className="detalle__section-title">Lo que dice <em>la gente</em></h2>
            <div className="detalle__review-avg detalle__section-aside">
              <Stars value={reviewAvg} size="sm" />
              <span>{reviewAvg.toFixed(1)} · {cafe.reviews.length} reseñas</span>
            </div>
          </div>
          <div className="detalle__reviews">
            {cafe.reviews.map((r, i) => (
              <article key={i} className="review">
                <div className="review__head">
                  <div className="review__avatar">{r.initial}</div>
                  <div className="review__meta">
                    <span className="review__author">{r.author}</span>
                    <span className="review__date">{r.date}</span>
                  </div>
                  <Stars value={r.stars} size="sm" />
                </div>
                <p className="review__text">{r.text}</p>
                <div className="review__foot">
                  <span className="review__tag">#{r.tag}</span>
                  <span className="review__util">Útil · 12</span>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>

      {/* ── CTA ── */}
      <section className="detalle__section detalle__section--last">
        <div className="detalle__cta">
          <div>
            <p className="detalle__cta-text">¿Tomaste un café acá? Pronto vas a poder dejar tu reseña.</p>
            <div className="detalle__cta-sub">Estamos terminando el flujo de reviews · habilita en V2</div>
          </div>
          <button className={`detalle__cta-btn ${shake ? 'shake' : ''}`}
            onClick={handleCTA} onMouseEnter={() => setShowTip(true)} onMouseLeave={() => setShowTip(false)}>
            <span className={`detalle__cta-tip ${showTip ? 'show' : ''}`}>Estamos en eso →</span>
            <IconLock /> Dejar reseña
            <span className="detalle__cta-tag">Próximamente</span>
          </button>
        </div>
      </section>

      <footer className="detalle__footer">
        <span>{cafe.name} · {cafe.hood}</span>
        <span>Brew · V1</span>
      </footer>
    </div>
  )
}
