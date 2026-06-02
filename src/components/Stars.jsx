export default function Stars({ value = 0, max = 5, size = 'md' }) {
  const stars = Array.from({ length: max }, (_, i) => {
    if (i < Math.floor(value)) return 'on'
    if (i === Math.floor(value) && value % 1 >= 0.5) return 'half'
    return 'off'
  })

  return (
    <span className={`stars ${size}`} aria-label={`${value} de ${max} estrellas`}>
      {stars.map((s, i) => (
        <svg key={i} viewBox="0 0 24 24" aria-hidden="true">
          {s === 'half' ? (
            <>
              <defs>
                <linearGradient id={`h${i}`}>
                  <stop offset="50%" stopColor="currentColor" />
                  <stop offset="50%" stopColor="transparent" />
                </linearGradient>
              </defs>
              <path d="M12 2l2.95 6.97L22 9.97l-5.5 4.78L18.09 22 12 18.27 5.91 22l1.59-7.25L2 9.97l7.05-1L12 2z"
                fill={`url(#h${i})`} stroke="currentColor" strokeWidth="1.2" />
            </>
          ) : (
            <path d="M12 2l2.95 6.97L22 9.97l-5.5 4.78L18.09 22 12 18.27 5.91 22l1.59-7.25L2 9.97l7.05-1L12 2z"
              fill={s === 'on' ? 'currentColor' : 'transparent'} stroke="currentColor" strokeWidth="1.2" />
          )}
        </svg>
      ))}
    </span>
  )
}
