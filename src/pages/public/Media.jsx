import { useMemo, useState } from 'react'
import { useTheme } from '@mui/material/styles'
import Box from '@mui/material/Box'
import Card from '@mui/material/Card'
import Container from '@mui/material/Container'
import InputAdornment from '@mui/material/InputAdornment'
import MenuItem from '@mui/material/MenuItem'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import SearchRounded from '@mui/icons-material/SearchRounded'
import PageHero from '../../components/PageHero'
import Reveal from '../../components/anim/Reveal'
import { img } from '../../data/images'
import MediaCard from '../../components/MediaCard'
import { media, mediaSpeakers, mediaThemes } from '../../data/catalog'

const normalize = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()

export default function Media() {
  const c = useTheme().carn
  const [q, setQ] = useState('')
  const [theme, setTheme] = useState('')
  const [speaker, setSpeaker] = useState('')
  const [type, setType] = useState('')
  const [sort, setSort] = useState('recent')

  const items = useMemo(() => {
    const list = media.filter((m) =>
      (!theme || m.theme === theme) && (!speaker || m.speaker === speaker) && (!type || m.type === type) &&
      (!q || normalize(`${m.title} ${m.text} ${m.speaker}`).includes(normalize(q))))
    return [...list].sort((a, b) => (sort === 'recent' ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date)))
  }, [q, theme, speaker, type, sort])

  const select = (label, value, set, options) => (
    <TextField select size="small" label={label} value={value} onChange={(e) => set(e.target.value)} sx={{ minWidth: 160, bgcolor: '#fff', borderRadius: 1 }}>
      <MenuItem value="">Tous</MenuItem>
      {options.map((o) => <MenuItem key={o} value={o}>{o}</MenuItem>)}
    </TextField>
  )

  return (
    <>
      <PageHero title="Médiathèque" subtitle="Prédications et enseignements en audio et en vidéo, pour nourrir votre foi chaque jour." image={img.scene} crumbs={[{ label: 'Médiathèque' }]} />

      <Container maxWidth="lg" sx={{ py: { xs: 5, md: 6 } }}>
        <Reveal sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap', alignItems: 'center', mb: 1.5 }}>
          <TextField
            size="small"
            placeholder="Rechercher un enseignement…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            sx={{ flex: { xs: '1 1 100%', md: '1 1 260px' }, bgcolor: '#fff', borderRadius: 1 }}
            slotProps={{ input: { startAdornment: <InputAdornment position="start"><SearchRounded fontSize="small" /></InputAdornment> } }}
          />
          {select('Thème', theme, setTheme, mediaThemes)}
          {select('Intervenant', speaker, setSpeaker, mediaSpeakers)}
          {select('Format', type, setType, ['Vidéo', 'Audio'])}
          <TextField select size="small" label="Date" value={sort} onChange={(e) => setSort(e.target.value)} sx={{ minWidth: 150, bgcolor: '#fff', borderRadius: 1 }}>
            <MenuItem value="recent">Plus récents</MenuItem>
            <MenuItem value="ancien">Plus anciens</MenuItem>
          </TextField>
        </Reveal>
        <Typography sx={{ fontSize: 13, color: 'text.secondary', mb: 2.5 }}>
          {items.length} enseignement{items.length > 1 ? 's' : ''}
          {(theme || speaker || type || q) && (
            <Box component="button" onClick={() => { setQ(''); setTheme(''); setSpeaker(''); setType('') }} sx={{ ml: 1.5, border: 0, bgcolor: 'transparent', color: c.accent, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit' }}>
              Effacer les filtres
            </Box>
          )}
        </Typography>

        {items.length === 0 ? (
          <Card sx={{ p: 5, textAlign: 'center', color: 'text.secondary' }}>Aucun enseignement ne correspond à vos filtres.</Card>
        ) : (
          <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: 'repeat(3, 1fr)' } }}>
            {items.map((m, i) => (
              <Reveal key={m.id} delay={(i % 3) * 120}><MediaCard m={m} /></Reveal>
            ))}
          </Box>
        )}
      </Container>
    </>
  )
}
