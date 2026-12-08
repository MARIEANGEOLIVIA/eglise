import { useState } from 'react'
import { useTheme } from '@mui/material/styles'
import Box from '@mui/material/Box'
import Card from '@mui/material/Card'
import Chip from '@mui/material/Chip'
import Typography from '@mui/material/Typography'
import CampaignRounded from '@mui/icons-material/CampaignRounded'
import Reveal from '../../components/anim/Reveal'
import { longDate } from '../../data/catalog'
import { memberAnnouncements } from '../../data/member'

const categories = ['Toutes', ...new Set(memberAnnouncements.map((a) => a.category))]

export default function Announcements() {
  const c = useTheme().carn
  const [cat, setCat] = useState('Toutes')
  const items = memberAnnouncements.filter((a) => cat === 'Toutes' || a.category === cat)

  return (
    <>
      <Typography variant="h4" component="h1">Annonces</Typography>
      <Typography sx={{ color: 'text.secondary', mt: 0.5, mb: 2 }}>Les informations de l’église et de vos départements.</Typography>
      <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 2.5 }}>
        {categories.map((k) => (
          <Chip key={k} label={k} onClick={() => setCat(k)} sx={{ fontWeight: 600, bgcolor: cat === k ? c.primary : '#fff', color: cat === k ? '#fff' : 'text.primary', '&:hover': { bgcolor: cat === k ? c.primary2 : c.tint } }} />
        ))}
      </Box>
      <Box sx={{ display: 'grid', gap: 1.5 }}>
        {items.map((a, i) => (
          <Reveal key={a.id} delay={i * 70}>
            <Card sx={{ p: 2.5, display: 'flex', gap: 2, alignItems: 'flex-start', borderLeft: `4px solid ${c.primary}`, transition: 'transform .25s, box-shadow .25s', '&:hover': { transform: 'translateX(4px)', boxShadow: '0 10px 24px rgba(15,29,176,.10)' } }}>
              <Box sx={{ width: 44, height: 44, borderRadius: '12px', bgcolor: c.tint, color: c.primary, display: 'grid', placeItems: 'center', flex: 'none' }}><CampaignRounded /></Box>
              <Box>
                <Box sx={{ display: 'flex', gap: 1, alignItems: 'center', flexWrap: 'wrap', mb: 0.5 }}>
                  <Typography sx={{ fontWeight: 700 }}>{a.title}</Typography>
                  <Chip label={a.category} size="small" sx={{ height: 22, bgcolor: c.tint, color: c.primary, fontWeight: 600 }} />
                </Box>
                <Typography sx={{ fontSize: 12.5, color: 'text.secondary', '&::first-letter': { textTransform: 'uppercase' }, mb: 0.75 }}>{longDate(a.date)}</Typography>
                <Typography sx={{ fontSize: 14 }}>{a.text}</Typography>
              </Box>
            </Card>
          </Reveal>
        ))}
      </Box>
    </>
  )
}
