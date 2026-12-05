import { useEffect, useMemo, useState } from 'react'
import { CartContext } from './cartContext'
import { bookCatalog } from '../data/catalog'

const KEY = 'carn-panier'

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY))
    return Array.isArray(saved) ? saved.filter((l) => bookCatalog.some((b) => b.id === l.id)) : []
  } catch {
    return []
  }
}

// Panier de démonstration, gardé dans le navigateur (localStorage).
export default function CartProvider({ children }) {
  const [lines, setLines] = useState(load)

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(lines))
    } catch {
      // Stockage indisponible (navigation privée) : le panier reste en mémoire.
    }
  }, [lines])

  const value = useMemo(() => {
    const items = lines.map((l) => ({ ...bookCatalog.find((b) => b.id === l.id), qty: l.qty }))
    return {
      items,
      count: items.reduce((s, i) => s + i.qty, 0),
      total: items.reduce((s, i) => s + i.qty * i.price, 0),
      add: (id, qty = 1) =>
        setLines((ls) => (ls.some((l) => l.id === id) ? ls.map((l) => (l.id === id ? { ...l, qty: l.qty + qty } : l)) : [...ls, { id, qty }])),
      setQty: (id, qty) => setLines((ls) => (qty <= 0 ? ls.filter((l) => l.id !== id) : ls.map((l) => (l.id === id ? { ...l, qty } : l)))),
      remove: (id) => setLines((ls) => ls.filter((l) => l.id !== id)),
      clear: () => setLines([]),
    }
  }, [lines])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
