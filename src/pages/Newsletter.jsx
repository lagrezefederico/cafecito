import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Newsletter.css'

const PERKS = [
  {
    icon: '📅',
    title: 'Ranking del mes',
    desc: 'El top 5 actualizado con las cafeterías que más subieron y bajaron según las últimas reseñas.',
  },
  {
    icon: '☕',
    title: 'Tip del barista',
    desc: 'Una técnica de preparación diferente cada edición: desde el V60 hasta el sifón japonés.',
  },
  {
    icon: '📍',
    title: 'Apertura del mes',
    desc: 'La cafetería nueva que tenés que conocer antes que todos. Siempre con dirección y horarios.',
  },
  {
    icon: '🎁',
    title: 'Beneficios exclusivos',
    desc: 'Descuentos y consumiciones gratis en cafeterías del ranking, solo para suscriptores de Brew.',
  },
]

export default function Newsletter() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email.includes('@')) {
      setError('Ingresá un email válido.')
      return
    }
    setError('')
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="nl nl--success">
        <div className="nl__success fade-in">
          <div className="nl__success-icon">☕</div>
          <h1 className="nl__success-title">¡Ya sos parte<br />de <em>Brew.</em></h1>
          <p className="nl__success-body">
            Te mandamos un mail a <strong>{email}</strong> para confirmar.
            La próxima edición llega el primer lunes del mes.
          </p>
          <div className="nl__success-actions">
            <button className="nl__btn" onClick={() => navigate('/')}>Ir a descubrir</button>
            <button className="nl__btn nl__btn--ghost" onClick={() => navigate('/ranking')}>Ver el ranking</button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="nl">

      {/* ── Header ── */}
      <header className="nl__framing fade-in">
        <div className="nl__kicker">Brew · Newsletter mensual · Gratis</div>
        <div className="nl__header-grid">
          <h1 className="nl__title">Café bueno,<br />en tu <em>bandeja.</em></h1>
          <p className="nl__lede">
            Una vez al mes, lo mejor del mundo del café porteño directo a tu mail —
            sin spam, sin relleno. Solo lo que vale la pena leer.
          </p>
        </div>
      </header>

      {/* ── Perks ── */}
      <section className="nl__perks">
        <div className="nl__section-head">
          <h2 className="nl__section-title">¿Qué vas a <em>recibir?</em></h2>
        </div>
        <div className="nl__perks-grid">
          {PERKS.map(p => (
            <div key={p.title} className="nl__perk">
              <div className="nl__perk-icon">{p.icon}</div>
              <h3 className="nl__perk-title">{p.title}</h3>
              <p className="nl__perk-desc">{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Form ── */}
      <section className="nl__form-section">
        <div className="nl__form-wrap">
          <div className="nl__form-copy">
            <div className="nl__form-num">+240</div>
            <p className="nl__form-sub">cafeteros ya suscriptos</p>
          </div>
          <form className="nl__form" onSubmit={handleSubmit}>
            <div className="nl__form-label">Tu email</div>
            <div className="nl__input-row">
              <input
                type="email"
                className="nl__input"
                placeholder="vos@example.com"
                value={email}
                onChange={e => { setEmail(e.target.value); setError('') }}
                required
              />
              <button type="submit" className="nl__btn nl__btn--submit">
                Suscribirme
              </button>
            </div>
            {error && <p className="nl__error">{error}</p>}
            <p className="nl__disclaimer">
              Sin spam. Podés darte de baja cuando quieras. No compartimos tu email con nadie.
            </p>
          </form>
        </div>
      </section>

      {/* ── Edición anterior ── */}
      <section className="nl__prev">
        <div className="nl__section-head">
          <h2 className="nl__section-title">La última <em>edición</em></h2>
          <div className="nl__section-aside">Mayo 2026</div>
        </div>
        <div className="nl__prev-card">
          <div className="nl__prev-tag">Edición #04 · Mayo 2026</div>
          <h3 className="nl__prev-title">Chacarita se convirtió en el barrio más cafetero de Buenos Aires</h3>
          <p className="nl__prev-body">
            Este mes analizamos el boom de cafeterías de especialidad en Chacarita — y por qué
            desplazó a Palermo como el barrio más interesante para tomar café. Más: el tip del mes
            (cómo hacer un aeropress en casa) y la apertura de Cuervo Café.
          </p>
          <div className="nl__prev-meta">
            <span>☕ Tip: Aeropress paso a paso</span>
            <span>📍 Apertura: Cuervo Café</span>
            <span>📅 Ranking: Espresso Lab sube al #1</span>
          </div>
        </div>
      </section>

      <footer className="nl__footer">
        <span>Brew · Newsletter · Buenos Aires</span>
        <span>V1 · Datos de muestra</span>
      </footer>
    </div>
  )
}
