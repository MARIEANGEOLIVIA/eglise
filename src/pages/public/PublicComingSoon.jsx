import { Link as RouterLink, useLocation } from 'react-router-dom'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import { publicMenu } from '../../layouts/publicMenu'

// Page provisoire des pages publiques prévues en phase 2.
export default function PublicComingSoon() {
  const { pathname } = useLocation()
  const item = publicMenu.find((m) => m.path === pathname)
  const title = item?.label ?? (pathname === '/espace-fidele' ? 'Espace fidèle' : 'Page introuvable')

  return (
    <Container maxWidth="md" sx={{ py: 8 }}>
      <Card sx={{ p: 5, textAlign: 'center' }}>
        <Typography variant="h4" component="h1">{title}</Typography>
        <Typography sx={{ color: 'text.secondary', mt: 1, mb: 3 }}>Cette page sera disponible dans une prochaine étape.</Typography>
        <Button component={RouterLink} to="/" variant="contained" sx={{ boxShadow: 'none' }}>Retour à l’accueil</Button>
      </Card>
    </Container>
  )
}
