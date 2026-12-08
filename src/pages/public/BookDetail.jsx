import { useState } from 'react'
import { Link as RouterLink, useOutletContext, useParams } from 'react-router-dom'
import { useTheme } from '@mui/material/styles'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Chip from '@mui/material/Chip'
import Container from '@mui/material/Container'
import IconButton from '@mui/material/IconButton'
import Typography from '@mui/material/Typography'
import AddRounded from '@mui/icons-material/AddRounded'
import ArrowBackRounded from '@mui/icons-material/ArrowBackRounded'
import RemoveRounded from '@mui/icons-material/RemoveRounded'
import ShoppingCartRounded from '@mui/icons-material/ShoppingCartRounded'
import StorefrontRounded from '@mui/icons-material/StorefrontRounded'
import PageHero from '../../components/PageHero'
import BookCard from '../../components/BookCard'
import Reveal from '../../components/anim/Reveal'
import PublicComingSoon from './PublicComingSoon'
import { bookCatalog } from '../../data/catalog'
import { formatFcfa } from '../../data/dashboard'
import { useCart } from '../../context/cartContext'

export default function BookDetail() {
  const c = useTheme().carn
  const { id } = useParams()
  const { notify } = useOutletContext()
  const cart = useCart()
  const [qty, setQty] = useState(1)
  const b = bookCatalog.find((x) => x.id === id)
  if (!b) return <PublicComingSoon />

  const out = b.stock === 0
  const related = bookCatalog.filter((x) => x.id !== b.id && x.category === b.category).concat(bookCatalog.filter((x) => x.id !== b.id && x.category !== b.category)).slice(0, 4)

  return (
    <>
      <PageHero title={b.title} subtitle={b.author} image={b.image} crumbs={[{ label: 'Librairie', to: '/librairie' }, { label: b.title }]} />
      <Container maxWidth="lg" sx={{ py: { xs: 5, md: 6 } }}>
        <Box sx={{ display: 'grid', gap: { xs: 3, md: 6 }, gridTemplateColumns: { xs: '1fr', md: '1fr 1.1fr' }, alignItems: 'start' }}>
          <Reveal direction="left" sx={{ position: 'relative' }}>
            <Box sx={{ position: 'absolute', inset: 0, transform: 'translate(14px, 14px)', borderRadius: '24px', bgcolor: c.tint }} />
            <Box component="img" src={b.image} alt={`Photo : ${b.title}`} sx={{ position: 'relative', width: '100%', aspectRatio: '4 / 3', objectFit: 'cover', borderRadius: '24px', display: 'block' }} />
            <Typography sx={{ position: 'relative', fontSize: 11, color: 'text.secondary', mt: 2.5 }}>Photo : {b.credit}</Typography>
          </Reveal>
          <Reveal direction="right" delay={120}>
            <Chip label={b.category} size="small" sx={{ bgcolor: c.tint, color: c.primary, fontWeight: 600, mb: 1.5 }} />
            <Typography sx={{ fontWeight: 800, fontSize: { xs: 26, md: 32 } }}>{b.title}</Typography>
            <Typography sx={{ color: 'text.secondary', mb: 2 }}>{b.author} · {b.pages} pages</Typography>
            <Typography sx={{ fontWeight: 800, fontSize: 28, color: c.primary, mb: 2 }}>{formatFcfa(b.price)}CFA</Typography>
            <Typography sx={{ lineHeight: 1.7, mb: 2 }}>{b.text}</Typography>
            <Typography sx={{ fontSize: 14, fontWeight: 600, color: out ? 'error.main' : 'success.main', mb: 2.5 }}>
              {out ? 'Épuisé pour le moment' : `En stock (${b.stock} exemplaires)`}
            </Typography>

            <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'center', flexWrap: 'wrap' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', border: '1px solid #DDE3F5', borderRadius: '12px', bgcolor: '#fff' }}>
                <IconButton onClick={() => setQty((n) => Math.max(1, n - 1))} aria-label="Diminuer la quantité" disabled={out}><RemoveRounded /></IconButton>
                <Typography sx={{ minWidth: 32, textAlign: 'center', fontWeight: 700 }} aria-live="polite">{qty}</Typography>
                <IconButton onClick={() => setQty((n) => Math.min(b.stock || 1, n + 1))} aria-label="Augmenter la quantité" disabled={out}><AddRounded /></IconButton>
              </Box>
              <Button variant="contained" size="large" disabled={out} startIcon={<ShoppingCartRounded />} sx={{ boxShadow: 'none' }} onClick={() => { cart.add(b.id, qty); notify(`${qty} × « ${b.title} » ajouté au panier`) }}>
                Ajouter au panier
              </Button>
              <Button component={RouterLink} to="/librairie/panier" size="large">Voir le panier ({cart.count})</Button>
            </Box>
            <Box sx={{ display: 'flex', gap: 1, alignItems: 'center', mt: 3, p: 2, borderRadius: '12px', bgcolor: c.tint, color: c.primary, fontSize: 13.5 }}>
              <StorefrontRounded fontSize="small" /> Retrait gratuit à la librairie de l’église après chaque culte.
            </Box>
            <Button component={RouterLink} to="/librairie" startIcon={<ArrowBackRounded />} sx={{ mt: 2, color: 'success.main' }}>Retour à la librairie</Button>
          </Reveal>
        </Box>

        <Box sx={{ mt: 7 }}>
          <Typography component="h2" sx={{ fontWeight: 800, fontSize: 22, mb: 2 }}>Vous aimerez aussi</Typography>
          <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr 1fr', md: 'repeat(4, 1fr)' } }}>
            {related.map((r, i) => <Reveal key={r.id} delay={i * 90}><BookCard book={r} notify={notify} /></Reveal>)}
          </Box>
        </Box>
      </Container>
    </>
  )
}
