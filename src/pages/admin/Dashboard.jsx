import { useOutletContext } from 'react-router-dom'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import StatCard from '../../components/dashboard/StatCard'
import StatsChart from '../../components/dashboard/StatsChart'
import UpcomingEvents from '../../components/dashboard/UpcomingEvents'
import RecentActivities from '../../components/dashboard/RecentActivities'
import DepartmentsDonut from '../../components/dashboard/DepartmentsDonut'
import VerseCard from '../../components/dashboard/VerseCard'
import { currentUser, kpis } from '../../data/dashboard'

const fade = {
  '& > *': { animation: 'carnFade .45s ease both', minWidth: 0 },
  '@keyframes carnFade': { from: { opacity: 0, transform: 'translateY(6px)' }, to: { opacity: 1, transform: 'none' } },
}

export default function Dashboard() {
  const { notify } = useOutletContext()

  return (
    <>
      <Typography variant="h4" component="h1">Bonjour, {currentUser.firstName} ! <span aria-hidden="true">👋</span></Typography>
      <Typography sx={{ color: 'text.secondary', mt: 0.5, mb: 2.25 }}>Que Dieu bénisse votre journée au CARN.</Typography>

      <Box sx={{ display: 'grid', gap: 2, mb: 2, gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(4, 1fr)' }, ...fade }}>
        {kpis.map((k) => <StatCard key={k.key} kpi={k} />)}
      </Box>

      <Box sx={{ display: 'grid', gap: 2, mb: 2, gridTemplateColumns: { xs: '1fr', lg: '2fr 1fr' }, ...fade }}>
        <StatsChart />
        <UpcomingEvents notify={notify} />
      </Box>

      <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', lg: '1.15fr 1fr 1fr' }, ...fade }}>
        <RecentActivities notify={notify} />
        <DepartmentsDonut />
        <Box sx={{ gridColumn: { sm: 'span 2', lg: 'auto' } }}>
          <VerseCard />
        </Box>
      </Box>
    </>
  )
}
