import HomeRounded from '@mui/icons-material/HomeRounded'
import PersonRounded from '@mui/icons-material/PersonRounded'
import CampaignRounded from '@mui/icons-material/CampaignRounded'
import NotificationsRounded from '@mui/icons-material/NotificationsRounded'
import VolunteerActivismRounded from '@mui/icons-material/VolunteerActivismRounded'
import PublicRounded from '@mui/icons-material/PublicRounded'

// Menu de l'espace fidèle (cahier des charges, section 7).
export const memberMenu = [
  { label: 'Tableau de bord', path: '/espace-fidele', icon: HomeRounded },
  { label: 'Mon profil', path: '/espace-fidele/profil', icon: PersonRounded },
  { label: 'Annonces', path: '/espace-fidele/annonces', icon: CampaignRounded },
  { label: 'Notifications', path: '/espace-fidele/notifications', icon: NotificationsRounded },
  { label: 'Demandes de prière', path: '/espace-fidele/prieres', icon: VolunteerActivismRounded },
  { label: 'Retour au site', path: '/', icon: PublicRounded },
]
