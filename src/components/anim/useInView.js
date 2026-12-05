import { useEffect, useRef, useState } from 'react'

// Renvoie true dès que l'élément entre dans l'écran (une seule fois).
export default function useInView(options = { threshold: 0.15 }) {
  const ref = useRef(null)
  // Navigateur sans IntersectionObserver : tout est visible tout de suite.
  const [inView, setInView] = useState(() => !('IntersectionObserver' in window))

  useEffect(() => {
    const el = ref.current
    if (!el || inView) return
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setInView(true)
        io.disconnect()
      }
    }, options)
    io.observe(el)
    return () => io.disconnect()
  }, [inView, options])

  return [ref, inView]
}
