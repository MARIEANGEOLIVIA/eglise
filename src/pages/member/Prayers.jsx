import { useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import { useTheme } from '@mui/material/styles'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import Chip from '@mui/material/Chip'
import FormControlLabel from '@mui/material/FormControlLabel'
import Radio from '@mui/material/Radio'
import RadioGroup from '@mui/material/RadioGroup'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import LockRounded from '@mui/icons-material/LockRounded'
import GroupsRounded from '@mui/icons-material/GroupsRounded'
import Reveal from '../../components/anim/Reveal'
import { longDate } from '../../data/catalog'
import { prayerStatus } from '../../data/member'
import { useMember } from '../../context/memberContext'

const privacyLabel = {
  pasteur: 'Visible uniquement par le pasteur',
  equipe: 'Partagée avec l’équipe de prière',
}

export default function Prayers() {
  const c = useTheme().carn
  const { notify } = useOutletContext()
  const member = useMember()
  const empty = { subject: '', text: '', privacy: 'pasteur' }
  const [form, setForm] = useState(empty)
  const [errors, setErrors] = useState({})

  const statusSx = {
    nouvelle: { bgcolor: '#FFF4E0', color: '#8A5A00' },
    'en-cours': { bgcolor: c.tint, color: c.primary },
    traitee: { bgcolor: '#EEF1FA', color: '#5B6280' },
  }

  const submit = (e) => {
    e.preventDefault()
    const err = {}
    if (form.subject.trim().length < 3) err.subject = 'Indiquez un sujet.'
    if (form.text.trim().length < 10) err.text = 'Décrivez votre demande (10 caractères minimum).'
    setErrors(err)
    if (Object.keys(err).length) return
    member.addPrayer(form)
    setForm(empty)
    notify('Votre demande de prière a été transmise. Nous prions avec vous.')
  }

  return (
    <>
      <Typography variant="h4" component="h1">Demandes de prière</Typography>
      <Typography sx={{ color: 'text.secondary', mt: 0.5, mb: 2.25 }}>Confiez vos sujets à l’équipe pastorale. Vos demandes restent confidentielles.</Typography>

      <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', md: '1fr 1.2fr' }, alignItems: 'start' }}>
        <Reveal>
          <Card component="form" noValidate onSubmit={submit} sx={{ p: { xs: 2.5, md: 3 }, display: 'grid', gap: 2 }}>
            <Typography sx={{ fontWeight: 800, fontSize: 18 }}>Nouvelle demande</Typography>
            <TextField size="small" label="Sujet" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} error={Boolean(errors.subject)} helperText={errors.subject} />
            <TextField label="Votre demande" multiline minRows={5} value={form.text} onChange={(e) => setForm({ ...form, text: e.target.value })} error={Boolean(errors.text)} helperText={errors.text} />
            <Box>
              <Typography sx={{ fontWeight: 700, fontSize: 14, mb: 0.5 }}>Confidentialité</Typography>
              <RadioGroup value={form.privacy} onChange={(e) => setForm({ ...form, privacy: e.target.value })}>
                <FormControlLabel value="pasteur" control={<Radio size="small" />} label={<Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, fontSize: 14 }}><LockRounded sx={{ fontSize: 16 }} /> {privacyLabel.pasteur}</Box>} />
                <FormControlLabel value="equipe" control={<Radio size="small" />} label={<Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, fontSize: 14 }}><GroupsRounded sx={{ fontSize: 16 }} /> {privacyLabel.equipe}</Box>} />
              </RadioGroup>
            </Box>
            <Button type="submit" variant="contained" size="large" sx={{ boxShadow: 'none' }}>Envoyer ma demande</Button>
          </Card>
        </Reveal>

        <Reveal direction="right" delay={120}>
          <Typography sx={{ fontWeight: 800, fontSize: 18, mb: 1.5 }}>Mes demandes ({member.prayers.length})</Typography>
          <Box sx={{ display: 'grid', gap: 1.5 }}>
            {member.prayers.map((p) => (
              <Card key={p.id} sx={{ p: 2.25, animation: 'carnIn .45s ease both', '@keyframes carnIn': { from: { opacity: 0, transform: 'translateY(-8px)' }, to: { opacity: 1, transform: 'none' } } }}>
                <Box sx={{ display: 'flex', gap: 1, alignItems: 'center', flexWrap: 'wrap', mb: 0.5 }}>
                  <Typography sx={{ fontWeight: 700, flex: 1 }}>{p.subject}</Typography>
                  <Chip label={prayerStatus[p.status]} size="small" sx={{ fontWeight: 600, ...statusSx[p.status] }} />
                </Box>
                <Typography sx={{ fontSize: 12.5, color: 'text.secondary', '&::first-letter': { textTransform: 'uppercase' } }}>{longDate(p.date)}</Typography>
                <Typography sx={{ fontSize: 14, mt: 1 }}>{p.text}</Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, mt: 1.25, fontSize: 12.5, color: 'text.secondary' }}>
                  {p.privacy === 'pasteur' ? <LockRounded sx={{ fontSize: 15 }} /> : <GroupsRounded sx={{ fontSize: 15 }} />} {privacyLabel[p.privacy]}
                </Box>
              </Card>
            ))}
          </Box>
        </Reveal>
      </Box>
    </>
  )
}
