import { Link as RouterLink } from 'react-router-dom'
import { useTheme } from '@mui/material/styles'
import Box from '@mui/material/Box'
import Breadcrumbs from '@mui/material/Breadcrumbs'
import Container from '@mui/material/Container'
import Link from '@mui/material/Link'
import Typography from '@mui/material/Typography'
import { Wave } from './Illustrations'

const enter = (delay) => ({
  animation: `carnEnter .8s cubic-bezier(.2,.7,.2,1) ${delay}ms both`,
  '@keyframes carnEnter': { from: { opacity: 0, transform: 'translateY(18px)' }, to: { opacity: 1, transform: 'none' } },
  '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
})

// Bannière des pages intérieures de l'espace public : photo + voile vert + fil d'Ariane.
export default function PageHero({ title, subtitle, image, crumbs = [], position = 'center' }) {
  const c = useTheme().carn

  return (
    <Box sx={{ position: 'relative', overflow: 'hidden', color: '#fff', bgcolor: c.primary }}>
      <Box
        sx={{
          position: 'absolute', inset: 0, backgroundImage: `url(${image})`, backgroundSize: 'cover', backgroundPosition: position,
          animation: 'carnHeroZoom 18s ease-out both',
          '@keyframes carnHeroZoom': { from: { transform: 'scale(1.15)' }, to: { transform: 'scale(1)' } },
          '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
        }}
      />
      <Box sx={{ position: 'absolute', inset: 0, background: `linear-gradient(100deg, ${c.primary}F2 0%, ${c.primary}CC 50%, ${c.gradA}80 100%)` }} />
      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1, pt: { xs: 'calc(72px + 40px)', md: 'calc(72px + 56px)' }, pb: { xs: 9, md: 11 } }}>
        <Breadcrumbs sx={{ color: 'rgba(255,255,255,.75)', fontSize: 13, mb: 1.5, ...enter(0) }}>
          <Link component={RouterLink} to="/" underline="hover" color="inherit">Accueil</Link>
          {crumbs.map((cr) =>
            cr.to ? (
              <Link key={cr.label} component={RouterLink} to={cr.to} underline="hover" color="inherit">{cr.label}</Link>
            ) : (
              <Typography key={cr.label} sx={{ fontSize: 13, color: '#fff' }}>{cr.label}</Typography>
            ),
          )}
        </Breadcrumbs>
        <Typography component="h1" sx={{ fontSize: { xs: 30, md: 42 }, fontWeight: 800, lineHeight: 1.15, ...enter(120) }}>{title}</Typography>
        {subtitle && <Typography sx={{ mt: 1.5, maxWidth: 620, opacity: 0.9, fontSize: { xs: 15, md: 16.5 }, ...enter(240) }}>{subtitle}</Typography>}
      </Container>
      <Wave a={c.waveA} b={c.bg} sx={{ position: 'absolute', bottom: -1, left: 0, height: { xs: 40, md: 70 }, zIndex: 1 }} />
    </Box>
  )
}
