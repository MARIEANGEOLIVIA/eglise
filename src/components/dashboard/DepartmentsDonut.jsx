import { useTheme } from '@mui/material/styles'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import AccountTreeOutlined from '@mui/icons-material/AccountTreeOutlined'
import { PieChart } from '@mui/x-charts/PieChart'
import DashCard from './DashCard'
import { departments } from '../../data/dashboard'

export default function DepartmentsDonut() {
  const c = useTheme().carn
  const colors = [c.primary, c.primary2, c.soft2, c.tint]
  const data = departments.map((d, i) => ({ id: i, value: d.value, label: d.label, color: colors[i] }))

  return (
    <DashCard icon={AccountTreeOutlined} title="Répartition par département">
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
        <Box sx={{ width: 140, height: 140, flex: 'none' }}>
          <PieChart
            series={[{ data, innerRadius: 40, outerRadius: 66, paddingAngle: 0, valueFormatter: (v) => `${v.value} %` }]}
            width={140}
            height={140}
            hideLegend
            margin={{ top: 0, right: 0, bottom: 0, left: 0 }}
          />
        </Box>
        <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0, flex: 1, display: 'grid', gap: 1.1 }}>
          {data.map((d) => (
            <Box component="li" key={d.id} sx={{ display: 'flex', alignItems: 'center', gap: 1, fontSize: 12.5 }}>
              <Box sx={{ width: 9, height: 9, borderRadius: '50%', bgcolor: d.color, border: '1px solid #DBE5E2' }} />
              <Typography sx={{ fontSize: 12.5 }}>{d.label}</Typography>
              <Typography sx={{ fontSize: 12.5, fontWeight: 600, ml: 'auto' }}>{d.value}%</Typography>
            </Box>
          ))}
        </Box>
      </Box>
    </DashCard>
  )
}
