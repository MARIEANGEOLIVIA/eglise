import { useMemo, useState } from 'react'
import { Link as RouterLink, useOutletContext } from 'react-router-dom'
import { useTheme } from '@mui/material/styles'
import Badge from '@mui/material/Badge'
import Box from '@mui/material/Box'
import Card from '@mui/material/Card'
import Chip from '@mui/material/Chip'
import Container from '@mui/material/Container'
import Fab from '@mui/material/Fab'
import InputAdornment from '@mui/material/InputAdornment'
import MenuItem from '@mui/material/MenuItem'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import SearchRounded from '@mui/icons-material/SearchRounded'
import ShoppingCartRounded from '@mui/icons-material/ShoppingCartRounded'
import PageHero from '../../components/PageHero'
import BookCard from '../../components/BookCard'
import Reveal from '../../components/anim/Reveal'
import { img } from '../../data/images'
import { bookCatalog, bookCategories } from '../../data/catalog'
import { useCart } from '../../context/cartContext'

const normalize = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()

export default function Library() {
  const c = useTheme().carn
  const { notify } = useOutletContext()
  const cart = useCart()
  const [q, setQ] = useState('')
  const [cat, setCat] = useState('')
  const [sort, setSort] = useState('defaut')

  const items = useMemo(() => {
    const list = bookCatalog.filter((b) => (!cat || b.category === cat) && (!q || normalize(`${b.title} ${b.author}`).includes(normalize(q))))
    if (sort === 'prix-asc') return [...list].sort((a, b) => a.price - b.price)
    if (sort === 'prix-desc') return [...list].sort((a, b) => b.price - a.price)
    return list
  }, [q, cat, sort])

  return (
    <>
      <PageHero title="Librairie" subtitle="Bibles, livres de vie chrétienne et guides de prière. Commandez en ligne et retirez à l’église." image={img.bibleOuverteHd} position="center 68%" crumbs={[{ label: 'Librairie' }]} />

      <Container maxWidth="lg" sx={{ py: { xs: 5, md: 6 } }}>
        <Reveal sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap', alignItems: 'center', mb: 3 }}>
          <TextField
            size="small"
            placeholder="Titre ou auteur…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            sx={{ flex: { xs: '1 1 100%', md: '0 1 280px' }, bgcolor: '#fff', borderRadius: 1 }}
            slotProps={{ input: { startAdornment: <InputAdornment position="start"><SearchRounded fontSize="small" /></InputAdornment> } }}
          />
          <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
            {['', ...bookCategories].map((k) => (
              <Chip key={k || 'tous'} label={k || 'Tous'} onClick={() => setCat(k)} sx={{ fontWeight: 600, bgcolor: cat === k ? c.primary : '#fff', color: cat === k ? '#fff' : 'text.primary', '&:hover': { bgcolor: cat === k ? c.primary2 : c.tint } }} />
            ))}
          </Box>
          <TextField select size="small" label="Trier" value={sort} onChange={(e) => setSort(e.target.value)} sx={{ minWidth: 170, ml: { md: 'auto' }, bgcolor: '#fff', borderRadius: 1 }}>
            <MenuItem value="defaut">Sélection</MenuItem>
            <MenuItem value="prix-asc">Prix croissant</MenuItem>
            <MenuItem value="prix-desc">Prix décroissant</MenuItem>
          </TextField>
        </Reveal>

        {items.length === 0 ? (
          <Card sx={{ p: 5, textAlign: 'center', color: 'text.secondary' }}>Aucun ouvrage ne correspond à votre recherche.</Card>
        ) : (
          <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr 1fr', md: 'repeat(4, 1fr)' } }}>
            {items.map((b, i) => <Reveal key={b.id} delay={(i % 4) * 90} direction="zoom"><BookCard book={b} notify={notify} /></Reveal>)}
          </Box>
        )}
        <Typography sx={{ fontSize: 11, color: 'text.secondary', mt: 2 }}>
          Photos : Wikimedia Commons et Unsplash — voir public/images/CREDITS.md. Prix et titres de démonstration.
        </Typography>
      </Container>

      {/* Bouton panier flottant */}
      <Fab
        component={RouterLink}
        to="/librairie/panier"
        color="primary"
        aria-label={`Panier : ${cart.count} article(s)`}
        sx={{ position: 'fixed', right: { xs: 16, md: 32 }, bottom: { xs: 16, md: 32 }, zIndex: 20, '&:hover': { transform: 'scale(1.08)' }, transition: 'transform .2s' }}
      >
        <Badge badgeContent={cart.count} color="error" key={cart.count} sx={{ '& .MuiBadge-badge': { animation: 'carnPop .35s ease', '@keyframes carnPop': { '0%': { transform: 'scale(0) translate(50%,-50%)' }, '70%': { transform: 'scale(1.3) translate(50%,-50%)' }, '100%': { transform: 'scale(1) translate(50%,-50%)' } } } }}>
          <ShoppingCartRounded />
        </Badge>
      </Fab>
    </>
  )
}
