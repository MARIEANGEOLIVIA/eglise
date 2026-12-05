import { useState } from 'react'
import { Navigate, Outlet, useLocation, useNavigate } from 'react-router-dom'
import Box from '@mui/material/Box'
import Drawer from '@mui/material/Drawer'
import Snackbar from '@mui/material/Snackbar'
import Sidebar, { SIDEBAR_WIDTH } from './Sidebar'
import Topbar from './Topbar'
import { memberMenu } from './memberMenu'
import { useMember } from '../context/memberContext'

// Gabarit de l'espace fidèle : même structure que l'administration, menu réduit.
// Accès réservé aux fidèles connectés (contrôle simulé côté navigateur).
export default function MemberLayout() {
  const member = useMember()
  const navigate = useNavigate()
  const location = useLocation()
  const [open, setOpen] = useState(false)
  const [message, setMessage] = useState('')

  if (!member.loggedIn) return <Navigate to="/espace-fidele/connexion" replace state={{ from: location.pathname }} />

  const close = () => setOpen(false)
  const logout = () => {
    member.logout()
    navigate('/espace-fidele/connexion', { replace: true })
  }
  const sidebar = <Sidebar menu={memberMenu} onNavigate={close} onLogout={logout} />

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
      <Drawer variant="permanent" sx={{ display: { xs: 'none', lg: 'block' }, width: SIDEBAR_WIDTH, flexShrink: 0, '& .MuiDrawer-paper': { width: SIDEBAR_WIDTH, border: 0 } }}>
        {sidebar}
      </Drawer>
      <Drawer variant="temporary" open={open} onClose={close} ModalProps={{ keepMounted: true }} sx={{ display: { lg: 'none' }, '& .MuiDrawer-paper': { width: SIDEBAR_WIDTH, border: 0 } }}>
        {sidebar}
      </Drawer>

      <Box component="main" sx={{ flex: 1, minWidth: 0, px: { xs: 1.75, sm: 3.25 }, pb: 3.25 }}>
        <Topbar onMenu={() => setOpen(true)} notify={setMessage} user={member.user} notifCount={member.unread} onBell={() => navigate('/espace-fidele/notifications')} />
        <Outlet context={{ notify: setMessage }} />
      </Box>

      <Snackbar open={Boolean(message)} message={message} autoHideDuration={2400} onClose={() => setMessage('')} anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }} ContentProps={{ sx: { bgcolor: 'primary.main' } }} />
    </Box>
  )
}
