import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Box from '@mui/material/Box'
import Drawer from '@mui/material/Drawer'
import Snackbar from '@mui/material/Snackbar'
import Sidebar, { SIDEBAR_WIDTH } from './Sidebar'
import Topbar from './Topbar'

export default function AdminLayout() {
  const [open, setOpen] = useState(false)
  const [message, setMessage] = useState('')

  const notify = (m) => setMessage(m)
  const close = () => setOpen(false)
  const sidebar = <Sidebar onNavigate={close} onLogout={() => { close(); notify('Déconnexion simulée') }} />

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
      {/* Ordinateur : barre fixe. Tablette et téléphone : tiroir. */}
      <Drawer variant="permanent" sx={{ display: { xs: 'none', lg: 'block' }, width: SIDEBAR_WIDTH, flexShrink: 0, '& .MuiDrawer-paper': { width: SIDEBAR_WIDTH, border: 0 } }}>
        {sidebar}
      </Drawer>
      <Drawer variant="temporary" open={open} onClose={close} ModalProps={{ keepMounted: true }} sx={{ display: { lg: 'none' }, '& .MuiDrawer-paper': { width: SIDEBAR_WIDTH, border: 0 } }}>
        {sidebar}
      </Drawer>

      <Box component="main" sx={{ flex: 1, minWidth: 0, px: { xs: 1.75, sm: 3.25 }, pb: 3.25 }}>
        <Topbar onMenu={() => setOpen(true)} notify={notify} />
        <Outlet context={{ notify }} />
      </Box>

      <Snackbar
        open={Boolean(message)}
        message={message}
        autoHideDuration={2200}
        onClose={() => setMessage('')}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        ContentProps={{ sx: { bgcolor: 'primary.main' } }}
      />
    </Box>
  )
}
