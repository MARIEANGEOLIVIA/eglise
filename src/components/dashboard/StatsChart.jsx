import { useState } from 'react'
import { useTheme } from '@mui/material/styles'
import Box from '@mui/material/Box'
import Select from '@mui/material/Select'
import MenuItem from '@mui/material/MenuItem'
import BarChartRounded from '@mui/icons-material/BarChartRounded'
import { LineChart, lineClasses } from '@mui/x-charts/LineChart'
import DashCard from './DashCard'
import { stats } from '../../data/dashboard'

export default function StatsChart() {
  const c = useTheme().carn
  const [period, setPeriod] = useState('mois')
  const d = stats[period]

  const select = (
    <Select size="small" value={period} onChange={(e) => setPeriod(e.target.value)} sx={{ fontSize: 12.5, '& .MuiSelect-select': { py: 0.6 } }} inputProps={{ 'aria-label': 'Période' }}>
      {Object.entries(stats).map(([k, s]) => <MenuItem key={k} value={k}>{s.label}</MenuItem>)}
    </Select>
  )

  return (
    <DashCard icon={BarChartRounded} title="Statistiques générales" right={select}>
      <Box sx={{ height: 250, mx: -1 }}>
        <LineChart
          xAxis={[{ scaleType: 'point', data: d.x }]}
          yAxis={[{ min: 0, max: period === 'annee' ? 500 : 400 }]}
          series={[
            { data: d.membres, label: 'Membres', color: c.primary2, curve: 'monotoneX', area: true, showMark: true },
            { data: d.evenements, label: 'Événements', color: c.soft2, curve: 'monotoneX', showMark: true, shape: 'circle' },
          ]}
          grid={{ horizontal: true }}
          margin={{ left: 0, right: 16, top: 10, bottom: 0 }}
          slotProps={{ legend: { position: { vertical: 'top', horizontal: 'center' } } }}
          sx={{
            [`& .${lineClasses.area}`]: { fill: c.soft2, opacity: 0.18 },
            '& .MuiChartsGrid-line': { stroke: '#E8ECF8' },
            '& .MuiChartsAxis-line, & .MuiChartsAxis-tick': { display: 'none' },
            [`& .${lineClasses.line}`]: { strokeWidth: 2.6 },
          }}
        />
      </Box>
    </DashCard>
  )
}
