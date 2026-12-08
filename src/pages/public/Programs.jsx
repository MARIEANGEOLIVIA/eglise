import { useMemo, useState } from 'react'
import { useOutletContext, useSearchParams } from 'react-router-dom'
import { useTheme } from '@mui/material/styles'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import CardActionArea from '@mui/material/CardActionArea'
import Chip from '@mui/material/Chip'
import Container from '@mui/material/Container'
import Dialog from '@mui/material/Dialog'
import IconButton from '@mui/material/IconButton'
import InputAdornment from '@mui/material/InputAdornment'
import TextField from '@mui/material/TextField'
import ToggleButton from '@mui/material/ToggleButton'
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup'
import Typography from '@mui/material/Typography'
import AccessTimeRounded from '@mui/icons-material/AccessTimeRounded'
import CalendarMonthRounded from '@mui/icons-material/CalendarMonthRounded'
import ChevronLeftRounded from '@mui/icons-material/ChevronLeftRounded'
import ChevronRightRounded from '@mui/icons-material/ChevronRightRounded'
import CloseRounded from '@mui/icons-material/CloseRounded'
import EventAvailableRounded from '@mui/icons-material/EventAvailableRounded'
import LocationOnRounded from '@mui/icons-material/LocationOnRounded'
import SearchRounded from '@mui/icons-material/SearchRounded'
import ViewListRounded from '@mui/icons-material/ViewListRounded'
import PageHero from '../../components/PageHero'
import Reveal from '../../components/anim/Reveal'
import { img } from '../../data/images'
import { longDate, monthLabel, parseDate, programTypes, programs } from '../../data/catalog'

const WEEK = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim']

const normalize = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()

function TypeChip({ type, sx }) {
  const c = useTheme().carn
  return <Chip label={programTypes[type]} size="small" sx={{ fontWeight: 600, bgcolor: type === 'culte' ? c.tint : c.primary, color: type === 'culte' ? c.primary : '#fff', ...sx }} />
}

function ListView({ items, onOpen }) {
  const c = useTheme().carn
  // Regroupe par mois
  const groups = items.reduce((acc, p) => {
    const d = parseDate(p.date)
    const key = monthLabel(d.getFullYear(), d.getMonth())
    ;(acc[key] ||= []).push(p)
    return acc
  }, {})

  return Object.entries(groups).map(([month, list]) => (
    <Box key={month} sx={{ mb: 4 }}>
      <Typography sx={{ fontWeight: 800, fontSize: 18, textTransform: 'capitalize', mb: 1.5, color: c.primary }}>{month}</Typography>
      <Box sx={{ display: 'grid', gap: 1.5 }}>
        {list.map((p, i) => (
          <Reveal key={p.id} delay={i * 60}>
            <Card sx={{ transition: 'transform .25s, box-shadow .25s', '&:hover': { transform: 'translateX(4px)', boxShadow: '0 10px 24px rgba(15,29,176,.12)' } }}>
              <CardActionArea onClick={() => onOpen(p)} sx={{ display: 'flex', alignItems: 'stretch', justifyContent: 'flex-start' }}>
                <Box sx={{ width: { xs: 90, sm: 150 }, flex: 'none', position: 'relative', overflow: 'hidden' }}>
                  <Box component="img" src={p.image} alt="" loading="lazy" sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, p: 2, flex: 1, minWidth: 0 }}>
                  <Box sx={{ width: 54, height: 58, borderRadius: '12px', bgcolor: c.tint, color: c.primary, display: { xs: 'none', sm: 'grid' }, alignContent: 'center', textAlign: 'center', flex: 'none' }}>
                    <Typography sx={{ fontSize: 21, fontWeight: 800, lineHeight: 1 }}>{p.day}</Typography>
                    <Typography sx={{ fontSize: 12 }}>{p.month}</Typography>
                  </Box>
                  <Box sx={{ minWidth: 0 }}>
                    <Box sx={{ display: 'flex', gap: 1, alignItems: 'center', flexWrap: 'wrap', mb: 0.5 }}>
                      <Typography sx={{ fontWeight: 700, fontSize: 16 }}>{p.title}</Typography>
                      <TypeChip type={p.type} />
                    </Box>
                    <Typography sx={{ fontSize: 13, color: 'text.secondary', '&::first-letter': { textTransform: 'uppercase' } }}>{longDate(p.date)}</Typography>
                    <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', fontSize: 13, color: 'text.secondary', mt: 0.25 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}><AccessTimeRounded sx={{ fontSize: 15 }} /> {p.time}</Box>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}><LocationOnRounded sx={{ fontSize: 15 }} /> {p.place}</Box>
                    </Box>
                  </Box>
                </Box>
              </CardActionArea>
            </Card>
          </Reveal>
        ))}
      </Box>
    </Box>
  ))
}

function CalendarView({ items, onOpen }) {
  const c = useTheme().carn
  const first = parseDate(programs[0].date)
  const [cursor, setCursor] = useState({ y: first.getFullYear(), m: first.getMonth() })

  const start = new Date(cursor.y, cursor.m, 1)
  const offset = (start.getDay() + 6) % 7 // lundi = 0
  const days = new Date(cursor.y, cursor.m + 1, 0).getDate()
  const cells = [...Array(offset).fill(null), ...Array.from({ length: days }, (_, i) => i + 1)]
  const byDay = (d) => items.filter((p) => { const x = parseDate(p.date); return x.getFullYear() === cursor.y && x.getMonth() === cursor.m && x.getDate() === d })
  const move = (step) => setCursor(({ y, m }) => { const n = new Date(y, m + step, 1); return { y: n.getFullYear(), m: n.getMonth() } })

  return (
    <Card sx={{ p: { xs: 1.5, md: 2.5 } }}>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
        <IconButton onClick={() => move(-1)} aria-label="Mois précédent"><ChevronLeftRounded /></IconButton>
        <Typography sx={{ flex: 1, textAlign: 'center', fontWeight: 800, fontSize: 18, textTransform: 'capitalize' }}>{monthLabel(cursor.y, cursor.m)}</Typography>
        <IconButton onClick={() => move(1)} aria-label="Mois suivant"><ChevronRightRounded /></IconButton>
      </Box>
      <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: { xs: 0.5, md: 1 } }}>
        {WEEK.map((w) => <Typography key={w} sx={{ textAlign: 'center', fontSize: 12, fontWeight: 700, color: 'text.secondary', pb: 0.5 }}>{w}</Typography>)}
        {cells.map((d, i) => {
          const evs = d ? byDay(d) : []
          return (
            <Box key={i} sx={{ minHeight: { xs: 56, md: 96 }, borderRadius: '10px', p: 0.75, bgcolor: d ? (evs.length ? c.tint : c.bg) : 'transparent', border: evs.length ? `1px solid ${c.soft}` : '1px solid transparent' }}>
              {d && <Typography sx={{ fontSize: 12.5, fontWeight: 700, color: evs.length ? c.primary : 'text.secondary' }}>{d}</Typography>}
              {evs.map((p) => (
                <Box
                  key={p.id}
                  component="button"
                  onClick={() => onOpen(p)}
                  title={p.title}
                  sx={{
                    display: 'block', width: '100%', mt: 0.5, border: 0, cursor: 'pointer', textAlign: 'left', borderRadius: '6px', px: 0.75, py: 0.25,
                    fontSize: { xs: 0, md: 11.5 }, height: { xs: 8, md: 'auto' }, fontWeight: 600, fontFamily: 'inherit',
                    bgcolor: p.type === 'culte' ? c.primary2 : c.accent, color: '#fff', overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis',
                    transition: 'transform .2s', '&:hover': { transform: 'scale(1.04)' },
                  }}
                >
                  {p.start} {p.title}
                </Box>
              ))}
            </Box>
          )
        })}
      </Box>
      <Box sx={{ display: 'flex', gap: 2, mt: 2, fontSize: 12.5, color: 'text.secondary' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}><Box sx={{ width: 10, height: 10, borderRadius: '3px', bgcolor: c.primary2 }} /> Culte</Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}><Box sx={{ width: 10, height: 10, borderRadius: '3px', bgcolor: c.accent }} /> Événement</Box>
      </Box>
    </Card>
  )
}

export default function Programs() {
  const c = useTheme().carn
  const { notify } = useOutletContext()
  const [params, setParams] = useSearchParams()
  const [view, setView] = useState('liste')
  const [type, setType] = useState('tous')
  const [q, setQ] = useState('')

  const items = useMemo(
    () => programs.filter((p) => (type === 'tous' || p.type === type) && (!q || normalize(`${p.title} ${p.place} ${p.text}`).includes(normalize(q)))),
    [type, q],
  )
  const open = programs.find((p) => p.id === params.get('ev'))
  const setOpen = (p) => setParams(p ? { ev: p.id } : {}, { replace: true })

  return (
    <>
      <PageHero title="Programmes" subtitle="Cultes, réunions de prière, conférences et événements : retrouvez toutes nos rencontres." image={img.louange} crumbs={[{ label: 'Programmes' }]} />

      <Container maxWidth="lg" sx={{ py: { xs: 5, md: 6 } }}>
        {/* Barre de filtres */}
        <Reveal sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap', alignItems: 'center', mb: 3 }}>
          <TextField
            size="small"
            placeholder="Rechercher un programme…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            sx={{ flex: { xs: '1 1 100%', md: '0 1 320px' }, bgcolor: '#fff', borderRadius: 1 }}
            slotProps={{ input: { startAdornment: <InputAdornment position="start"><SearchRounded fontSize="small" /></InputAdornment> } }}
          />
          <Box sx={{ display: 'flex', gap: 1 }}>
            {[['tous', 'Tous'], ['culte', 'Cultes'], ['evenement', 'Événements']].map(([k, l]) => (
              <Chip key={k} label={l} onClick={() => setType(k)} sx={{ fontWeight: 600, bgcolor: type === k ? c.primary : '#fff', color: type === k ? '#fff' : 'text.primary', '&:hover': { bgcolor: type === k ? c.primary2 : c.tint } }} />
            ))}
          </Box>
          <ToggleButtonGroup exclusive size="small" value={view} onChange={(_, v) => v && setView(v)} sx={{ ml: { md: 'auto' }, bgcolor: '#fff' }}>
            <ToggleButton value="liste" sx={{ gap: 0.75, px: 1.5 }}><ViewListRounded fontSize="small" /> Liste</ToggleButton>
            <ToggleButton value="calendrier" sx={{ gap: 0.75, px: 1.5 }}><CalendarMonthRounded fontSize="small" /> Calendrier</ToggleButton>
          </ToggleButtonGroup>
        </Reveal>

        {items.length === 0 ? (
          <Card sx={{ p: 5, textAlign: 'center', color: 'text.secondary' }}>Aucun programme ne correspond à votre recherche.</Card>
        ) : view === 'liste' ? (
          <ListView items={items} onOpen={setOpen} />
        ) : (
          <CalendarView items={items} onOpen={setOpen} />
        )}
      </Container>

      {/* Détail d'un programme */}
      <Dialog open={Boolean(open)} onClose={() => setOpen(null)} maxWidth="sm" fullWidth slotProps={{ paper: { sx: { borderRadius: '20px', overflow: 'hidden' } } }}>
        {open && (
          <>
            <Box sx={{ position: 'relative', height: 220 }}>
              <Box component="img" src={open.image} alt="" sx={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
              <IconButton onClick={() => setOpen(null)} aria-label="Fermer" sx={{ position: 'absolute', top: 10, right: 10, bgcolor: 'rgba(255,255,255,.9)', '&:hover': { bgcolor: '#fff' } }}><CloseRounded /></IconButton>
              <TypeChip type={open.type} sx={{ position: 'absolute', left: 16, bottom: 16 }} />
            </Box>
            <Box sx={{ p: 3 }}>
              <Typography sx={{ fontWeight: 800, fontSize: 22 }}>{open.title}</Typography>
              <Typography sx={{ color: 'text.secondary', '&::first-letter': { textTransform: 'uppercase' }, mt: 0.5 }}>{longDate(open.date)}</Typography>
              <Box sx={{ display: 'flex', gap: 2.5, flexWrap: 'wrap', mt: 1.5, fontSize: 14 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}><AccessTimeRounded sx={{ fontSize: 18, color: c.primary }} /> {open.time}</Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}><LocationOnRounded sx={{ fontSize: 18, color: c.primary }} /> {open.place}</Box>
              </Box>
              <Typography sx={{ mt: 2, lineHeight: 1.7 }}>{open.text}</Typography>
              <Button variant="contained" startIcon={<EventAvailableRounded />} sx={{ mt: 3, boxShadow: 'none' }} onClick={() => notify(`« ${open.title} » ajouté à votre agenda (démonstration)`)}>
                Ajouter à mon agenda
              </Button>
            </Box>
          </>
        )}
      </Dialog>
    </>
  )
}
