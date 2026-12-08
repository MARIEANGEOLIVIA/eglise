import { useEffect, useState } from 'react'
import { useTheme } from '@mui/material/styles'
import Box from '@mui/material/Box'
import IconButton from '@mui/material/IconButton'
import Slider from '@mui/material/Slider'
import Typography from '@mui/material/Typography'
import Forward10Rounded from '@mui/icons-material/Forward10Rounded'
import HeadphonesRounded from '@mui/icons-material/HeadphonesRounded'
import PauseRounded from '@mui/icons-material/PauseRounded'
import PlayArrowRounded from '@mui/icons-material/PlayArrowRounded'
import Replay10Rounded from '@mui/icons-material/Replay10Rounded'
import VolumeUpRounded from '@mui/icons-material/VolumeUpRounded'

const fmt = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`

// Lecteur de démonstration : aucun fichier audio ou vidéo n'est lu.
// La progression est simulée (cahier des charges : « lecteur de démonstration »).
export default function DemoPlayer({ item }) {
  const c = useTheme().carn
  const total = parseInt(item.duration, 10) * 60
  const [time, setTime] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [volume, setVolume] = useState(80)

  useEffect(() => {
    if (!playing) return
    const t = setInterval(() => setTime((s) => {
      if (s + 1 >= total) { setPlaying(false); return total }
      return s + 1
    }), 1000)
    return () => clearInterval(t)
  }, [playing, total])

  const video = item.type === 'Vidéo'

  return (
    <Box sx={{ borderRadius: '20px', overflow: 'hidden', bgcolor: '#0B0F3A', color: '#fff' }}>
      {/* Écran */}
      <Box className="player-screen" sx={{ position: 'relative', aspectRatio: video ? '16 / 9' : '16 / 6', overflow: 'hidden' }}>
        <Box component="img" src={item.image} alt="" sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: playing ? 0.85 : 0.55, transition: 'opacity .5s', transform: playing ? 'scale(1.04)' : 'none', transitionProperty: 'opacity, transform', transitionDuration: '.5s, 8s' }} />
        <Box sx={{ position: 'absolute', inset: 0, background: `linear-gradient(180deg, transparent 40%, ${c.primary}E6)` }} />
        {!video && (
          // Égaliseur animé pour l'audio
          <Box sx={{ position: 'absolute', left: '50%', bottom: 24, transform: 'translateX(-50%)', display: 'flex', gap: 0.6, alignItems: 'flex-end', height: 40 }}>
            {Array.from({ length: 16 }).map((_, i) => (
              <Box key={i} sx={{ width: 5, borderRadius: 2, bgcolor: c.waveB, height: playing ? undefined : 6, animation: playing ? `carnEq .${6 + (i % 4)}s ease-in-out ${i * 0.05}s infinite alternate` : 'none', '@keyframes carnEq': { from: { height: 6 }, to: { height: 40 } } }} />
            ))}
          </Box>
        )}
        <IconButton
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? 'Pause' : 'Lecture'}
          sx={{
            position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -60%)', width: 72, height: 72,
            bgcolor: 'rgba(255,255,255,.92)', color: c.primary, '&:hover': { bgcolor: '#fff', transform: 'translate(-50%, -60%) scale(1.08)' }, transition: 'transform .2s',
            opacity: playing ? 0 : 1, '&:focus-visible': { opacity: 1 },
            '.player-screen:hover &': { opacity: 1 },
          }}
        >
          {video ? <PlayArrowRounded sx={{ fontSize: 40 }} /> : <HeadphonesRounded sx={{ fontSize: 32 }} />}
        </IconButton>
        <Typography sx={{ position: 'absolute', top: 14, left: 16, fontSize: 12, bgcolor: 'rgba(0,0,0,.45)', px: 1, py: 0.25, borderRadius: 1 }}>Lecteur de démonstration</Typography>
      </Box>

      {/* Commandes */}
      <Box sx={{ px: 2, py: 1.5 }}>
        <Slider size="small" value={time} max={total} onChange={(_, v) => setTime(v)} aria-label="Position" sx={{ color: c.waveB, py: 1 }} />
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
          <IconButton onClick={() => setTime((s) => Math.max(0, s - 10))} aria-label="Reculer de 10 secondes" sx={{ color: '#fff' }}><Replay10Rounded /></IconButton>
          <IconButton onClick={() => setPlaying((p) => !p)} aria-label={playing ? 'Pause' : 'Lecture'} sx={{ color: '#fff' }}>{playing ? <PauseRounded /> : <PlayArrowRounded />}</IconButton>
          <IconButton onClick={() => setTime((s) => Math.min(total, s + 10))} aria-label="Avancer de 10 secondes" sx={{ color: '#fff' }}><Forward10Rounded /></IconButton>
          <Typography sx={{ fontSize: 13, ml: 1, opacity: 0.85 }}>{fmt(time)} / {fmt(total)}</Typography>
          <Box sx={{ ml: 'auto', display: { xs: 'none', sm: 'flex' }, alignItems: 'center', gap: 1, width: 140 }}>
            <VolumeUpRounded fontSize="small" />
            <Slider size="small" value={volume} onChange={(_, v) => setVolume(v)} aria-label="Volume" sx={{ color: '#fff' }} />
          </Box>
        </Box>
      </Box>
    </Box>
  )
}
