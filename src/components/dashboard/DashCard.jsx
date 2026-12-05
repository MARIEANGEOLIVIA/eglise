import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Link from '@mui/material/Link'

// Carte blanche avec en-tête (icône, titre, action à droite).
export default function DashCard({ icon: Icon, title, action, onAction, right, children, sx }) {
  return (
    <Card sx={{ height: '100%', ...sx }}>
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
          {Icon && <Icon sx={{ fontSize: 19, color: 'primary.dark' }} />}
          <Typography variant="h6" component="h3">{title}</Typography>
          <Box sx={{ ml: 'auto' }}>
            {right}
            {action && (
              <Link component="button" underline="hover" onClick={onAction} sx={{ color: 'success.main', fontSize: 12.5, fontWeight: 600 }}>
                {action} →
              </Link>
            )}
          </Box>
        </Box>
        {children}
      </CardContent>
    </Card>
  )
}
