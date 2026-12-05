import HomeRounded from '@mui/icons-material/HomeRounded'
import PeopleAltRounded from '@mui/icons-material/PeopleAltRounded'
import GroupsRounded from '@mui/icons-material/GroupsRounded'
import LocalFireDepartmentRounded from '@mui/icons-material/LocalFireDepartmentRounded'
import EventRounded from '@mui/icons-material/EventRounded'
import MenuBookRounded from '@mui/icons-material/MenuBookRounded'
import VideocamRounded from '@mui/icons-material/VideocamRounded'
import ForumRounded from '@mui/icons-material/ForumRounded'
import VolunteerActivismRounded from '@mui/icons-material/VolunteerActivismRounded'
import AdminPanelSettingsRounded from '@mui/icons-material/AdminPanelSettingsRounded'
import SettingsRounded from '@mui/icons-material/SettingsRounded'

// Menu de l'administration, dans l'ordre de la capture validée.
export const adminMenu = [
  { label: 'Tableau de bord', path: '/admin', icon: HomeRounded },
  { label: 'Membres', path: '/admin/membres', icon: PeopleAltRounded },
  { label: 'Départements', path: '/admin/departements', icon: GroupsRounded },
  { label: 'Cultes', path: '/admin/cultes', icon: LocalFireDepartmentRounded },
  { label: 'Événements', path: '/admin/evenements', icon: EventRounded },
  { label: 'Librairie', path: '/admin/librairie', icon: MenuBookRounded },
  { label: 'Médiathèque', path: '/admin/mediatheque', icon: VideocamRounded },
  { label: 'Communication', path: '/admin/communication', icon: ForumRounded },
  { label: 'Suivi pastoral', path: '/admin/suivi-pastoral', icon: VolunteerActivismRounded },
  { label: 'Administration', path: '/admin/administration', icon: AdminPanelSettingsRounded },
  { label: 'Paramètres', path: '/admin/parametres', icon: SettingsRounded },
]
