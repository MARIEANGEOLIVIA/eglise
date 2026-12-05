import { useState } from 'react'
import { Link as RouterLink, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useTheme } from '@mui/material/styles'
import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import Divider from '@mui/material/Divider'
import IconButton from '@mui/material/IconButton'
import InputAdornment from '@mui/material/InputAdornment'
import Link from '@mui/material/Link'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import ArrowBackRounded from '@mui/icons-material/ArrowBackRounded'
import VisibilityOffRounded from '@mui/icons-material/VisibilityOffRounded'
import VisibilityRounded from '@mui/icons-material/VisibilityRounded'
import CarnLogo from '../../components/CarnLogo'
import VerseCarousel from '../../components/VerseCarousel'
import { img } from '../../data/images'
import { demoAccount } from '../../data/member'
import { useMember } from '../../context/memberContext'

const enter = (delay) => ({
  animation: `carnEnter .7s cubic-bezier(.2,.7,.2,1) ${delay}ms both`,
  '@keyframes carnEnter': { from: { opacity: 0, transform: 'translateY(18px)' }, to: { opacity: 1, transform: 'none' } },
  '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
})

export default function Login() {
  const c = useTheme().carn
  const member = useMember()
  const navigate = useNavigate()
  const location = useLocation()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [show, setShow] = useState(false)
  const [error, setError] = useState('')

  const target = location.state?.from || '/espace-fidele'
  if (member.loggedIn) return <Navigate to={target} replace />

  const submit = (e) => {
    e.preventDefault()
    if (!member.login(email, password)) setError('Adresse e-mail ou mot de passe incorrect.')
    else navigate(target, { replace: true })
  }

  const fillDemo = () => {
    setEmail(demoAccount.email)
    setPassword(demoAccount.password)
    setError('')
  }

  return (
    <Box sx={{ minHeight: '100vh', display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, bgcolor: 'background.default' }}>
      {/* Visuel */}
      <Box sx={{ position: 'relative', display: { xs: 'none', md: 'flex' }, flexDirection: 'column', justifyContent: 'space-between', p: 5, color: '#fff', overflow: 'hidden', bgcolor: c.primary }}>
        <Box sx={{ position: 'absolute', inset: 0, backgroundImage: `url(${img.egliseInterieur})`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
        <Box sx={{ position: 'absolute', inset: 0, background: `linear-gradient(160deg, ${c.primary}F0, ${c.primary}B3)` }} />
        <Box component={RouterLink} to="/" sx={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 1.25, color: '#fff', textDecoration: 'none' }}>
          <CarnLogo size={44} />
          <Box>
            <Typography sx={{ fontWeight: 800, fontSize: 22, letterSpacing: 1, lineHeight: 1 }}>CARN</Typography>
            <Typography sx={{ fontSize: 11, opacity: 0.8 }}>Centre d’Alliance de Réveil des Nations</Typography>
          </Box>
        </Box>
        <Box sx={{ position: 'relative' }}>
          <Typography sx={{ fontSize: 34, fontWeight: 800, lineHeight: 1.15, mb: 1.5, ...enter(100) }}>Bienvenue dans votre espace fidèle</Typography>
          <Typography sx={{ opacity: 0.9, mb: 4, maxWidth: 440, ...enter(250) }}>Annonces, notifications, demandes de prière et profil : tout ce qui vous concerne au CARN, au même endroit.</Typography>
          <VerseCarousel compact sx={{ bgcolor: 'rgba(255,255,255,.08)', backdropFilter: 'blur(6px)', ...enter(400) }} />
        </Box>
      </Box>

      {/* Formulaire */}
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', p: { xs: 2, sm: 4 } }}>
        <Card component="form" noValidate onSubmit={submit} sx={{ width: '100%', maxWidth: 420, p: { xs: 3, sm: 4 }, display: 'grid', gap: 2, ...enter(150) }}>
          <Box sx={{ display: { md: 'none' }, color: c.primary, mb: 1 }}><CarnLogo size={44} color={c.primary} /></Box>
          <Box>
            <Typography component="h1" sx={{ fontWeight: 800, fontSize: 24 }}>Connexion</Typography>
            <Typography sx={{ color: 'text.secondary', fontSize: 14 }}>Accédez à votre espace personnel.</Typography>
          </Box>
          {error && <Alert severity="error">{error}</Alert>}
          <TextField label="Adresse e-mail" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <TextField
            label="Mot de passe"
            type={show ? 'text' : 'password'}
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            slotProps={{ input: { endAdornment: <InputAdornment position="end"><IconButton onClick={() => setShow((s) => !s)} aria-label={show ? 'Masquer le mot de passe' : 'Afficher le mot de passe'} edge="end">{show ? <VisibilityOffRounded /> : <VisibilityRounded />}</IconButton></InputAdornment> } }}
          />
          <Button type="submit" variant="contained" size="large" sx={{ boxShadow: 'none' }}>Se connecter</Button>
          <Divider sx={{ fontSize: 12, color: 'text.secondary' }}>Démonstration</Divider>
          <Box sx={{ p: 2, borderRadius: '12px', bgcolor: c.tint, fontSize: 13.5 }}>
            <Typography sx={{ fontSize: 13.5, color: c.primary }}>Compte de test : <b>{demoAccount.email}</b> / <b>{demoAccount.password}</b></Typography>
            <Button size="small" onClick={fillDemo} sx={{ mt: 0.5, px: 0, color: 'success.main' }}>Remplir automatiquement</Button>
          </Box>
          <Link component={RouterLink} to="/" underline="hover" sx={{ display: 'flex', alignItems: 'center', gap: 0.5, fontSize: 14, color: 'text.secondary' }}>
            <ArrowBackRounded fontSize="small" /> Retour au site
          </Link>
        </Card>
      </Box>
    </Box>
  )
}
