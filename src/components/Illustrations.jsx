import Box from '@mui/material/Box'

// Illustrations neutres en attendant les photos de l'église.

export function Church({ primary, wave, sx }) {
  return (
    <Box component="svg" viewBox="0 0 160 120" sx={sx} aria-hidden="true">
      <path d="M0 120 C40 95 110 100 160 88 V120Z" fill={wave} opacity=".7" />
      <g fill="#fff" fillOpacity=".92">
        <path d="M60 52 80 34 100 52v52H60z" />
        <path d="M78 14h4v8h6v4h-6v8h-4v-8h-6v-4h6z" />
        <path d="M100 66h34v38h-34z" />
        <path d="M98 66 117 50l19 16z" />
      </g>
      <g fill={primary} fillOpacity=".55">
        <path d="M74 104V86a6 6 0 0 1 12 0v18z" />
        <rect x="108" y="76" width="7" height="10" rx="3" />
        <rect x="120" y="76" width="7" height="10" rx="3" />
        <circle cx="80" cy="62" r="5" />
      </g>
    </Box>
  )
}

export function Dove({ sx }) {
  return (
    <Box component="svg" viewBox="0 0 48 48" sx={sx} aria-hidden="true">
      <path fill="#fff" d="M4 22c8-2 14 0 18 4 2-8 8-16 20-20-4 6-5 12-4 16 3 1 6 3 6 3s-4 1-7 1c-3 8-11 12-21 10l4-5c-6 0-11-3-16-9z" />
    </Box>
  )
}

export function Wave({ a, b, sx }) {
  return (
    <Box component="svg" viewBox="0 0 1440 120" preserveAspectRatio="none" sx={{ display: 'block', width: '100%', ...sx }} aria-hidden="true">
      <path d="M0 60 C240 10 480 110 720 60 C960 10 1200 100 1440 50 V120 H0Z" fill={a} opacity=".55" />
      <path d="M0 85 C300 45 560 125 860 80 C1100 45 1300 100 1440 80 V120 H0Z" fill={b} />
    </Box>
  )
}
