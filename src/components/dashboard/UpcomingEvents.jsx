import { useTheme } from '@mui/material/styles'
import Box from '@mui/material/Box'
import ButtonBase from '@mui/material/ButtonBase'
import Typography from '@mui/material/Typography'
import CalendarMonthOutlined from '@mui/icons-material/CalendarMonthOutlined'
import DashCard from './DashCard'
import { upcomingEvents } from '../../data/dashboard'
import { img } from '../../data/images'

// Photos de démonstration, à remplacer par celles de l'église.
const thumbs = { culte: img.egliseInterieur, priere: img.priere, noel: img.noel }

export default function UpcomingEvents({ notify }) {
  const c = useTheme().carn

  return (
    <DashCard icon={CalendarMonthOutlined} title="Prochains événements" action="Voir tout" onAction={() => notify('Ouverture de la liste des événements')}>
      <Box sx={{ display: 'grid', gap: 1.5 }}>
        {upcomingEvents.map((e) => {
          return (
            <ButtonBase key={e.id} onClick={() => notify(`Détail : ${e.title}`)} sx={{ display: 'flex', alignItems: 'center', gap: 1.5, p: 0.5, borderRadius: '10px', textAlign: 'left', '&:hover': { bgcolor: c.bg } }}>
              <Box sx={{ width: 48, height: 50, borderRadius: '10px', bgcolor: c.tint, color: c.primary, display: 'grid', alignContent: 'center', textAlign: 'center', flex: 'none' }}>
                <Typography sx={{ fontSize: 18, fontWeight: 800, lineHeight: 1 }}>{e.day}</Typography>
                <Typography sx={{ fontSize: 11 }}>{e.month}</Typography>
              </Box>
              <Box sx={{ flex: 1 }}>
                <Typography sx={{ fontSize: 13, fontWeight: 700 }}>{e.title}</Typography>
                <Typography sx={{ fontSize: 12, color: 'text.secondary' }}>{e.time}</Typography>
              </Box>
              <Box sx={{ width: 64, height: 48, borderRadius: '8px', overflow: 'hidden', flex: 'none' }}>
                <Box component="img" src={thumbs[e.kind]} alt="" loading="lazy" sx={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', transition: 'transform .4s ease', '.MuiButtonBase-root:hover &': { transform: 'scale(1.12)' } }} />
              </Box>
            </ButtonBase>
          )
        })}
      </Box>
    </DashCard>
  )
}
