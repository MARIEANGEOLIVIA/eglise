import Box from '@mui/material/Box'
import useInView from './useInView'

const OPTIONS = { threshold: 0.12 }

const from = {
  up: 'translateY(28px)',
  left: 'translateX(-32px)',
  right: 'translateX(32px)',
  zoom: 'scale(.94)',
}

// Fait apparaître son contenu en douceur quand il arrive à l'écran.
// Désactivé si l'utilisateur a demandé de réduire les animations.
export default function Reveal({ children, delay = 0, direction = 'up', sx, ...rest }) {
  const [ref, inView] = useInView(OPTIONS)

  return (
    <Box
      ref={ref}
      sx={{
        opacity: inView ? 1 : 0,
        transform: inView ? 'none' : from[direction],
        transition: `opacity .7s ease ${delay}ms, transform .7s cubic-bezier(.2,.7,.2,1) ${delay}ms`,
        '@media (prefers-reduced-motion: reduce)': { opacity: 1, transform: 'none', transition: 'none' },
        ...sx,
      }}
      {...rest}
    >
      {children}
    </Box>
  )
}
