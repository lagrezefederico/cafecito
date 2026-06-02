import { useNavigate } from 'react-router-dom'
import './CafeteriaCard.css'

export default function CafeteriaCard({ cafeteria }) {
  const navigate = useNavigate()

  return (
    <article className="card" onClick={() => navigate(`/cafeteria/${cafeteria.id}`)}>
      <div className="card__img-wrap">
        <img src={cafeteria.foto} alt={cafeteria.nombre} className="card__img" />
        <span className="card__score">{cafeteria.scoreGeneral.toFixed(1)}</span>
      </div>
      <div className="card__body">
        <p className="card__barrio">{cafeteria.barrio}</p>
        <h2 className="card__nombre">{cafeteria.nombre}</h2>
        <p className="card__desc">{cafeteria.descripcion}</p>
      </div>
    </article>
  )
}
