import { useState, useEffect } from 'react'
import './ScoreBar.css'

const LABELS = { coffee: 'Café', ambient: 'Ambiente', price: 'Precio', wifi: 'Wifi' }

export default function ScoreBar({ label, value, kind = 'coffee', max = 10 }) {
  const [width, setWidth] = useState(0)

  useEffect(() => {
    const t = setTimeout(() => setWidth((value / max) * 100), 80)
    return () => clearTimeout(t)
  }, [value, max])

  return (
    <div className="score-row">
      <div className="score-row__label">
        {label ?? LABELS[kind] ?? kind}
        {kind === 'wifi' && <span className="score-row__badge">Contexto</span>}
      </div>
      <div className="score-row__num">
        {value.toFixed(1)}<span className="score-row__max"> / {max}</span>
      </div>
      <div className="score-row__track">
        <div className={`score-row__fill ${kind}`} style={{ width: `${width}%` }} />
      </div>
    </div>
  )
}
