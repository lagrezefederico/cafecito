import { createContext, useContext, useState } from 'react'

const Ctx = createContext(null)

export function FavoritosProvider({ children }) {
  const [favs, setFavs] = useState(() => {
    try { return JSON.parse(localStorage.getItem('brew-favs') || '[]') }
    catch { return [] }
  })

  const toggle = (id) => {
    const next = favs.includes(id) ? favs.filter(f => f !== id) : [...favs, id]
    setFavs(next)
    localStorage.setItem('brew-favs', JSON.stringify(next))
  }

  return (
    <Ctx.Provider value={{ favs, toggle, isFav: (id) => favs.includes(id) }}>
      {children}
    </Ctx.Provider>
  )
}

export const useFavoritos = () => useContext(Ctx)
