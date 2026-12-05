import { useState } from 'react'
import { Link as RouterLink, NavLink, Outlet } from 'react-router-dom'
import { useTheme } from '@mui/material/styles'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Container from '@mui/material/Container'
import Drawer from '@mui/material/Drawer'
import IconButton from '@mui/material/IconButton'
import Link from '@mui/material/Link'
import List from '@mui/material/List'
import ListItemButton from '@mui/material/ListItemButton'
import ListItemText from '@mui/material/ListItemText'
import Snackbar from '@mui/material/Snackbar'
import Typography from '@mui/material/Typography'
import MenuRounded from '@mui/icons-material/MenuRounded'
import PersonRounded from '@mui/icons-material/PersonRounded'
import CarnLogo from '../components/CarnLogo'
import { church } from '../data/public'
import { publicMenu } from './publicMenu'

function Brand({ color }) {
  return (
    <Box component={RouterLink} to="/" sx={{ display: 'flex', alignItems: 'center', gap: 1.25, color, textDecoration: 'none' }}>
      <CarnLogo size={40} color={color} />
      <Box>
        <Typography sx={{ fontWeight: 800, fontSize: 20, lineHeight: 1, letterSpacing: 1 }}>CARN</Typography>
        <Typography sx={{ fontSize: 10.5, opacity: 0.8, lineHeight: 1.2 }}>Centre d’Alliance de Réveil des Nations</Typography>
      </Box>
    </Box>
  )
}

export default function PublicLayout() {
  const c = useTheme().carn
  const [open, setOpen] = useState(false)
  const [message, setMessage] = useState('')

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default', display: 'flex', flexDirection: 'column' }}>
      {/* En-tête horizontal : l'espace public n'a pas de barre latérale */}
      <Box component="header" sx={{ position: 'sticky', top: 0, zIndex: 10, bgcolor: c.primary, color: '#fff', boxShadow: '0 2px 12px rgba(4,72,62,.25)' }}>
        <Container maxWidth="lg" sx={{ display: 'flex', alignItems: 'center', gap: 2, height: 72 }}>
          <Brand color="#fff" />
          <Box component="nav" sx={{ ml: 'auto', display: { xs: 'none', md: 'flex' }, gap: 0.5 }}>
            {publicMenu.map((m) => (
              <Button
                key={m.path}
                component={NavLink}
                to={m.path}
                end
                sx={{ color: '#fff', opacity: 0.9, px: 1.5, borderRadius: '10px', '&:hover': { bgcolor: 'rgba(255,255,255,.08)' }, '&.active': { bgcolor: c.tint, color: c.primary, opacity: 1 } }}
              >
                {m.label}
              </Button>
            ))}
          </Box>
          <Button component={RouterLink} to="/espace-fidele" variant="contained" startIcon={<PersonRounded />} sx={{ ml: { xs: 'auto', md: 1 }, bgcolor: c.waveB, color: c.primary, boxShadow: 'none', '&:hover': { bgcolor: '#fff', boxShadow: 'none' }, display: { xs: 'none', sm: 'inline-flex' } }}>
            Espace fidèle
          </Button>
          <IconButton onClick={() => setOpen(true)} aria-label="Ouvrir le menu" sx={{ color: '#fff', display: { md: 'none' }, ml: { xs: 'auto', sm: 0 } }}>
            <MenuRounded />
          </IconButton>
        </Container>
      </Box>

      <Drawer anchor="right" open={open} onClose={() => setOpen(false)} sx={{ '& .MuiDrawer-paper': { width: 260, bgcolor: c.primary, color: '#fff' } }}>
        <Box sx={{ p: 2.5 }}><Brand color="#fff" /></Box>
        <List sx={{ px: 1.5 }}>
          {[...publicMenu, { label: 'Espace fidèle', path: '/espace-fidele' }].map((m) => (
            <ListItemButton key={m.path} component={NavLink} to={m.path} end onClick={() => setOpen(false)} sx={{ borderRadius: '10px', mb: 0.25, '&.active': { bgcolor: c.tint, color: c.primary } }}>
              <ListItemText primary={m.label} />
            </ListItemButton>
          ))}
        </List>
      </Drawer>

      <Box component="main" sx={{ flex: 1 }}>
        <Outlet context={{ notify: setMessage }} />
      </Box>

      {/* Pied de page compact : logo, liens, mentions sur deux lignes */}
      <Box component="footer" sx={{ bgcolor: c.primary, color: '#fff', py: 2.5 }}>
        <Container maxWidth="lg" sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: { xs: 1.5, md: 3 }, justifyContent: { xs: 'center', md: 'space-between' } }}>
          <Brand color="#fff" />
          <Box component="nav" sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', columnGap: 2, rowGap: 0.5 }}>
            {publicMenu.map((m) => (
              <Link key={m.path} component={RouterLink} to={m.path} underline="hover" sx={{ color: '#fff', opacity: 0.8, fontSize: 13, '&:hover': { opacity: 1 } }}>{m.label}</Link>
            ))}
          </Box>
        </Container>
        <Container maxWidth="lg" sx={{ mt: 1.5, pt: 1.5, borderTop: '1px solid rgba(255,255,255,.15)', display: 'flex', flexWrap: 'wrap', gap: 1, justifyContent: { xs: 'center', md: 'space-between' }, fontSize: 12, opacity: 0.75 }}>
          <span>© 2026 {church.name}</span>
          <Link component={RouterLink} to="/admin" underline="hover" sx={{ color: '#fff' }}>Accès administration</Link>
        </Container>
      </Box>

      <Snackbar open={Boolean(message)} message={message} autoHideDuration={2400} onClose={() => setMessage('')} anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }} ContentProps={{ sx: { bgcolor: 'primary.main' } }} />
    </Box>
  )
}
