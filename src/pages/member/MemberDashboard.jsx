import { Link as RouterLink } from 'react-router-dom'
import { useTheme } from '@mui/material/styles'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import Chip from '@mui/material/Chip'
import Typography from '@mui/material/Typography'
import CampaignRounded from '@mui/icons-material/CampaignRounded'
import CalendarMonthOutlined from '@mui/icons-material/CalendarMonthOutlined'
import NotificationsRounded from '@mui/icons-material/NotificationsRounded'
import VolunteerActivismRounded from '@mui/icons-material/VolunteerActivismRounded'
import QrCode2Rounded from '@mui/icons-material/QrCode2Rounded'
import DashCard from '../../components/dashboard/DashCard'
import VerseCarousel from '../../components/VerseCarousel'
import Reveal from '../../components/anim/Reveal'
import CountUp from '../../components/anim/CountUp'
import { img } from '../../data/images'
import { programs, shortDate } from '../../data/catalog'
import { memberAnnouncements } from '../../data/member'
import { useMember } from '../../context/memberContext'

// Tableau de bord fidèle : même style que l'administration, sans chiffres financiers
// (cahier des charges V4.1, section 6).
export default function MemberDashboard() {
  const c = useTheme().carn
  const member = useMember()
  const pendingPrayers = member.prayers.filter((p) => p.status !== 'traitee').length

  const tiles = [
    { label: 'Notifications non lues', value: member.unread, icon: NotificationsRounded, to: '/espace-fidele/notifications' },
    { label: 'Demandes de prière suivies', value: pendingPrayers, icon: VolunteerActivismRounded, to: '/espace-fidele/prieres' },
    { label: 'Annonces récentes', value: memberAnnouncements.length, icon: CampaignRounded, to: '/espace-fidele/annonces' },
  ]

  return (
    <>
      <Typography variant="h4" component="h1">Bonjour, {member.profile.firstName} ! <span aria-hidden="true">👋</span></Typography>
      <Typography sx={{ color: 'text.secondary', mt: 0.5, mb: 2.25 }}>Que Dieu bénisse votre journée au CARN.</Typography>

      {/* Indicateurs */}
      <Box sx={{ display: 'grid', gap: 2, mb: 2, gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(4, 1fr)' } }}>
        {tiles.map((t, i) => (
          <Reveal key={t.label} delay={i * 90}>
            <Card component={RouterLink} to={t.to} sx={{ p: 2.25, display: 'flex', alignItems: 'center', gap: 1.75, height: '100%', textDecoration: 'none', color: 'inherit', transition: 'transform .25s, box-shadow .25s', '&:hover': { transform: 'translateY(-3px)', boxShadow: '0 10px 24px rgba(20,24,61,.10)' } }}>
              <Box sx={{ width: 52, height: 52, borderRadius: '50%', bgcolor: c.tint, color: c.primary2, display: 'grid', placeItems: 'center', flex: 'none' }}><t.icon /></Box>
              <Box>
                <Typography sx={{ fontSize: 22, fontWeight: 800 }}><CountUp value={t.value} /></Typography>
                <Typography sx={{ fontSize: 12, color: 'text.secondary' }}>{t.label}</Typography>
              </Box>
            </Card>
          </Reveal>
        ))}
        <Reveal delay={270}>
          <Card component={RouterLink} to="/espace-fidele/profil" sx={{ p: 2.25, display: 'flex', alignItems: 'center', gap: 1.75, height: '100%', textDecoration: 'none', color: '#fff', background: `linear-gradient(120deg, ${c.gradA}, ${c.gradB})`, transition: 'transform .25s', '&:hover': { transform: 'translateY(-3px)' } }}>
            <Box sx={{ width: 52, height: 52, borderRadius: '50%', bgcolor: 'rgba(255,255,255,.15)', display: 'grid', placeItems: 'center', flex: 'none' }}><QrCode2Rounded /></Box>
            <Box>
              <Typography sx={{ fontSize: 17, fontWeight: 800 }}>{member.profile.id}</Typography>
              <Typography sx={{ fontSize: 12 }}>Mon QR code membre</Typography>
            </Box>
          </Card>
        </Reveal>
      </Box>

      <Box sx={{ display: 'grid', gap: 2, mb: 2, gridTemplateColumns: { xs: '1fr', lg: '1.3fr 1fr' } }}>
        {/* Prochains programmes */}
        <Reveal>
          <DashCard icon={CalendarMonthOutlined} title="Prochains cultes et événements" right={<Button component={RouterLink} to="/programmes" size="small" sx={{ color: 'success.main' }}>Voir tout →</Button>}>
            <Box sx={{ display: 'grid', gap: 1.5 }}>
              {programs.slice(0, 4).map((p) => (
                <Box key={p.id} component={RouterLink} to={`/programmes?ev=${p.id}`} sx={{ display: 'flex', alignItems: 'center', gap: 1.5, p: 0.5, borderRadius: '10px', color: 'inherit', textDecoration: 'none', '&:hover': { bgcolor: c.bg } }}>
                  <Box sx={{ width: 48, height: 50, borderRadius: '10px', bgcolor: c.tint, color: c.primary, display: 'grid', alignContent: 'center', textAlign: 'center', flex: 'none' }}>
                    <Typography sx={{ fontSize: 18, fontWeight: 800, lineHeight: 1 }}>{p.day}</Typography>
                    <Typography sx={{ fontSize: 11 }}>{p.month}</Typography>
                  </Box>
                  <Box sx={{ flex: 1, minWidth: 0 }}>
                    <Typography sx={{ fontSize: 13.5, fontWeight: 700 }}>{p.title}</Typography>
                    <Typography sx={{ fontSize: 12, color: 'text.secondary' }}>{p.time} · {p.place}</Typography>
                  </Box>
                  <Box component="img" src={p.image} alt="" sx={{ width: 64, height: 48, borderRadius: '8px', objectFit: 'cover', flex: 'none' }} />
                </Box>
              ))}
            </Box>
          </DashCard>
        </Reveal>

        {/* Dernières annonces */}
        <Reveal delay={120}>
          <DashCard icon={CampaignRounded} title="Dernières annonces" right={<Button component={RouterLink} to="/espace-fidele/annonces" size="small" sx={{ color: 'success.main' }}>Voir tout →</Button>}>
            <Box sx={{ display: 'grid', gap: 1.5 }}>
              {memberAnnouncements.slice(0, 3).map((a) => (
                <Box key={a.id} sx={{ p: 1.5, borderRadius: '12px', bgcolor: c.bg, borderLeft: `3px solid ${c.primary}` }}>
                  <Box sx={{ display: 'flex', gap: 1, alignItems: 'center', mb: 0.25 }}>
                    <Chip label={a.category} size="small" sx={{ height: 20, fontSize: 11, bgcolor: c.tint, color: c.primary }} />
                    <Typography sx={{ fontSize: 11.5, color: 'text.secondary' }}>{shortDate(a.date)}</Typography>
                  </Box>
                  <Typography sx={{ fontSize: 13.5, fontWeight: 700 }}>{a.title}</Typography>
                </Box>
              ))}
            </Box>
          </DashCard>
        </Reveal>
      </Box>

      <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', md: '1fr 1.3fr' } }}>
        {/* Raccourci prière */}
        <Reveal>
          <Card sx={{ p: 3, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <VolunteerActivismRounded sx={{ fontSize: 40, color: c.accent, mb: 1 }} />
            <Typography sx={{ fontWeight: 800, fontSize: 18 }}>Besoin de prière ?</Typography>
            <Typography sx={{ color: 'text.secondary', fontSize: 14, mb: 2 }}>Confiez votre sujet à l’équipe pastorale, en toute confidentialité.</Typography>
            <Button component={RouterLink} to="/espace-fidele/prieres" variant="contained" sx={{ alignSelf: 'flex-start', boxShadow: 'none' }}>Nouvelle demande de prière</Button>
          </Card>
        </Reveal>
        <Reveal delay={120}><VerseCarousel compact image={img.leverSoleil} sx={{ height: '100%' }} /></Reveal>
      </Box>
    </>
  )
}
