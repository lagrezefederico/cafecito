import { useNavigate } from 'react-router-dom'
import cafes from '../data/cafeterias.json'
import CafeCard from '../components/CafeCard'
import { useFavoritos } from '../context/FavoritosContext'
import { IconLock } from '../components/Icons'
import './MiLista.css'

export default function MiLista() {
  const navigate = useNavigate()
  const { favs } = useFavoritos()
  const saved = cafes.filter(c => favs.includes(c.id))

  if (saved.length === 0) {
    return (
      <div className="milista milista--empty">
        <div className="milista__empty fade-in">
          <div className="milista__empty-num">0</div>
          <h1 className="milista__empty-title">Tu lista está<br /><em>vacía.</em></h1>
          <p className="milista__empty-body">
            Guardá las cafeterías que querés visitar — o las que ya fuiste y querés recordar.
            Tocá el <span className="milista__heart-hint">♡</span> en cualquier cafetería para agregarla acá.
          </p>
          <div className="milista__empty-actions">
            <button className="milista__empty-btn" onClick={() => navigate('/')}>
              Ir a descubrir
            </button>
            <button className="milista__empty-btn milista__empty-btn--ghost" onClick={() => navigate('/ranking')}>
              Ver el ranking
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="milista">
      <header className="milista__framing fade-in">
        <div className="milista__kicker">Tu colección personal · {saved.length} {saved.length === 1 ? 'cafetería guardada' : 'cafeterías guardadas'}</div>
        <div className="milista__header-grid">
          <h1 className="milista__title">Mi <em>lista</em>.</h1>
          <p className="milista__lede">
            Las cafeterías que marcaste para visitar — o que ya visitaste y querés recordar.
            Seguí explorando para agregar más.
          </p>
        </div>
      </header>

      <div className="milista__grid fade-in">
        {saved.map(c => <CafeCard key={c.id} cafe={c} />)}
      </div>

      <div className="milista__share">
        <div className="milista__share-text-wrap">
          <p className="milista__share-text">Próximamente vas a poder compartir tu lista con amigos.</p>
          <div className="milista__share-sub">Compartí tu guía personal de cafeterías · habilita en V2</div>
        </div>
        <button className="milista__share-btn" disabled>
          <IconLock />
          Compartir mi lista
          <span className="milista__share-tag">Próximamente</span>
        </button>
      </div>

      <footer className="milista__footer">
        <span>Mi lista · {saved.length} {saved.length === 1 ? 'cafetería' : 'cafeterías'} guardadas</span>
        <span>Brew · V1</span>
      </footer>
    </div>
  )
}
