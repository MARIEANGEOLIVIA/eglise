import { useLocation } from 'react-router-dom'
import Card from '@mui/material/Card'
import Typography from '@mui/material/Typography'
import { adminMenu } from '../../layouts/adminMenu'

// Page provisoire des modules prévus en phase 4.
export default function ComingSoon() {
  const { pathname } = useLocation()
  const item = adminMenu.find((m) => m.path === pathname)
  const Icon = item?.icon

  return (
    <Card sx={{ p: 5, textAlign: 'center', mt: 1 }}>
      {Icon && <Icon sx={{ fontSize: 48, color: 'primary.main', mb: 1 }} />}
      <Typography variant="h4" component="h1">{item?.label ?? 'Page introuvable'}</Typography>
      <Typography sx={{ color: 'text.secondary', mt: 1 }}>
        {item ? 'Module prévu en phase 4 du cahier des charges.' : 'Cette page n’existe pas.'}
      </Typography>
    </Card>
  )
}
