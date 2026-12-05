import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import BoltRounded from '@mui/icons-material/BoltRounded'
import PersonAddAlt1Rounded from '@mui/icons-material/PersonAddAlt1Rounded'
import EventAvailableRounded from '@mui/icons-material/EventAvailableRounded'
import MenuBookRounded from '@mui/icons-material/MenuBookRounded'
import DashCard from './DashCard'
import { recentActivities } from '../../data/dashboard'

const icons = { membre: PersonAddAlt1Rounded, evenement: EventAvailableRounded, livre: MenuBookRounded }

export default function RecentActivities({ notify }) {
  return (
    <DashCard icon={BoltRounded} title="Activités récentes" action="Voir plus" onAction={() => notify('Ouverture du journal d’activités')}>
      <Box sx={{ display: 'grid', gap: 1.75 }}>
        {recentActivities.map((a) => {
          const Icon = icons[a.kind]
          return (
            <Box key={a.id} sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Icon sx={{ fontSize: 19, color: 'primary.dark' }} />
              <Typography sx={{ fontSize: 12.5, flex: 1 }}>{a.text}</Typography>
              <Typography sx={{ fontSize: 11.5, color: 'text.secondary', whiteSpace: 'nowrap' }}>{a.when}</Typography>
            </Box>
          )
        })}
      </Box>
    </DashCard>
  )
}
