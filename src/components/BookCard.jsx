import { Link as RouterLink } from 'react-router-dom'
import { useTheme } from '@mui/material/styles'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import CardActionArea from '@mui/material/CardActionArea'
import Chip from '@mui/material/Chip'
import Typography from '@mui/material/Typography'
import AddShoppingCartRounded from '@mui/icons-material/AddShoppingCartRounded'
import { formatFcfa } from '../data/dashboard'
import { useCart } from '../context/cartContext'

// Carte d'un livre de la librairie.
export default function BookCard({ book, notify }) {
  const c = useTheme().carn
  const cart = useCart()
  const out = book.stock === 0

  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', transition: 'transform .3s, box-shadow .3s', '&:hover': { transform: 'translateY(-6px)', boxShadow: '0 16px 32px rgba(15,29,176,.14)' } }}>
      <CardActionArea component={RouterLink} to={`/librairie/${book.id}`} sx={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'stretch', justifyContent: 'flex-start' }}>
        <Box sx={{ position: 'relative', m: 1.5, mb: 0, aspectRatio: '4 / 3', borderRadius: '12px', overflow: 'hidden' }}>
          <Box component="img" src={book.image} alt={`Photo : ${book.title}`} title={`Photo : ${book.credit}`} loading="lazy" sx={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', transition: 'transform .6s', '.MuiCard-root:hover &': { transform: 'scale(1.08)' } }} />
          <Chip label={book.category} size="small" sx={{ position: 'absolute', top: 10, left: 10, bgcolor: 'rgba(255,255,255,.92)', color: c.primary, fontWeight: 600 }} />
          {out && <Chip label="Épuisé" size="small" color="error" sx={{ position: 'absolute', top: 10, right: 10 }} />}
        </Box>
        <Box sx={{ p: 2, pb: 1 }}>
          <Typography sx={{ fontWeight: 700, fontSize: 15 }}>{book.title}</Typography>
          <Typography sx={{ fontSize: 12.5, color: 'text.secondary' }}>{book.author}</Typography>
        </Box>
      </CardActionArea>
      <Box sx={{ display: 'flex', alignItems: 'center', px: 2, pb: 2, gap: 1 }}>
        <Typography sx={{ fontWeight: 800, color: c.primary }}>{formatFcfa(book.price)}CFA</Typography>
        <Button
          size="small"
          variant="contained"
          disabled={out}
          aria-label={`Ajouter ${book.title} au panier`}
          onClick={() => { cart.add(book.id); notify?.(`« ${book.title} » ajouté au panier`) }}
          sx={{ ml: 'auto', minWidth: 0, px: 1.25, boxShadow: 'none', transition: 'transform .2s', '&:active': { transform: 'scale(.9)' } }}
        >
          <AddShoppingCartRounded fontSize="small" />
        </Button>
      </Box>
    </Card>
  )
}
