import { useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import { useTheme } from '@mui/material/styles'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import Container from '@mui/material/Container'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import DirectionsRounded from '@mui/icons-material/DirectionsRounded'
import EmailRounded from '@mui/icons-material/EmailRounded'
import LocationOnRounded from '@mui/icons-material/LocationOnRounded'
import PhoneRounded from '@mui/icons-material/PhoneRounded'
import Reveal from '../../components/anim/Reveal'
import { church } from '../../data/public'

// Carte OpenStreetMap : aucune clé d'API nécessaire.
function mapUrls({ lat, lon }) {
  const d = 0.006
  const bbox = [lon - d, lat - d * 0.6, lon + d, lat + d * 0.6].join(',')
  return {
    embed: `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat},${lon}`,
    directions: `https://www.google.com/maps/dir/?api=1&destination=${lat},${lon}`,
  }
}

export default function Contact() {
  const c = useTheme().carn
  const { notify } = useOutletContext()
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  const map = mapUrls(church.location)

  const sendContact = (e) => {
    e.preventDefault()
    const err = {}
    if (!form.name.trim()) err.name = 'Indiquez votre nom.'
    if (!/^\S+@\S+\.\S+$/.test(form.email)) err.email = 'Adresse e-mail invalide.'
    if (form.message.trim().length < 10) err.message = 'Votre message est trop court.'
    setErrors(err)
    if (Object.keys(err).length) return
    notify('Merci ! Votre message a bien été envoyé (démonstration).')
    setForm({ name: '', email: '', message: '' })
  }

  const field = (key) => ({
    value: form[key],
    onChange: (e) => setForm({ ...form, [key]: e.target.value }),
    error: Boolean(errors[key]),
    helperText: errors[key],
    fullWidth: true,
    size: 'small',
  })

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 6, md: 8 } }}>
      <Box sx={{ display: 'grid', gap: 4, gridTemplateColumns: { xs: '1fr', md: '1fr 1.2fr' } }}>
        <Reveal direction="left">
          <Typography sx={{ color: 'success.main', fontWeight: 700, fontSize: 13, textTransform: 'uppercase', letterSpacing: 1 }}>Contact</Typography>
          <Typography component="h1" sx={{ fontSize: { xs: 26, md: 32 }, fontWeight: 800, mb: 2 }}>Venez nous rendre visite</Typography>
          <Typography sx={{ color: 'text.secondary', mb: 3 }}>Vous êtes les bienvenus à chacun de nos cultes. Pour toute question, écrivez-nous.</Typography>
          {[
            [LocationOnRounded, church.address],
            [PhoneRounded, church.phone],
            [EmailRounded, church.email],
          ].map(([Icon, text]) => (
            <Box key={text} sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1.5 }}>
              <Box sx={{ width: 40, height: 40, borderRadius: '50%', bgcolor: c.tint, color: c.primary, display: 'grid', placeItems: 'center', flex: 'none' }}><Icon fontSize="small" /></Box>
              <Typography sx={{ fontSize: 14.5 }}>{text}</Typography>
            </Box>
          ))}
        </Reveal>

        <Reveal direction="right" delay={150}>
          <Card component="form" noValidate onSubmit={sendContact} sx={{ p: { xs: 2.5, md: 3.5 }, display: 'grid', gap: 2 }}>
            <Typography sx={{ fontWeight: 800, fontSize: 18 }}>Écrivez-nous</Typography>
            <TextField label="Nom complet" {...field('name')} />
            <TextField label="Adresse e-mail" type="email" {...field('email')} />
            <TextField label="Message" multiline minRows={5} {...field('message')} />
            <Button type="submit" variant="contained" size="large" sx={{ boxShadow: 'none', transition: 'transform .2s', '&:hover': { transform: 'translateY(-2px)' } }}>Envoyer le message</Button>
          </Card>
        </Reveal>
      </Box>

      {/* Carte de géolocalisation */}
      <Reveal delay={100} sx={{ mt: 5 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2, flexWrap: 'wrap' }}>
          <Typography component="h2" sx={{ fontSize: { xs: 20, md: 24 }, fontWeight: 800 }}>Nous trouver</Typography>
          <Button href={map.directions} target="_blank" rel="noopener noreferrer" variant="outlined" startIcon={<DirectionsRounded />} sx={{ ml: 'auto' }}>
            Itinéraire
          </Button>
        </Box>
        <Card sx={{ overflow: 'hidden', p: 0 }}>
          <Box
            component="iframe"
            title="Carte : position de l’église"
            src={map.embed}
            sx={{ display: 'block', width: '100%', height: { xs: 320, md: 420 }, border: 0 }}
          />
        </Card>
        <Typography sx={{ fontSize: 12, color: 'text.secondary', mt: 1 }}>
          Position de démonstration, à remplacer par l’emplacement réel de l’église. Carte © contributeurs OpenStreetMap.
        </Typography>
      </Reveal>
    </Container>
  )
}
