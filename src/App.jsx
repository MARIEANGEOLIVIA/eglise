import { BrowserRouter, Route, Routes, useParams } from 'react-router-dom'
import { ThemeProvider } from '@mui/material/styles'
import CssBaseline from '@mui/material/CssBaseline'
import { theme } from './theme/theme'
import CartProvider from './context/CartProvider'
import MemberProvider from './context/MemberProvider'
import PublicLayout from './layouts/PublicLayout'
import AdminLayout from './layouts/AdminLayout'
import MemberLayout from './layouts/MemberLayout'
import Home from './pages/public/Home'
import About from './pages/public/About'
import Programs from './pages/public/Programs'
import Media from './pages/public/Media'
import MediaDetail from './pages/public/MediaDetail'
import Library from './pages/public/Library'
import BookDetail from './pages/public/BookDetail'
import Cart from './pages/public/Cart'
import Contact from './pages/public/Contact'
import PublicComingSoon from './pages/public/PublicComingSoon'
import Login from './pages/member/Login'
import MemberDashboard from './pages/member/MemberDashboard'
import Profile from './pages/member/Profile'
import Announcements from './pages/member/Announcements'
import Notifications from './pages/member/Notifications'
import Prayers from './pages/member/Prayers'
import Dashboard from './pages/admin/Dashboard'
import ComingSoon from './pages/admin/ComingSoon'

// La clé remet à zéro l'état de la fiche (quantité) quand on passe d'un livre à l'autre.
function BookDetailRoute() {
  const { id } = useParams()
  return <BookDetail key={id} />
}

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <CartProvider>
        <MemberProvider>
          <BrowserRouter>
            <Routes>
              <Route element={<PublicLayout />}>
                <Route index element={<Home />} />
                <Route path="a-propos" element={<About />} />
                <Route path="programmes" element={<Programs />} />
                <Route path="mediatheque" element={<Media />} />
                <Route path="mediatheque/:id" element={<MediaDetail />} />
                <Route path="librairie" element={<Library />} />
                <Route path="librairie/panier" element={<Cart />} />
                <Route path="librairie/:id" element={<BookDetailRoute />} />
                <Route path="contact" element={<Contact />} />
                <Route path="*" element={<PublicComingSoon />} />
              </Route>
              <Route path="/espace-fidele/connexion" element={<Login />} />
              <Route path="/espace-fidele" element={<MemberLayout />}>
                <Route index element={<MemberDashboard />} />
                <Route path="profil" element={<Profile />} />
                <Route path="annonces" element={<Announcements />} />
                <Route path="notifications" element={<Notifications />} />
                <Route path="prieres" element={<Prayers />} />
              </Route>
              <Route path="/admin" element={<AdminLayout />}>
                <Route index element={<Dashboard />} />
                <Route path="*" element={<ComingSoon />} />
              </Route>
            </Routes>
          </BrowserRouter>
        </MemberProvider>
      </CartProvider>
    </ThemeProvider>
  )
}
