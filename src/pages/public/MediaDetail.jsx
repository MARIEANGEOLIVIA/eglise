import { Link as RouterLink, useOutletContext, useParams } from 'react-router-dom'
import { useTheme } from '@mui/material/styles'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Chip from '@mui/material/Chip'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import ArrowBackRounded from '@mui/icons-material/ArrowBackRounded'
import DownloadRounded from '@mui/icons-material/DownloadRounded'
import ShareRounded from '@mui/icons-material/ShareRounded'
import PageHero from '../../components/PageHero'
import DemoPlayer from '../../components/DemoPlayer'
import Reveal from '../../components/anim/Reveal'
import MediaCard from '../../components/MediaCard'
import PublicComingSoon from './PublicComingSoon'
import { longDate, media } from '../../data/catalog'

export default function MediaDetail() {
  const c = useTheme().carn
  const { id } = useParams()
  const { notify } = useOutletContext()
  const m = media.find((x) => x.id === id)
  if (!m) return <PublicComingSoon />

  const related = media.filter((x) => x.id !== m.id && (x.theme === m.theme || x.speaker === m.speaker)).slice(0, 3)

  return (
    <>
      <PageHero title={m.title} subtitle={`${m.speaker} · ${longDate(m.date)}`} image={m.image} crumbs={[{ label: 'Médiathèque', to: '/mediatheque' }, { label: m.title }]} />
      <Container maxWidth="lg" sx={{ py: { xs: 5, md: 6 } }}>
        <Box sx={{ display: 'grid', gap: 4, gridTemplateColumns: { xs: '1fr', md: '1.6fr 1fr' }, alignItems: 'start' }}>
          {/* key : remet le lecteur à zéro quand on change de contenu */}
          <Reveal><DemoPlayer key={m.id} item={m} /></Reveal>
          <Reveal direction="right" delay={120}>
            <Box sx={{ display: 'flex', gap: 1, mb: 1.5 }}>
              <Chip label={m.type} size="small" sx={{ bgcolor: c.primary, color: '#fff' }} />
              <Chip label={m.theme} size="small" sx={{ bgcolor: c.tint, color: c.primary, fontWeight: 600 }} />
              <Chip label={m.duration} size="small" variant="outlined" />
            </Box>
            <Typography sx={{ fontWeight: 800, fontSize: 22 }}>{m.title}</Typography>
            <Typography sx={{ color: 'text.secondary', mb: 2 }}>{m.speaker} · {longDate(m.date)}</Typography>
            <Typography sx={{ lineHeight: 1.7 }}>{m.text}</Typography>
            <Box sx={{ display: 'flex', gap: 1, mt: 3, flexWrap: 'wrap' }}>
              <Button variant="contained" startIcon={<DownloadRounded />} sx={{ boxShadow: 'none' }} onClick={() => notify('Téléchargement simulé (démonstration)')}>Télécharger</Button>
              <Button variant="outlined" startIcon={<ShareRounded />} onClick={() => notify('Lien copié (démonstration)')}>Partager</Button>
            </Box>
            <Button component={RouterLink} to="/mediatheque" startIcon={<ArrowBackRounded />} sx={{ mt: 2, color: 'success.main' }}>Retour à la médiathèque</Button>
          </Reveal>
        </Box>

        {related.length > 0 && (
          <Box sx={{ mt: 7 }}>
            <Typography component="h2" sx={{ fontWeight: 800, fontSize: 22, mb: 2 }}>À écouter aussi</Typography>
            <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: 'repeat(3, 1fr)' } }}>
              {related.map((r, i) => <Reveal key={r.id} delay={i * 120}><MediaCard m={r} /></Reveal>)}
            </Box>
          </Box>
        )}
      </Container>
    </>
  )
}
