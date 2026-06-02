import { useNavigate } from 'react-router-dom'
import { IconStar } from './Icons'
import { useFavoritos } from '../context/FavoritosContext'
import './CafeCard.css'

function HeartIcon({ filled }) {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'} stroke="currentColor"
      strokeWidth="1.8" strokeLinecap="round">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  )
}

export default function CafeCard({ cafe }) {
  const navigate = useNavigate()
  const { toggle, isFav } = useFavoritos()
  const saved = isFav(cafe.id)

  return (
    <article className="card">
      <div className="card__media" onClick={() => navigate(`/cafeteria/${cafe.id}`)}>
        <img src={cafe.photos[0]} alt="" loading="lazy" />
        <div className="card__score-pill">
          <IconStar />
          {cafe.overall.toFixed(1)}
        </div>
        <button
          className={`card__fav ${saved ? 'active' : ''}`}
          onClick={e => { e.stopPropagation(); toggle(cafe.id) }}
          aria-label={saved ? 'Quitar de mi lista' : 'Guardar en mi lista'}
        >
          <HeartIcon filled={saved} />
        </button>
        <div className="card__descriptor">{cafe.descriptor}</div>
      </div>
      <div className="card__meta" onClick={() => navigate(`/cafeteria/${cafe.id}`)}>
        <div className="card__info">
          <h3 className="card__name">{cafe.name}</h3>
          <div className="card__hood">{cafe.hood}</div>
        </div>
        <div className="card__numscore">{cafe.overall.toFixed(1)}</div>
      </div>
    </article>
  )
}
