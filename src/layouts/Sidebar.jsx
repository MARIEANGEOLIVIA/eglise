import { NavLink } from 'react-router-dom'
import { useTheme } from '@mui/material/styles'
import Box from '@mui/material/Box'
import List from '@mui/material/List'
import ListItemButton from '@mui/material/ListItemButton'
import ListItemIcon from '@mui/material/ListItemIcon'
import ListItemText from '@mui/material/ListItemText'
import Typography from '@mui/material/Typography'
import PowerSettingsNewRounded from '@mui/icons-material/PowerSettingsNewRounded'
import CarnLogo from '../components/CarnLogo'
import { adminMenu } from './adminMenu'

export const SIDEBAR_WIDTH = 240

const itemSx = (c) => ({
  borderRadius: '10px',
  py: 0.9,
  px: 1.5,
  mb: 0.25,
  color: '#fff',
  opacity: 0.92,
  '& .MuiListItemIcon-root': { color: 'inherit', minWidth: 32 },
  '& .MuiListItemText-primary': { fontSize: 13.5 },
  '&:hover': { bgcolor: 'rgba(255,255,255,.08)' },
  '&.active': {
    bgcolor: c.tint,
    color: c.primary,
    opacity: 1,
    '& .MuiListItemText-primary': { fontWeight: 600 },
  },
})

// menu : entrées affichées (administration par défaut, ou espace fidèle).
export default function Sidebar({ onNavigate, onLogout, menu = adminMenu }) {
  const c = useTheme().carn

  return (
    <Box sx={{ width: SIDEBAR_WIDTH, height: '100%', bgcolor: c.primary, color: '#fff', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <Box sx={{ textAlign: 'center', pt: 3.25, pb: 2.25, px: 2 }}>
        <Box sx={{ display: 'flex', justifyContent: 'center', mb: 0.75 }}>
          <CarnLogo />
        </Box>
        <Typography sx={{ fontSize: 22, fontWeight: 800, letterSpacing: 1 }}>CARN</Typography>
        <Typography sx={{ fontSize: 11, opacity: 0.75, lineHeight: 1.3 }}>
          Centre d’Alliance
          <br />
          de Réveil des Nations
        </Typography>
      </Box>

      <List component="nav" sx={{ px: 1.5, flex: 1, overflowY: 'auto' }}>
        {menu.map(({ label, path, icon: Icon }) => (
          <ListItemButton key={path} component={NavLink} to={path} end onClick={onNavigate} sx={itemSx(c)}>
            <ListItemIcon><Icon fontSize="small" /></ListItemIcon>
            <ListItemText primary={label} />
          </ListItemButton>
        ))}
        <ListItemButton onClick={onLogout} sx={{ ...itemSx(c), mt: 1.75 }}>
          <ListItemIcon><PowerSettingsNewRounded fontSize="small" /></ListItemIcon>
          <ListItemText primary="Déconnexion" />
        </ListItemButton>
      </List>

      {/* Vague décorative du bas, comme sur la capture */}
      <Box component="svg" viewBox="0 0 240 90" preserveAspectRatio="none" sx={{ width: '100%', height: 90, flex: 'none', display: 'block' }} aria-hidden="true">
        <path d="M0 40 C60 10 120 70 240 30 V90 H0Z" fill={c.waveA} opacity=".55" />
        <path d="M0 60 C80 30 150 90 240 55 V90 H0Z" fill={c.waveB} />
      </Box>
    </Box>
  )
}
