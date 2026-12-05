import { useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import { useTheme } from '@mui/material/styles'
import { QRCodeSVG } from 'qrcode.react'
import Avatar from '@mui/material/Avatar'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import Chip from '@mui/material/Chip'
import MenuItem from '@mui/material/MenuItem'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import EditRounded from '@mui/icons-material/EditRounded'
import RestartAltRounded from '@mui/icons-material/RestartAltRounded'
import Reveal from '../../components/anim/Reveal'
import { longDate } from '../../data/catalog'
import { departmentsList } from '../../data/member'
import { useMember } from '../../context/memberContext'

export default function Profile() {
  const c = useTheme().carn
  const { notify } = useOutletContext()
  const member = useMember()
  const p = member.profile
  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState(p)
  const [errors, setErrors] = useState({})

  const field = (key, label, extra = {}) => (
    <TextField
      size="small"
      label={label}
      value={editing ? form[key] : p[key]}
      onChange={(e) => setForm({ ...form, [key]: e.target.value })}
      error={Boolean(errors[key])}
      helperText={errors[key]}
      slotProps={{ input: { readOnly: !editing } }}
      fullWidth
      {...extra}
    />
  )

  const save = (e) => {
    e.preventDefault()
    const err = {}
    if (!form.firstName.trim()) err.firstName = 'Prénom obligatoire.'
    if (!form.lastName.trim()) err.lastName = 'Nom obligatoire.'
    if (!/^\S+@\S+\.\S+$/.test(form.email)) err.email = 'Adresse e-mail invalide.'
    setErrors(err)
    if (Object.keys(err).length) return
    member.updateProfile(form)
    setEditing(false)
    notify('Profil mis à jour')
  }

  return (
    <>
      <Typography variant="h4" component="h1" sx={{ mb: 2.25 }}>Mon profil</Typography>
      <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', md: '1.6fr 1fr' }, alignItems: 'start' }}>
        <Reveal>
          <Card component="form" noValidate onSubmit={save} sx={{ p: { xs: 2.5, md: 3 } }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
              <Avatar sx={{ width: 64, height: 64, bgcolor: c.primary, fontSize: 22, fontWeight: 800 }}>{member.user.initials}</Avatar>
              <Box sx={{ flex: 1 }}>
                <Typography sx={{ fontWeight: 800, fontSize: 18 }}>{member.user.name}</Typography>
                <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mt: 0.5 }}>
                  <Chip label={p.department} size="small" sx={{ bgcolor: c.tint, color: c.primary, fontWeight: 600 }} />
                  <Chip label={`Membre depuis ${longDate(p.memberSince).split(' ').slice(2).join(' ')}`} size="small" variant="outlined" />
                </Box>
              </Box>
              {!editing && <Button startIcon={<EditRounded />} onClick={() => { setForm(p); setEditing(true) }}>Modifier</Button>}
            </Box>
            <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' } }}>
              {field('firstName', 'Prénom')}
              {field('lastName', 'Nom')}
              {field('email', 'Adresse e-mail', { type: 'email' })}
              {field('phone', 'Téléphone')}
              {field('address', 'Quartier / adresse')}
              <TextField select size="small" label="Département" value={editing ? form.department : p.department} onChange={(e) => setForm({ ...form, department: e.target.value })} disabled={!editing} fullWidth>
                {departmentsList.map((d) => <MenuItem key={d} value={d}>{d}</MenuItem>)}
              </TextField>
            </Box>
            {editing && (
              <Box sx={{ display: 'flex', gap: 1, mt: 3 }}>
                <Button type="submit" variant="contained" sx={{ boxShadow: 'none' }}>Enregistrer</Button>
                <Button onClick={() => { setEditing(false); setErrors({}) }}>Annuler</Button>
              </Box>
            )}
            <Typography sx={{ fontSize: 12, color: 'text.secondary', mt: 3 }}>
              Vos informations personnelles ne sont visibles que par vous et les responsables habilités.
            </Typography>
          </Card>
        </Reveal>

        {/* QR code membre (cahier des charges V4.1 : affichage seul, sans pointage réel) */}
        <Reveal direction="right" delay={120}>
          <Card sx={{ p: 3, textAlign: 'center' }}>
            <Typography sx={{ fontWeight: 800, fontSize: 17 }}>Mon QR code</Typography>
            <Typography sx={{ fontSize: 13, color: 'text.secondary', mb: 2 }}>À présenter à l’accueil de l’église.</Typography>
            <Box sx={{ display: 'inline-block', p: 2, borderRadius: '16px', bgcolor: '#fff', border: `2px solid ${c.tint}` }}>
              <QRCodeSVG value={`CARN:${p.id}`} size={180} fgColor={c.primary} level="M" />
            </Box>
            <Typography sx={{ fontWeight: 800, letterSpacing: 2, mt: 1.5, color: c.primary }}>{p.id}</Typography>
            <Typography sx={{ fontSize: 12, color: 'text.secondary', mt: 1 }}>Démonstration : ce code n’enregistre pas encore les présences.</Typography>
          </Card>
          <Button startIcon={<RestartAltRounded />} size="small" sx={{ mt: 1.5, color: 'text.secondary' }} onClick={() => { member.resetDemo(); notify('Données de démonstration réinitialisées') }}>
            Réinitialiser les données de démonstration
          </Button>
        </Reveal>
      </Box>
    </>
  )
}
