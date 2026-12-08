import VerseCarousel from '../VerseCarousel'
import { img } from '../../data/images'

// Encart biblique du tableau de bord : versets qui défilent sur photo d'église.
export default function VerseCard() {
  return <VerseCarousel compact image={img.egliseExterieur} sx={{ height: '100%', boxShadow: '0 2px 10px rgba(20,24,61,.05)' }} />
}
