import { useEffect, useState } from 'react'
import { Link as RouterLink, useOutletContext } from 'react-router-dom'
import { useTheme } from '@mui/material/styles'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import CardActionArea from '@mui/material/CardActionArea'
import Chip from '@mui/material/Chip'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import AccessTimeRounded from '@mui/icons-material/AccessTimeRounded'
import ArrowForwardRounded from '@mui/icons-material/ArrowForwardRounded'
import CampaignRounded from '@mui/icons-material/CampaignRounded'
import HeadphonesRounded from '@mui/icons-material/HeadphonesRounded'
import KeyboardArrowDownRounded from '@mui/icons-material/KeyboardArrowDownRounded'
import LocationOnRounded from '@mui/icons-material/LocationOnRounded'
import PlayArrowRounded from '@mui/icons-material/PlayArrowRounded'
import ShoppingCartRounded from '@mui/icons-material/ShoppingCartRounded'
import { Wave } from '../../components/Illustrations'
import VerseCarousel from '../../components/VerseCarousel'
import Reveal from '../../components/anim/Reveal'
import CountUp from '../../components/anim/CountUp'
import { formatFcfa } from '../../data/dashboard'
import { img } from '../../data/images'
import { announcements, books, church, figures, heroSlides, pastor, publicEvents, sermons, serviceTimes, values } from '../../data/public'

const SLIDE_DELAY = 6000
const noMotion = { '@media (prefers-reduced-motion: reduce)': { animation: 'none', transition: 'none' } }

// Carte qui se soulève au survol
const lift = {
  transition: 'transform .3s ease, box-shadow .3s ease',
  '&:hover': { transform: 'translateY(-6px)', boxShadow: '0 16px 32px rgba(4,72,62,.14)' },
  ...noMotion,
}

// Image qui zoome quand on survole la carte
const zoomImg = {
  width: '100%', height: '100%', objectFit: 'cover', display: 'block',
  transition: 'transform .6s ease',
  '.MuiCard-root:hover &': { transform: 'scale(1.08)' },
  ...noMotion,
}

// Entrée de la bannière, élément par élément
const enter = (delay) => ({
  animation: `carnEnter .9s cubic-bezier(.2,.7,.2,1) ${delay}ms both`,
  '@keyframes carnEnter': { from: { opacity: 0, transform: 'translateY(24px)' }, to: { opacity: 1, transform: 'none' } },
  ...noMotion,
})

function SectionTitle({ over, title, link, to }) {
  return (
    <Reveal sx={{ display: 'flex', alignItems: 'flex-end', gap: 2, mb: 3, flexWrap: 'wrap' }}>
      <Box>
        <Typography sx={{ color: 'success.main', fontWeight: 700, fontSize: 13, textTransform: 'uppercase', letterSpacing: 1 }}>{over}</Typography>
        <Typography component="h2" sx={{ fontSize: { xs: 24, md: 30 }, fontWeight: 800 }}>{title}</Typography>
      </Box>
      {link && (
        <Button component={RouterLink} to={to} endIcon={<ArrowForwardRounded />} sx={{ ml: 'auto', color: 'success.main', '& .MuiButton-endIcon': { transition: 'transform .25s' }, '&:hover .MuiButton-endIcon': { transform: 'translateX(4px)' } }}>
          {link}
        </Button>
      )}
    </Reveal>
  )
}

const section = { py: { xs: 6, md: 8 } }

function Hero() {
  const c = useTheme().carn
  const [slide, setSlide] = useState(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setInterval(() => setSlide((s) => (s + 1) % heroSlides.length), SLIDE_DELAY)
    return () => clearInterval(t)
  }, [])

  return (
    <Box sx={{ position: 'relative', overflow: 'hidden', color: '#fff', bgcolor: c.primary, minHeight: { xs: 560, md: 640 }, display: 'flex', alignItems: 'center' }}>
      {/* Diaporama de photos : fondu enchaîné et léger zoom */}
      {heroSlides.map((src, i) => (
        <Box
          key={src}
          sx={{
            position: 'absolute', inset: 0,
            backgroundImage: `url(${src})`, backgroundSize: 'cover', backgroundPosition: 'center',
            opacity: i === slide ? 1 : 0,
            transform: i === slide ? 'scale(1.1)' : 'scale(1)',
            transition: `opacity 1.4s ease, transform ${SLIDE_DELAY + 1400}ms linear`,
            ...noMotion,
          }}
        />
      ))}
      {/* Voile vert : garde la palette du cahier des charges et la lisibilité */}
      <Box sx={{ position: 'absolute', inset: 0, background: `linear-gradient(100deg, ${c.primary}F5 0%, ${c.primary}D0 45%, ${c.gradA}80 100%)` }} />

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1, pt: { xs: 7, md: 8 }, pb: { xs: 14, md: 16 } }}>
        <Box sx={{ maxWidth: 640 }}>
          <Chip label="Bienvenue au CARN" sx={{ bgcolor: 'rgba(255,255,255,.15)', color: '#fff', fontWeight: 600, mb: 2, backdropFilter: 'blur(4px)', ...enter(100) }} />
          <Typography component="h1" sx={{ fontSize: { xs: 34, md: 52 }, fontWeight: 800, lineHeight: 1.1, ...enter(250) }}>
            {church.name}
          </Typography>
          <Typography sx={{ mt: 2, fontSize: { xs: 15.5, md: 18 }, opacity: 0.9, ...enter(450) }}>
            {church.tagline} {church.vision}
          </Typography>
          <Box sx={{ display: 'flex', gap: 1.5, mt: 3.5, flexWrap: 'wrap', ...enter(650) }}>
            <Button component={RouterLink} to="/programmes" variant="contained" size="large" sx={{ bgcolor: c.waveB, color: c.primary, boxShadow: 'none', transition: 'transform .25s, background-color .25s', '&:hover': { bgcolor: '#fff', boxShadow: 'none', transform: 'translateY(-2px)' } }}>
              Voir nos programmes
            </Button>
            <Button component={RouterLink} to="/contact" variant="outlined" size="large" sx={{ color: '#fff', borderColor: 'rgba(255,255,255,.6)', backdropFilter: 'blur(4px)', '&:hover': { borderColor: '#fff', bgcolor: 'rgba(255,255,255,.1)' } }}>
              Nous rendre visite
            </Button>
          </Box>
          {/* Points du diaporama */}
          <Box sx={{ display: 'flex', gap: 0.75, mt: 4, ...enter(850) }}>
            {heroSlides.map((src, i) => (
              <Box key={src} component="button" onClick={() => setSlide(i)} aria-label={`Photo ${i + 1}`} sx={{ border: 0, p: 0, cursor: 'pointer', height: 6, borderRadius: 3, width: i === slide ? 28 : 10, bgcolor: i === slide ? c.waveB : 'rgba(255,255,255,.45)', transition: 'width .4s, background-color .4s' }} />
            ))}
          </Box>
        </Box>
      </Container>

      {/* Flèche qui invite à défiler */}
      <Box sx={{ position: 'absolute', bottom: { xs: 70, md: 96 }, left: '50%', zIndex: 1, transform: 'translateX(-50%)', display: { xs: 'none', md: 'block' }, animation: 'carnBounce 2s ease-in-out infinite', '@keyframes carnBounce': { '0%,100%': { transform: 'translate(-50%, 0)' }, '50%': { transform: 'translate(-50%, 8px)' } }, ...noMotion }}>
        <KeyboardArrowDownRounded sx={{ fontSize: 34, opacity: 0.8 }} />
      </Box>
      <Wave a={c.waveA} b={c.bg} sx={{ position: 'absolute', bottom: -1, left: 0, height: { xs: 60, md: 100 }, zIndex: 1 }} />
    </Box>
  )
}

export default function Home() {
  const c = useTheme().carn
  const { notify } = useOutletContext()

  return (
    <>
      {/* 1. Bannière avec diaporama */}
      <Hero />

      {/* 2. Horaires des cultes */}
      <Container maxWidth="lg" sx={{ mt: { xs: -6, md: -8 }, position: 'relative', zIndex: 2 }}>
        <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' } }}>
          {serviceTimes.map((s, i) => (
            <Reveal key={s.id} delay={i * 120}>
              <Card sx={{ p: 2.5, display: 'flex', alignItems: 'center', gap: 2, ...lift }}>
                <Box sx={{ width: 52, height: 52, borderRadius: '50%', bgcolor: c.tint, color: c.primary2, display: 'grid', placeItems: 'center', flex: 'none' }}>
                  <AccessTimeRounded />
                </Box>
                <Box>
                  <Typography sx={{ fontSize: 12, fontWeight: 700, color: 'success.main', textTransform: 'uppercase' }}>{s.day}</Typography>
                  <Typography sx={{ fontWeight: 700 }}>{s.title}</Typography>
                  <Typography sx={{ fontSize: 13, color: 'text.secondary' }}>{s.time}</Typography>
                </Box>
              </Card>
            </Reveal>
          ))}
        </Box>
      </Container>

      {/* 3. Vision et valeurs */}
      <Container maxWidth="lg" sx={section}>
        <SectionTitle over="Qui sommes-nous" title="Notre vision" link="En savoir plus" to="/a-propos" />
        <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' } }}>
          {values.map((v, i) => (
            <Reveal key={v.id} delay={i * 150}>
              <Card sx={{ height: '100%', ...lift }}>
                <Box sx={{ height: 180, overflow: 'hidden' }}>
                  <Box component="img" src={v.image} alt="" loading="lazy" sx={zoomImg} />
                </Box>
                <Box sx={{ p: 3 }}>
                  <Typography sx={{ fontWeight: 800, fontSize: 17, mb: 0.75 }}>{v.title}</Typography>
                  <Typography sx={{ color: 'text.secondary', fontSize: 14 }}>{v.text}</Typography>
                </Box>
              </Card>
            </Reveal>
          ))}
        </Box>
      </Container>

      {/* 4. Chiffres animés */}
      <Box sx={{ position: 'relative', overflow: 'hidden', color: '#fff', py: { xs: 5, md: 6 }, bgcolor: c.primary }}>
        <Box sx={{ position: 'absolute', inset: 0, backgroundImage: `url(${img.assemblee})`, backgroundSize: 'cover', backgroundPosition: 'center', backgroundAttachment: { md: 'fixed' }, opacity: 0.18 }} />
        <Container maxWidth="lg" sx={{ position: 'relative', display: 'grid', gap: 3, textAlign: 'center', gridTemplateColumns: { xs: '1fr 1fr', md: 'repeat(4, 1fr)' } }}>
          {figures.map((f, i) => (
            <Reveal key={f.label} delay={i * 120} direction="zoom">
              <Typography sx={{ fontSize: { xs: 36, md: 46 }, fontWeight: 800, color: c.waveB, lineHeight: 1.1 }}>
                <CountUp value={f.value} />{f.suffix}
              </Typography>
              <Typography sx={{ opacity: 0.85, fontSize: 14 }}>{f.label}</Typography>
            </Reveal>
          ))}
        </Container>
      </Box>

      {/* 5. Le pasteur */}
      <Box sx={{ bgcolor: '#fff' }}>
        <Container maxWidth="lg" sx={{ ...section, display: 'grid', gap: { xs: 3, md: 6 }, alignItems: 'center', gridTemplateColumns: { xs: '1fr', md: '380px 1fr' } }}>
          <Reveal direction="left" sx={{ position: 'relative', maxWidth: 380, width: '100%', mx: { xs: 'auto', md: 0 } }}>
            <Box sx={{ position: 'absolute', inset: 0, transform: 'translate(14px, 14px)', borderRadius: '24px', bgcolor: c.tint }} />
            <Box component="img" src={img.bible} alt="Bible ouverte" loading="lazy" sx={{ position: 'relative', width: '100%', aspectRatio: '4 / 5', objectFit: 'cover', borderRadius: '24px', display: 'block' }} />
            <Chip label="Photo du pasteur à fournir" size="small" sx={{ position: 'absolute', left: 14, bottom: 14, bgcolor: 'rgba(4,72,62,.85)', color: '#fff' }} />
          </Reveal>
          <Reveal direction="right" delay={150}>
            <Typography sx={{ color: 'success.main', fontWeight: 700, fontSize: 13, textTransform: 'uppercase', letterSpacing: 1 }}>Notre pasteur</Typography>
            <Typography component="h2" sx={{ fontSize: { xs: 24, md: 30 }, fontWeight: 800, mb: 2 }}>{pastor.name}</Typography>
            <Typography sx={{ color: 'text.secondary', fontSize: 15.5, lineHeight: 1.7 }}>{pastor.bio}</Typography>
            <Button component={RouterLink} to="/a-propos" variant="contained" sx={{ mt: 3, boxShadow: 'none' }} endIcon={<ArrowForwardRounded />}>
              Découvrir son parcours
            </Button>
          </Reveal>
        </Container>
      </Box>

      {/* 6. Prochains programmes */}
      <Container maxWidth="lg" sx={section}>
        <SectionTitle over="Agenda" title="Prochains programmes" link="Tous les programmes" to="/programmes" />
        <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' } }}>
          {publicEvents.map((e, i) => (
            <Reveal key={e.id} delay={i * 150}>
              <Card sx={{ height: '100%', ...lift }}>
                <CardActionArea onClick={() => notify(`Détail : ${e.title} (démonstration)`)} sx={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'stretch', justifyContent: 'flex-start' }}>
                  <Box sx={{ position: 'relative', height: 190, overflow: 'hidden' }}>
                    <Box component="img" src={e.image} alt="" loading="lazy" sx={zoomImg} />
                    <Box sx={{ position: 'absolute', left: 14, top: 14, width: 56, height: 60, borderRadius: '12px', bgcolor: '#fff', color: c.primary, display: 'grid', alignContent: 'center', textAlign: 'center', boxShadow: '0 4px 12px rgba(0,0,0,.15)' }}>
                      <Typography sx={{ fontSize: 22, fontWeight: 800, lineHeight: 1 }}>{e.day}</Typography>
                      <Typography sx={{ fontSize: 12 }}>{e.month}</Typography>
                    </Box>
                  </Box>
                  <Box sx={{ p: 2.5 }}>
                    <Typography sx={{ fontWeight: 700, fontSize: 16.5 }}>{e.title}</Typography>
                    <Typography sx={{ fontSize: 13, color: 'text.secondary', display: 'flex', alignItems: 'center', gap: 0.5, mt: 0.5 }}>
                      <AccessTimeRounded sx={{ fontSize: 15 }} /> {e.time}
                    </Typography>
                    <Typography sx={{ fontSize: 13, color: 'text.secondary', display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      <LocationOnRounded sx={{ fontSize: 15 }} /> {e.place}
                    </Typography>
                    <Typography sx={{ fontSize: 13.5, mt: 1 }}>{e.text}</Typography>
                  </Box>
                </CardActionArea>
              </Card>
            </Reveal>
          ))}
        </Box>
      </Container>

      {/* 7. Annonces */}
      <Box sx={{ bgcolor: '#fff' }}>
        <Container maxWidth="lg" sx={section}>
          <SectionTitle over="Actualités" title="Annonces" />
          <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' } }}>
            {announcements.map((a, i) => (
              <Reveal key={a.id} delay={i * 120} direction="up">
                <Box sx={{ p: 2.5, height: '100%', borderRadius: '16px', bgcolor: c.bg, borderLeft: `4px solid ${c.primary}`, transition: 'border-color .3s, background-color .3s, transform .3s', '&:hover': { bgcolor: c.tint, borderColor: c.accent, transform: 'translateX(4px)' }, ...noMotion }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1, color: 'success.main' }}>
                    <CampaignRounded fontSize="small" />
                    <Typography sx={{ fontSize: 12.5, fontWeight: 700 }}>{a.date}</Typography>
                  </Box>
                  <Typography sx={{ fontWeight: 700, mb: 0.5 }}>{a.title}</Typography>
                  <Typography sx={{ fontSize: 13.5, color: 'text.secondary' }}>{a.text}</Typography>
                </Box>
              </Reveal>
            ))}
          </Box>
        </Container>
      </Box>

      {/* 8. Médiathèque */}
      <Container maxWidth="lg" sx={section}>
        <SectionTitle over="Enseignements" title="Dernières prédications" link="Toute la médiathèque" to="/mediatheque" />
        <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: 'repeat(3, 1fr)' } }}>
          {sermons.map((s, i) => (
            <Reveal key={s.id} delay={i * 150}>
              <Card sx={{ height: '100%', ...lift }}>
                <CardActionArea onClick={() => notify(`Lecture de « ${s.title} » (lecteur de démonstration)`)}>
                  <Box sx={{ height: 180, position: 'relative', overflow: 'hidden' }}>
                    <Box component="img" src={s.image} alt="" loading="lazy" sx={zoomImg} />
                    <Box sx={{ position: 'absolute', inset: 0, background: `linear-gradient(180deg, transparent 30%, ${c.primary}CC)` }} />
                    <Box
                      sx={{
                        position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
                        width: 58, height: 58, borderRadius: '50%', bgcolor: 'rgba(255,255,255,.92)', color: c.primary, display: 'grid', placeItems: 'center',
                        animation: 'carnPulse 2.4s ease-out infinite',
                        '@keyframes carnPulse': { '0%': { boxShadow: '0 0 0 0 rgba(255,255,255,.6)' }, '70%': { boxShadow: '0 0 0 16px rgba(255,255,255,0)' }, '100%': { boxShadow: '0 0 0 0 rgba(255,255,255,0)' } },
                        ...noMotion,
                      }}
                    >
                      {s.type === 'Audio' ? <HeadphonesRounded /> : <PlayArrowRounded sx={{ fontSize: 32 }} />}
                    </Box>
                    <Chip label={s.type} size="small" sx={{ position: 'absolute', top: 12, left: 12, bgcolor: 'rgba(4,72,62,.8)', color: '#fff' }} />
                    <Chip label={s.duration} size="small" sx={{ position: 'absolute', bottom: 12, right: 12, bgcolor: 'rgba(0,0,0,.45)', color: '#fff' }} />
                  </Box>
                  <Box sx={{ p: 2.25 }}>
                    <Chip label={s.theme} size="small" sx={{ bgcolor: c.tint, color: c.primary, fontWeight: 600, mb: 1 }} />
                    <Typography sx={{ fontWeight: 700 }}>{s.title}</Typography>
                    <Typography sx={{ fontSize: 13, color: 'text.secondary' }}>{s.speaker} · {s.date}</Typography>
                  </Box>
                </CardActionArea>
              </Card>
            </Reveal>
          ))}
        </Box>
      </Container>

      {/* 9. Librairie */}
      <Box sx={{ bgcolor: '#fff' }}>
        <Container maxWidth="lg" sx={section}>
          <SectionTitle over="Librairie" title="Ouvrages disponibles" link="Voir la librairie" to="/librairie" />
          <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr 1fr', md: 'repeat(4, 1fr)' } }}>
            {books.map((b, i) => (
              <Reveal key={b.id} delay={i * 100} direction="zoom">
                <Card sx={{ bgcolor: c.bg, display: 'flex', flexDirection: 'column', height: '100%', ...lift }}>
                  <Box sx={{ m: 2, mb: 0, perspective: '800px' }}>
                    <Box sx={{ aspectRatio: '3 / 4', maxHeight: 260, mx: 'auto', borderRadius: '6px 12px 12px 6px', background: `linear-gradient(150deg, ${b.cover[0]}, ${b.cover[1]})`, color: '#fff', p: 2, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', boxShadow: 'inset 6px 0 0 rgba(0,0,0,.18), 4px 6px 14px rgba(0,0,0,.15)', transition: 'transform .5s ease', '.MuiCard-root:hover &': { transform: 'rotateY(-14deg)' }, ...noMotion }}>
                      <Typography sx={{ fontSize: 10, letterSpacing: 2, opacity: 0.8 }}>CARN</Typography>
                      <Typography sx={{ fontWeight: 800, fontSize: { xs: 15, md: 18 }, lineHeight: 1.2 }}>{b.title}</Typography>
                    </Box>
                  </Box>
                  <Box sx={{ p: 2, flex: 1, display: 'flex', flexDirection: 'column' }}>
                    <Typography sx={{ fontWeight: 700, fontSize: 14 }}>{b.title}</Typography>
                    <Typography sx={{ fontSize: 12.5, color: 'text.secondary', flex: 1 }}>{b.author}</Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', mt: 1.25, gap: 1 }}>
                      <Typography sx={{ fontWeight: 800, color: c.primary }}>{formatFcfa(b.price)}CFA</Typography>
                      <Button size="small" variant="contained" aria-label={`Ajouter ${b.title} au panier`} onClick={() => notify(`« ${b.title} » ajouté au panier (démonstration)`)} sx={{ ml: 'auto', minWidth: 0, px: 1.25, boxShadow: 'none', transition: 'transform .2s', '&:active': { transform: 'scale(.9)' } }}>
                        <ShoppingCartRounded fontSize="small" />
                      </Button>
                    </Box>
                  </Box>
                </Card>
              </Reveal>
            ))}
          </Box>
        </Container>
      </Box>

      {/* 10. Versets qui défilent */}
      <Container maxWidth="lg" sx={section}>
        <Reveal direction="zoom">
          <VerseCarousel image={img.cathedrale} />
        </Reveal>
      </Container>
    </>
  )
}
