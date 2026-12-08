import { useTheme } from '@mui/material/styles'
import Card from '@mui/material/Card'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import GroupsRounded from '@mui/icons-material/GroupsRounded'
import CalendarMonthRounded from '@mui/icons-material/CalendarMonthRounded'
import MenuBookRounded from '@mui/icons-material/MenuBookRounded'
import SavingsRounded from '@mui/icons-material/SavingsRounded'
import { formatFcfa } from '../../data/dashboard'
import CountUp from '../anim/CountUp'

const icons = { membres: GroupsRounded, evenements: CalendarMonthRounded, ouvrages: MenuBookRounded, cotisations: SavingsRounded }

export default function StatCard({ kpi }) {
  const c = useTheme().carn
  const Icon = icons[kpi.key]
  const m = kpi.money
  const fg = m ? '#fff' : c.ink

  return (
    <Card sx={{ p: 2.25, transition: 'transform .25s ease, box-shadow .25s ease', '&:hover': { transform: 'translateY(-3px)', boxShadow: '0 10px 24px rgba(20,24,61,.10)' }, display: 'flex', alignItems: 'center', gap: 1.75, height: '100%', background: m ? `linear-gradient(120deg, ${c.gradA}, ${c.gradB})` : '#fff' }}>
      <Box sx={{ width: 52, height: 52, borderRadius: '50%', flex: 'none', display: 'grid', placeItems: 'center', bgcolor: m ? 'rgba(255,255,255,.15)' : c.tint, color: m ? '#fff' : c.primary2 }}>
        <Icon />
      </Box>
      <Box sx={{ flex: 1, minWidth: 0 }}>
        <Typography sx={{ fontSize: 22, fontWeight: 800, color: fg, whiteSpace: 'nowrap' }}>
          <CountUp value={kpi.value} format={m ? formatFcfa : undefined} />
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 1 }}>
          <Typography sx={{ fontSize: 12, color: m ? '#fff' : 'text.secondary' }}>{kpi.label}</Typography>
          <Box component="span" sx={{ fontSize: 11, fontWeight: 700, px: 0.9, py: 0.25, borderRadius: '10px', whiteSpace: 'nowrap', bgcolor: m ? 'rgba(255,255,255,.2)' : c.tint, color: m ? '#fff' : c.accent }}>
            ↑ +{kpi.trend}%
          </Box>
        </Box>
      </Box>
    </Card>
  )
}
