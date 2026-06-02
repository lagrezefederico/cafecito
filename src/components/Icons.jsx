const base = { fill: 'none', stroke: 'currentColor', strokeLinecap: 'round', strokeLinejoin: 'round' }

export const IconSearch = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" {...base} strokeWidth="2">
    <circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" />
  </svg>
)

export const IconClose = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" {...base} strokeWidth="2.2">
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
)

export const IconArrowLeft = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" {...base} strokeWidth="2">
    <path d="M19 12H5" /><path d="m12 19-7-7 7-7" />
  </svg>
)

export const IconLock = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" {...base} strokeWidth="2">
    <rect x="4" y="11" width="16" height="10" rx="2" />
    <path d="M8 11V7a4 4 0 0 1 8 0v4" />
  </svg>
)

export const IconStar = () => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2l2.95 6.97L22 9.97l-5.5 4.78L18.09 22 12 18.27 5.91 22l1.59-7.25L2 9.97l7.05-1L12 2z" />
  </svg>
)
