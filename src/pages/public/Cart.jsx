import { useState } from 'react'
import { Link as RouterLink } from 'react-router-dom'
import { useTheme } from '@mui/material/styles'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import Container from '@mui/material/Container'
import Dialog from '@mui/material/Dialog'
import Divider from '@mui/material/Divider'
import FormControlLabel from '@mui/material/FormControlLabel'
import IconButton from '@mui/material/IconButton'
import Radio from '@mui/material/Radio'
import RadioGroup from '@mui/material/RadioGroup'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import AddRounded from '@mui/icons-material/AddRounded'
import CheckCircleRounded from '@mui/icons-material/CheckCircleRounded'
import DeleteOutlineRounded from '@mui/icons-material/DeleteOutlineRounded'
import RemoveRounded from '@mui/icons-material/RemoveRounded'
import ShoppingCartOutlined from '@mui/icons-material/ShoppingCartOutlined'
import PageHero from '../../components/PageHero'
import Reveal from '../../components/anim/Reveal'
import { img } from '../../data/images'
import { formatFcfa } from '../../data/dashboard'
import { useCart } from '../../context/cartContext'

// Paiement simulé : aucune transaction n'est faite (cahier des charges, section 5).
const methods = [
  ['orange', 'Orange Money'],
  ['mtn', 'MTN Mobile Money'],
  ['moov', 'Moov Money'],
  ['wave', 'Wave'],
  ['carte', 'Carte bancaire'],
  ['sur-place', 'Paiement au retrait, à l’église'],
]

const price = (n) => `${formatFcfa(n)}CFA`

export default function Cart() {
  const c = useTheme().carn
  const cart = useCart()
  const [form, setForm] = useState({ name: '', phone: '', method: 'orange' })
  const [errors, setErrors] = useState({})
  const [order, setOrder] = useState(null)

  const submit = (e) => {
    e.preventDefault()
    const err = {}
    if (!form.name.trim()) err.name = 'Indiquez votre nom.'
    if (!/^\+?[\d\s]{8,}$/.test(form.phone)) err.phone = 'Numéro de téléphone invalide.'
    setErrors(err)
    if (Object.keys(err).length) return
    setOrder({ number: `CARN-${Math.floor(100000 + Math.random() * 900000)}`, total: cart.total, method: methods.find(([k]) => k === form.method)[1] })
    cart.clear()
  }

  return (
    <>
      <PageHero title="Mon panier" image={img.livreBibleOuverte} crumbs={[{ label: 'Librairie', to: '/librairie' }, { label: 'Panier' }]} />
      <Container maxWidth="lg" sx={{ py: { xs: 5, md: 6 } }}>
        {cart.items.length === 0 ? (
          <Reveal>
            <Card sx={{ p: 6, textAlign: 'center' }}>
              <ShoppingCartOutlined sx={{ fontSize: 56, color: c.soft, mb: 1 }} />
              <Typography sx={{ fontWeight: 700, fontSize: 18 }}>Votre panier est vide</Typography>
              <Typography sx={{ color: 'text.secondary', mb: 3 }}>Découvrez nos Bibles et nos livres.</Typography>
              <Button component={RouterLink} to="/librairie" variant="contained" sx={{ boxShadow: 'none' }}>Aller à la librairie</Button>
            </Card>
          </Reveal>
        ) : (
          <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr', md: '1.5fr 1fr' }, alignItems: 'start' }}>
            {/* Lignes du panier */}
            <Card sx={{ p: { xs: 1.5, md: 2.5 } }}>
              {cart.items.map((it, i) => (
                <Box key={it.id}>
                  {i > 0 && <Divider sx={{ my: 1.5 }} />}
                  <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                    <Box component="img" src={it.image} alt="" sx={{ width: 76, height: 76, borderRadius: '12px', objectFit: 'cover', flex: 'none' }} />
                    <Box sx={{ flex: 1, minWidth: 0 }}>
                      <Typography component={RouterLink} to={`/librairie/${it.id}`} sx={{ fontWeight: 700, color: 'inherit', textDecoration: 'none', '&:hover': { color: c.accent } }}>{it.title}</Typography>
                      <Typography sx={{ fontSize: 13, color: 'text.secondary' }}>{price(it.price)} l’unité</Typography>
                      <Box sx={{ display: 'flex', alignItems: 'center', mt: 0.75 }}>
                        <IconButton size="small" onClick={() => cart.setQty(it.id, it.qty - 1)} aria-label="Diminuer"><RemoveRounded fontSize="small" /></IconButton>
                        <Typography sx={{ minWidth: 28, textAlign: 'center', fontWeight: 700 }}>{it.qty}</Typography>
                        <IconButton size="small" onClick={() => cart.setQty(it.id, Math.min(it.stock, it.qty + 1))} aria-label="Augmenter"><AddRounded fontSize="small" /></IconButton>
                      </Box>
                    </Box>
                    <Box sx={{ textAlign: 'right' }}>
                      <Typography sx={{ fontWeight: 800, color: c.primary, whiteSpace: 'nowrap' }}>{price(it.price * it.qty)}</Typography>
                      <IconButton onClick={() => cart.remove(it.id)} aria-label={`Retirer ${it.title}`} sx={{ color: 'error.main' }}><DeleteOutlineRounded /></IconButton>
                    </Box>
                  </Box>
                </Box>
              ))}
            </Card>

            {/* Commande */}
            <Card component="form" noValidate onSubmit={submit} sx={{ p: { xs: 2.5, md: 3 }, display: 'grid', gap: 2, position: { md: 'sticky' }, top: { md: 90 } }}>
              <Typography sx={{ fontWeight: 800, fontSize: 18 }}>Finaliser la commande</Typography>
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography sx={{ color: 'text.secondary' }}>{cart.count} article{cart.count > 1 ? 's' : ''}</Typography>
                <Typography sx={{ fontWeight: 800, fontSize: 20, color: c.primary }}>{price(cart.total)}</Typography>
              </Box>
              <TextField size="small" label="Nom complet" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} error={Boolean(errors.name)} helperText={errors.name} />
              <TextField size="small" label="Téléphone" placeholder="+225 07 00 00 00 00" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} error={Boolean(errors.phone)} helperText={errors.phone} />
              <Box>
                <Typography sx={{ fontWeight: 700, fontSize: 14, mb: 0.5 }}>Mode de paiement</Typography>
                <RadioGroup value={form.method} onChange={(e) => setForm({ ...form, method: e.target.value })}>
                  {methods.map(([k, l]) => <FormControlLabel key={k} value={k} control={<Radio size="small" />} label={l} sx={{ '& .MuiFormControlLabel-label': { fontSize: 14 } }} />)}
                </RadioGroup>
              </Box>
              <Button type="submit" variant="contained" size="large" sx={{ boxShadow: 'none' }}>Confirmer la commande</Button>
              <Typography sx={{ fontSize: 12, color: 'text.secondary' }}>Démonstration : aucun paiement réel n’est effectué.</Typography>
            </Card>
          </Box>
        )}
      </Container>

      {/* Confirmation */}
      <Dialog open={Boolean(order)} onClose={() => setOrder(null)} maxWidth="xs" fullWidth slotProps={{ paper: { sx: { borderRadius: '20px', p: 3, textAlign: 'center' } } }}>
        {order && (
          <>
            <CheckCircleRounded sx={{ fontSize: 64, color: c.accent, mx: 'auto', animation: 'carnPop .5s ease', '@keyframes carnPop': { '0%': { transform: 'scale(0)' }, '70%': { transform: 'scale(1.2)' }, '100%': { transform: 'scale(1)' } } }} />
            <Typography sx={{ fontWeight: 800, fontSize: 20, mt: 1 }}>Commande confirmée</Typography>
            <Typography sx={{ color: 'text.secondary', mt: 1 }}>Numéro de commande : <b>{order.number}</b></Typography>
            <Typography sx={{ color: 'text.secondary' }}>Montant : <b>{price(order.total)}</b> · {order.method}</Typography>
            <Typography sx={{ fontSize: 13, color: 'text.secondary', mt: 1.5 }}>Vos livres seront disponibles à la librairie de l’église. (Démonstration)</Typography>
            <Button component={RouterLink} to="/librairie" variant="contained" sx={{ mt: 3, boxShadow: 'none' }} onClick={() => setOrder(null)}>Retour à la librairie</Button>
          </>
        )}
      </Dialog>
    </>
  )
}
