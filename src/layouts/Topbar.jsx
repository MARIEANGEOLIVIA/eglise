import { useState } from 'react'
import { useTheme } from '@mui/material/styles'
import Box from '@mui/material/Box'
import IconButton from '@mui/material/IconButton'
import InputBase from '@mui/material/InputBase'
import Badge from '@mui/material/Badge'
import Avatar from '@mui/material/Avatar'
import Typography from '@mui/material/Typography'
import MenuRounded from '@mui/icons-material/MenuRounded'
import SearchRounded from '@mui/icons-material/SearchRounded'
import NotificationsNoneRounded from '@mui/icons-material/NotificationsNoneRounded'
import KeyboardArrowDownRounded from '@mui/icons-material/KeyboardArrowDownRounded'
import { currentUser } from '../data/dashboard'

// user : utilisateur affiché à droite (administratrice par défaut).
export default function Topbar({ onMenu, notify, user = currentUser, notifCount = 3, onBell }) {
  const c = useTheme().carn
  const [query, setQuery] = useState('')

  return (
    <Box component="header" sx={{ display: 'flex', alignItems: 'center', gap: { xs: 1, sm: 2 }, height: 68 }}>
      <IconButton onClick={onMenu} aria-label="Ouvrir le menu" sx={{ color: c.primary, display: { lg: 'none' } }}>
        <MenuRounded />
      </IconButton>

      <Box
        component="form"
        onSubmit={(e) => {
          e.preventDefault()
          if (query) notify(`Recherche : « ${query} »`)
        }}
        sx={{ flex: 1, maxWidth: 420, display: { xs: 'none', sm: 'flex' }, alignItems: 'center', gap: 1, bgcolor: '#EEF2F4', borderRadius: '22px', px: 2, py: 0.75, color: '#7A8886' }}
      >
        <SearchRounded fontSize="small" />
        <InputBase value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Rechercher..." inputProps={{ 'aria-label': 'Rechercher' }} sx={{ flex: 1, fontSize: 14 }} />
      </Box>

      <Box sx={{ flex: 1 }} />

      <IconButton aria-label="Notifications" onClick={onBell ?? (() => notify(`${notifCount} nouvelles notifications`))} sx={{ color: c.primary }}>
        <Badge badgeContent={notifCount} color="error" sx={{ '& .MuiBadge-badge': { fontSize: 9, minWidth: 15, height: 15 } }}>
          <NotificationsNoneRounded />
        </Badge>
      </IconButton>

      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
        <Avatar sx={{ width: 38, height: 38, fontSize: 13, fontWeight: 700, background: 'linear-gradient(135deg,#8a5a3c,#3d2416)' }}>
          {user.initials}
        </Avatar>
        <Box sx={{ display: { xs: 'none', md: 'block' } }}>
          <Typography sx={{ fontSize: 13.5, fontWeight: 700, lineHeight: 1.2 }}>{user.name}</Typography>
          <Typography sx={{ fontSize: 11.5, color: 'text.secondary' }}>{user.role}</Typography>
        </Box>
        <KeyboardArrowDownRounded fontSize="small" sx={{ display: { xs: 'none', md: 'block' } }} />
      </Box>
    </Box>
  )
}
