import { useState } from 'react'
import { useTheme } from '@mui/material/styles'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import Chip from '@mui/material/Chip'
import IconButton from '@mui/material/IconButton'
import Tooltip from '@mui/material/Tooltip'
import Typography from '@mui/material/Typography'
import CampaignRounded from '@mui/icons-material/CampaignRounded'
import CloseRounded from '@mui/icons-material/CloseRounded'
import DoneAllRounded from '@mui/icons-material/DoneAllRounded'
import EventRounded from '@mui/icons-material/EventRounded'
import NotificationsOffRounded from '@mui/icons-material/NotificationsOffRounded'
import PlayCircleRounded from '@mui/icons-material/PlayCircleRounded'
import VolunteerActivismRounded from '@mui/icons-material/VolunteerActivismRounded'
import { shortDate } from '../../data/catalog'
import { useMember } from '../../context/memberContext'

const icons = { evenement: EventRounded, annonce: CampaignRounded, priere: VolunteerActivismRounded, media: PlayCircleRounded }

export default function Notifications() {
  const c = useTheme().carn
  const member = useMember()
  const [onlyUnread, setOnlyUnread] = useState(false)
  const items = member.notifications.filter((n) => !onlyUnread || !n.read)

  return (
    <>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap', mb: 2.5 }}>
        <Box>
          <Typography variant="h4" component="h1">Notifications</Typography>
          <Typography sx={{ color: 'text.secondary', mt: 0.5 }}>{member.unread} non lue{member.unread > 1 ? 's' : ''}</Typography>
        </Box>
        <Box sx={{ ml: 'auto', display: 'flex', gap: 1, alignItems: 'center' }}>
          <Chip label="Non lues" onClick={() => setOnlyUnread((v) => !v)} sx={{ fontWeight: 600, bgcolor: onlyUnread ? c.primary : '#fff', color: onlyUnread ? '#fff' : 'text.primary' }} />
          <Button startIcon={<DoneAllRounded />} disabled={!member.unread} onClick={member.markAllRead}>Tout marquer comme lu</Button>
        </Box>
      </Box>

      {items.length === 0 ? (
        <Card sx={{ p: 6, textAlign: 'center', color: 'text.secondary' }}>
          <NotificationsOffRounded sx={{ fontSize: 48, color: c.soft, mb: 1 }} />
          <Typography>Aucune notification.</Typography>
        </Card>
      ) : (
        <Card sx={{ p: 1 }}>
          {items.map((n) => {
            const Icon = icons[n.kind] || CampaignRounded
            return (
              <Box
                key={n.id}
                onClick={() => member.markRead(n.id)}
                sx={{
                  display: 'flex', gap: 1.75, alignItems: 'center', p: 1.75, borderRadius: '12px', cursor: 'pointer',
                  bgcolor: n.read ? 'transparent' : c.tint, transition: 'background-color .3s',
                  '&:hover': { bgcolor: c.bg },
                  animation: 'carnSlide .4s ease both',
                  '@keyframes carnSlide': { from: { opacity: 0, transform: 'translateX(-10px)' }, to: { opacity: 1, transform: 'none' } },
                }}
              >
                <Box sx={{ width: 42, height: 42, borderRadius: '50%', bgcolor: n.read ? c.bg : '#fff', color: c.primary, display: 'grid', placeItems: 'center', flex: 'none' }}><Icon fontSize="small" /></Box>
                <Box sx={{ flex: 1, minWidth: 0 }}>
                  <Typography sx={{ fontWeight: n.read ? 500 : 700, fontSize: 14 }}>{n.title}</Typography>
                  <Typography sx={{ fontSize: 13, color: 'text.secondary' }}>{n.text}</Typography>
                </Box>
                <Typography sx={{ fontSize: 12, color: 'text.secondary', whiteSpace: 'nowrap', display: { xs: 'none', sm: 'block' } }}>{shortDate(n.date)}</Typography>
                {!n.read && <Box sx={{ width: 9, height: 9, borderRadius: '50%', bgcolor: c.accent, flex: 'none' }} aria-label="Non lue" />}
                <Tooltip title="Supprimer">
                  <IconButton size="small" aria-label="Supprimer la notification" onClick={(e) => { e.stopPropagation(); member.removeNotification(n.id) }}><CloseRounded fontSize="small" /></IconButton>
                </Tooltip>
              </Box>
            )
          })}
        </Card>
      )}
    </>
  )
}
