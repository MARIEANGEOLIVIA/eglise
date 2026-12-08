import { useEffect, useState } from 'react'
import { useTheme } from '@mui/material/styles'
import Box from '@mui/material/Box'
import IconButton from '@mui/material/IconButton'
import Typography from '@mui/material/Typography'
import ChevronLeftRounded from '@mui/icons-material/ChevronLeftRounded'
import ChevronRightRounded from '@mui/icons-material/ChevronRightRounded'
import { Dove } from './Illustrations'
import { verses } from '../data/verses'

const DELAY = 6500

// Versets bibliques qui défilent automatiquement.
// compact : version du tableau de bord ; sinon grande bande de la page d'accueil.
// size="small" : bande réduite de la page d'accueil.
export default function VerseCarousel({ image, compact = false, size, sx }) {
  const c = useTheme().carn
  const small = size === 'small'
  const pad = compact ? 2.5 : small ? { xs: 3, md: 4 } : { xs: 3.5, md: 6 }
  const minHeight = compact ? 190 : small ? { xs: 230, md: 210 } : { xs: 300, md: 320 }
  const fontSize = compact ? 14 : small ? { xs: 16.5, md: 19 } : { xs: 19, md: 26 }
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const count = verses.length

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setTimeout(() => setIndex((i) => (i + 1) % count), DELAY)
    return () => clearTimeout(t)
  }, [index, paused, count])

  const go = (step) => setIndex((i) => (i + step + count) % count)

  return (
    <Box
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      role="region"
      aria-roledescription="carrousel"
      aria-label="Versets bibliques"
      sx={{
        position: 'relative',
        overflow: 'hidden',
        color: '#fff',
        borderRadius: compact ? '16px' : '24px',
        p: pad,
        minHeight,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        bgcolor: c.primary,
        ...sx,
      }}
    >
      {/* Photo de fond avec voile bleu pour garder le contraste */}
      {image && (
        <Box
          sx={{
            position: 'absolute', inset: 0,
            backgroundImage: `url(${image})`, backgroundSize: 'cover', backgroundPosition: 'center',
            animation: 'carnZoom 24s ease-in-out infinite alternate',
            '@keyframes carnZoom': { from: { transform: 'scale(1)' }, to: { transform: 'scale(1.12)' } },
            '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
          }}
        />
      )}
      <Box
        sx={{
          position: 'absolute', inset: 0,
          // Bande réduite : voile plus léger à droite pour laisser voir la photo.
          background: small
            ? `linear-gradient(100deg, ${c.primary}F0 0%, ${c.primary}C7 45%, ${c.primary}40 100%)`
            : `linear-gradient(110deg, ${c.primary}F2 0%, ${c.primary}D9 50%, ${c.gradB}99 100%)`,
        }}
      />

      <Dove
        sx={{
          position: 'absolute', right: compact ? 16 : 32, top: compact ? 12 : 24, width: compact ? 32 : 48, zIndex: 1,
          animation: 'carnFloat 4s ease-in-out infinite',
          '@keyframes carnFloat': { '0%,100%': { transform: 'translateY(0) rotate(0)' }, '50%': { transform: 'translateY(-8px) rotate(-4deg)' } },
          '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
        }}
      />

      {/* Tous les versets sont empilés : la hauteur ne saute pas d'un verset à l'autre */}
      <Box sx={{ display: 'grid', position: 'relative', zIndex: 1 }} aria-live={paused ? 'polite' : 'off'}>
        {verses.map((v, i) => {
          const active = i === index
          return (
            <Box
              key={v.ref}
              aria-hidden={!active}
              sx={{
                gridArea: '1 / 1',
                opacity: active ? 1 : 0,
                transform: active ? 'none' : 'translateY(14px)',
                // L'ancien verset s'efface vite, le nouveau apparaît ensuite : pas de textes superposés.
                transition: active ? 'opacity .7s ease .35s, transform .7s ease .35s' : 'opacity .3s ease, transform .3s ease',
                pointerEvents: active ? 'auto' : 'none',
                pr: compact ? 5 : { xs: 0, md: 8 },
              }}
            >
              <Typography sx={{ fontSize, fontWeight: compact ? 600 : 700, lineHeight: 1.45, maxWidth: compact ? '100%' : 820 }}>
                « {v.text} »
              </Typography>
              <Box component="span" sx={{ display: 'inline-block', mt: compact ? 1.25 : 2, bgcolor: c.waveB, color: c.primary, fontSize: compact ? 11.5 : 13, fontWeight: 700, px: 1.5, py: 0.5, borderRadius: '12px' }}>
                {v.ref}
              </Box>
            </Box>
          )
        })}
      </Box>

      {/* Commandes : précédent, points, suivant, barre de progression */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: compact || small ? 2 : 3.5, position: 'relative', zIndex: 1 }}>
        <IconButton size="small" onClick={() => go(-1)} aria-label="Verset précédent" sx={{ color: '#fff', bgcolor: 'rgba(255,255,255,.12)', '&:hover': { bgcolor: 'rgba(255,255,255,.25)' } }}>
          <ChevronLeftRounded fontSize="small" />
        </IconButton>
        <Box sx={{ display: 'flex', gap: 0.75, alignItems: 'center' }}>
          {verses.map((v, i) => (
            <Box
              key={v.ref}
              component="button"
              onClick={() => setIndex(i)}
              aria-label={`Verset ${i + 1} : ${v.ref}`}
              aria-current={i === index}
              sx={{ border: 0, p: 0, cursor: 'pointer', height: 7, borderRadius: 4, width: i === index ? 22 : 7, bgcolor: i === index ? c.waveB : 'rgba(255,255,255,.4)', transition: 'width .4s ease, background-color .4s' }}
            />
          ))}
        </Box>
        <IconButton size="small" onClick={() => go(1)} aria-label="Verset suivant" sx={{ color: '#fff', bgcolor: 'rgba(255,255,255,.12)', '&:hover': { bgcolor: 'rgba(255,255,255,.25)' } }}>
          <ChevronRightRounded fontSize="small" />
        </IconButton>
      </Box>
      <Box sx={{ position: 'absolute', left: 0, bottom: 0, height: 3, width: '100%', zIndex: 1, bgcolor: 'rgba(255,255,255,.12)' }}>
        <Box
          key={`${index}-${paused}`}
          sx={{
            height: '100%', bgcolor: c.waveB, width: paused ? 0 : '100%',
            animation: paused ? 'none' : `carnProgress ${DELAY}ms linear`,
            '@keyframes carnProgress': { from: { width: 0 }, to: { width: '100%' } },
            '@media (prefers-reduced-motion: reduce)': { display: 'none' },
          }}
        />
      </Box>
    </Box>
  )
}
