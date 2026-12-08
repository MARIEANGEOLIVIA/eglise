import { Link as RouterLink } from 'react-router-dom'
import { useTheme } from '@mui/material/styles'
import Box from '@mui/material/Box'
import Card from '@mui/material/Card'
import CardActionArea from '@mui/material/CardActionArea'
import Chip from '@mui/material/Chip'
import Typography from '@mui/material/Typography'
import HeadphonesRounded from '@mui/icons-material/HeadphonesRounded'
import PlayArrowRounded from '@mui/icons-material/PlayArrowRounded'
import { shortDate } from '../data/catalog'

// Carte d'un enseignement (médiathèque, fiche, accueil).
export default function MediaCard({ m }) {
  const c = useTheme().carn
  return (
    <Card sx={{ height: '100%', transition: 'transform .3s, box-shadow .3s', '&:hover': { transform: 'translateY(-6px)', boxShadow: '0 16px 32px rgba(15,29,176,.14)' } }}>
      <CardActionArea component={RouterLink} to={`/mediatheque/${m.id}`} sx={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'stretch', justifyContent: 'flex-start' }}>
        <Box sx={{ height: 180, position: 'relative', overflow: 'hidden' }}>
          <Box component="img" src={m.image} alt="" loading="lazy" sx={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', transition: 'transform .6s', '.MuiCard-root:hover &': { transform: 'scale(1.08)' } }} />
          <Box sx={{ position: 'absolute', inset: 0, background: `linear-gradient(180deg, transparent 30%, ${c.primary}CC)` }} />
          <Box sx={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: 56, height: 56, borderRadius: '50%', bgcolor: 'rgba(255,255,255,.92)', color: c.primary, display: 'grid', placeItems: 'center', transition: 'transform .3s', '.MuiCard-root:hover &': { transform: 'translate(-50%, -50%) scale(1.12)' } }}>
            {m.type === 'Audio' ? <HeadphonesRounded /> : <PlayArrowRounded sx={{ fontSize: 32 }} />}
          </Box>
          <Chip label={m.type} size="small" sx={{ position: 'absolute', top: 12, left: 12, bgcolor: 'rgba(15,29,176,.8)', color: '#fff' }} />
          <Chip label={m.duration} size="small" sx={{ position: 'absolute', bottom: 12, right: 12, bgcolor: 'rgba(0,0,0,.45)', color: '#fff' }} />
        </Box>
        <Box sx={{ p: 2.25 }}>
          <Chip label={m.theme} size="small" sx={{ bgcolor: c.tint, color: c.primary, fontWeight: 600, mb: 1 }} />
          <Typography sx={{ fontWeight: 700 }}>{m.title}</Typography>
          <Typography sx={{ fontSize: 13, color: 'text.secondary' }}>{m.speaker} · {shortDate(m.date)}</Typography>
        </Box>
      </CardActionArea>
    </Card>
  )
}
