import { Link as RouterLink } from 'react-router-dom'
import { useTheme } from '@mui/material/styles'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import Chip from '@mui/material/Chip'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import ArrowForwardRounded from '@mui/icons-material/ArrowForwardRounded'
import FlagRounded from '@mui/icons-material/FlagRounded'
import VisibilityRounded from '@mui/icons-material/VisibilityRounded'
import PageHero from '../../components/PageHero'
import Reveal from '../../components/anim/Reveal'
import CountUp from '../../components/anim/CountUp'
import { img } from '../../data/images'
import { church, figures, pastor, values } from '../../data/public'
import { departmentsInfo, history } from '../../data/catalog'

const lift = {
  transition: 'transform .3s ease, box-shadow .3s ease',
  '&:hover': { transform: 'translateY(-6px)', boxShadow: '0 16px 32px rgba(15,29,176,.14)' },
  '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
}

const zoomImg = {
  width: '100%', height: '100%', objectFit: 'cover', display: 'block', transition: 'transform .6s ease',
  '.MuiCard-root:hover &': { transform: 'scale(1.08)' },
}

function Title({ over, title }) {
  return (
    <Reveal sx={{ mb: 3 }}>
      <Typography sx={{ color: 'success.main', fontWeight: 700, fontSize: 13, textTransform: 'uppercase', letterSpacing: 1 }}>{over}</Typography>
      <Typography component="h2" sx={{ fontSize: { xs: 24, md: 30 }, fontWeight: 800 }}>{title}</Typography>
    </Reveal>
  )
}

const section = { py: { xs: 6, md: 8 } }

export default function About() {
  const c = useTheme().carn

  return (
    <>
      <PageHero title="À propos du CARN" subtitle={church.tagline} image={img.egliseInterieur} crumbs={[{ label: 'À propos' }]} />

      {/* Vision et mission */}
      <Container maxWidth="lg" sx={{ ...section, display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' } }}>
        {[
          [VisibilityRounded, 'Notre vision', church.vision],
          [FlagRounded, 'Notre mission', 'Former des disciples de Jésus-Christ, enracinés dans la Parole, unis dans la prière et engagés au service de leur ville et des nations.'],
        ].map(([Icon, t, text], i) => (
          <Reveal key={t} delay={i * 150} direction={i ? 'right' : 'left'}>
            <Card sx={{ p: { xs: 3, md: 4 }, height: '100%', ...lift }}>
              <Box sx={{ width: 52, height: 52, borderRadius: '14px', bgcolor: c.tint, color: c.primary, display: 'grid', placeItems: 'center', mb: 2 }}><Icon /></Box>
              <Typography sx={{ fontWeight: 800, fontSize: 20, mb: 1 }}>{t}</Typography>
              <Typography sx={{ color: 'text.secondary', lineHeight: 1.7 }}>{text}</Typography>
            </Card>
          </Reveal>
        ))}
      </Container>

      {/* Histoire : frise chronologique */}
      <Box sx={{ bgcolor: '#fff' }}>
        <Container maxWidth="md" sx={section}>
          <Title over="Notre histoire" title="De 12 personnes à une grande famille" />
          <Box sx={{ position: 'relative', pl: { xs: 4, md: 0 } }}>
            {/* Ligne verticale */}
            <Box sx={{ position: 'absolute', top: 8, bottom: 8, left: { xs: 11, md: '50%' }, width: 3, bgcolor: c.tint, borderRadius: 2 }} />
            {history.map((h, i) => {
              const right = i % 2 === 1
              return (
                <Reveal key={h.year} delay={i * 80} direction={right ? 'right' : 'left'} sx={{ position: 'relative', mb: 3, display: 'flex', justifyContent: { md: right ? 'flex-end' : 'flex-start' } }}>
                  <Box sx={{ position: 'absolute', left: { xs: -28, md: 'calc(50% - 8px)' }, top: 18, width: 19, height: 19, borderRadius: '50%', bgcolor: c.primary, border: `4px solid ${c.waveB}` }} />
                  <Card sx={{ p: 2.5, width: { xs: '100%', md: 'calc(50% - 36px)' }, bgcolor: c.bg, ...lift }}>
                    <Chip label={h.year} size="small" sx={{ bgcolor: c.primary, color: '#fff', fontWeight: 700, mb: 1 }} />
                    <Typography sx={{ fontWeight: 700 }}>{h.title}</Typography>
                    <Typography sx={{ fontSize: 14, color: 'text.secondary' }}>{h.text}</Typography>
                  </Card>
                </Reveal>
              )
            })}
          </Box>
        </Container>
      </Box>

      {/* Valeurs */}
      <Container maxWidth="lg" sx={section}>
        <Title over="Ce qui nous anime" title="Nos valeurs" />
        <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' } }}>
          {values.map((v, i) => (
            <Reveal key={v.id} delay={i * 150}>
              <Card sx={{ height: '100%', ...lift }}>
                <Box sx={{ height: 170, overflow: 'hidden' }}><Box component="img" src={v.image} alt="" loading="lazy" sx={zoomImg} /></Box>
                <Box sx={{ p: 3 }}>
                  <Typography sx={{ fontWeight: 800, fontSize: 17, mb: 0.75 }}>{v.title}</Typography>
                  <Typography sx={{ color: 'text.secondary', fontSize: 14 }}>{v.text}</Typography>
                </Box>
              </Card>
            </Reveal>
          ))}
        </Box>
      </Container>

      {/* Pasteur */}
      <Box sx={{ bgcolor: '#fff' }}>
        <Container maxWidth="lg" sx={{ ...section, display: 'grid', gap: { xs: 3, md: 6 }, alignItems: 'center', gridTemplateColumns: { xs: '1fr', md: '340px 1fr' } }}>
          <Reveal direction="left" sx={{ position: 'relative', maxWidth: 340, width: '100%', mx: { xs: 'auto', md: 0 } }}>
            <Box sx={{ position: 'absolute', inset: 0, transform: 'translate(14px, 14px)', borderRadius: '24px', bgcolor: c.tint }} />
            <Box component="img" src={img.bible} alt="Bible ouverte" loading="lazy" sx={{ position: 'relative', width: '100%', aspectRatio: '4 / 5', objectFit: 'cover', borderRadius: '24px', display: 'block' }} />
            <Chip label="Photo du pasteur à fournir" size="small" sx={{ position: 'absolute', left: 14, bottom: 14, bgcolor: 'rgba(15,29,176,.85)', color: '#fff' }} />
          </Reveal>
          <Reveal direction="right" delay={150}>
            <Typography sx={{ color: 'success.main', fontWeight: 700, fontSize: 13, textTransform: 'uppercase', letterSpacing: 1 }}>Notre pasteur</Typography>
            <Typography component="h2" sx={{ fontSize: { xs: 24, md: 30 }, fontWeight: 800, mb: 2 }}>{pastor.name}</Typography>
            <Typography sx={{ color: 'text.secondary', fontSize: 15.5, lineHeight: 1.7 }}>{pastor.bio}</Typography>
            <Typography sx={{ color: 'text.secondary', fontSize: 15.5, lineHeight: 1.7, mt: 1.5 }}>
              Marié et père de famille, il a à cœur la formation des responsables et l’accompagnement pastoral des familles.
            </Typography>
          </Reveal>
        </Container>
      </Box>

      {/* Départements */}
      <Container maxWidth="lg" sx={section}>
        <Title over="S’engager" title="Nos départements" />
        <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: 'repeat(4, 1fr)' } }}>
          {departmentsInfo.map((d, i) => (
            <Reveal key={d.id} delay={i * 100} direction="zoom">
              <Card sx={{ position: 'relative', height: 240, color: '#fff', ...lift }}>
                <Box component="img" src={d.image} alt="" loading="lazy" sx={{ ...zoomImg, position: 'absolute', inset: 0 }} />
                <Box sx={{ position: 'absolute', inset: 0, background: `linear-gradient(180deg, transparent 25%, ${c.primary}F0)` }} />
                <Box sx={{ position: 'absolute', left: 18, right: 18, bottom: 18 }}>
                  <Typography sx={{ fontWeight: 800, fontSize: 18 }}>{d.title}</Typography>
                  <Typography sx={{ fontSize: 13.5, opacity: 0.9 }}>{d.text}</Typography>
                </Box>
              </Card>
            </Reveal>
          ))}
        </Box>
      </Container>

      {/* Chiffres + appel à l'action */}
      <Box sx={{ position: 'relative', overflow: 'hidden', color: '#fff', bgcolor: c.primary, py: { xs: 6, md: 7 } }}>
        <Box sx={{ position: 'absolute', inset: 0, backgroundImage: `url(${img.assemblee})`, backgroundSize: 'cover', backgroundPosition: 'center', opacity: 0.18 }} />
        <Container maxWidth="lg" sx={{ position: 'relative', textAlign: 'center' }}>
          <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr 1fr', md: 'repeat(4, 1fr)' }, mb: 4 }}>
            {figures.map((f) => (
              <Box key={f.label}>
                <Typography sx={{ fontSize: { xs: 34, md: 44 }, fontWeight: 800, color: c.waveB, lineHeight: 1.1 }}><CountUp value={f.value} />{f.suffix}</Typography>
                <Typography sx={{ opacity: 0.85, fontSize: 14 }}>{f.label}</Typography>
              </Box>
            ))}
          </Box>
          <Typography sx={{ fontSize: { xs: 20, md: 24 }, fontWeight: 700, mb: 2 }}>Venez vivre un culte avec nous</Typography>
          <Box sx={{ display: 'flex', gap: 1.5, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Button component={RouterLink} to="/programmes" variant="contained" sx={{ bgcolor: c.waveB, color: c.primary, boxShadow: 'none', '&:hover': { bgcolor: '#fff' } }} endIcon={<ArrowForwardRounded />}>Nos programmes</Button>
            <Button component={RouterLink} to="/contact" variant="outlined" sx={{ color: '#fff', borderColor: 'rgba(255,255,255,.6)', '&:hover': { borderColor: '#fff', bgcolor: 'rgba(255,255,255,.1)' } }}>Nous rendre visite</Button>
          </Box>
        </Container>
      </Box>
    </>
  )
}
