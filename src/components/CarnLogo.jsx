// Logo CARN : croix au-dessus d'une Bible ouverte.
export default function CarnLogo({ size = 54, color = '#fff' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M32 4v30M22 13h20" />
      <path d="M8 44c8-4 16-4 24 2 8-6 16-6 24-2v12c-8-4-16-4-24 2-8-6-16-6-24-2z" fill={color} fillOpacity=".12" />
      <path d="M32 46v12" />
    </svg>
  )
}
