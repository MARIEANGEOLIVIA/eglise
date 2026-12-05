import { useEffect, useState } from 'react'
import useInView from './useInView'

const OPTIONS = { threshold: 0.3 }
const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Compte de 0 jusqu'à la valeur quand le nombre arrive à l'écran.
// Si les animations sont réduites, la valeur finale s'affiche directement.
export default function CountUp({ value, duration = 1400, format = (n) => n }) {
  const [ref, inView] = useInView(OPTIONS)
  const [n, setN] = useState(0)
  const [still] = useState(reducedMotion)

  useEffect(() => {
    if (!inView || still) return
    let raf
    const start = performance.now()
    const tick = (t) => {
      const p = Math.min((t - start) / duration, 1)
      const eased = 1 - Math.pow(1 - p, 3)
      setN(Math.round(value * eased))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, still, value, duration])

  return <span ref={ref}>{format(still ? value : n)}</span>
}
