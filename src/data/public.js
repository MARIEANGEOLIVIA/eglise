import { img } from './images'
import { bookCatalog, media, programs, shortDate } from './catalog'

// Données fictives de l'espace public. À remplacer par les vraies
// informations fournies par l'église (cahier des charges V4.1, section 8).

export const church = {
  name: 'Centre d’Alliance de Réveil des Nations',
  short: 'CARN',
  tagline: 'Une famille pour adorer, grandir et servir ensemble.',
  vision:
    'Le CARN est une église qui annonce l’Évangile, accompagne chaque fidèle dans sa croissance spirituelle et sert la communauté avec amour.',
  address: 'Gonzagueville, Port-Bouët, Abidjan',
  phone: '+225 05 65 83 85 70',
  email: 'contact@carn.example',
  // Abidjan, Port-Bouët, Gonzagueville (centre du quartier, Terminus Gonzagueville).
  // À ajuster sur l'emplacement exact de l'église.
  location: { lat: 5.2403, lon: -3.9006 },
}

export const serviceTimes = [
  { id: 1, day: 'Dimanche', title: 'Culte dominical', time: '09h00 – 12h00' },
  { id: 2, day: 'Mercredi', title: 'Réunion de prière', time: '19h00 – 21h00' },
  { id: 3, day: 'Vendredi', title: 'Étude biblique', time: '18h30 – 20h00' },
]

export const values = [
  { id: 'adoration', image: img.louange, title: 'Adoration', text: 'Célébrer Dieu chaque semaine par la louange, la prière et la Parole.' },
  { id: 'communion', image: img.communion, title: 'Communion', text: 'Vivre la fraternité au sein des départements et des groupes de maison.' },
  { id: 'mission', image: img.clocher, title: 'Mission', text: 'Porter l’espérance de l’Évangile aux familles et aux nations.' },
]

// Pasteur : nom et texte fictifs, en attendant la biographie officielle.
export const pastor = {
  name: 'Pasteur principal',
  initials: 'PP',
  bio: 'Serviteur de Dieu depuis plus de vingt ans, le pasteur conduit le CARN avec une vision de réveil, de formation des disciples et d’ouverture aux nations. Il enseigne chaque dimanche et accompagne les responsables de départements.',
}

export const announcements = [
  { id: 1, date: '02 déc.', title: 'Inscriptions à l’école biblique', text: 'La nouvelle session commence le 10 janvier. Inscriptions à l’accueil.' },
  { id: 2, date: '28 nov.', title: 'Collecte de vêtements', text: 'Le département des Femmes reçoit vos dons jusqu’au 20 décembre.' },
  { id: 3, date: '25 nov.', title: 'Répétitions de la chorale', text: 'Répétitions supplémentaires chaque samedi à 15h00 avant Noël.' },
]

// Chiffres de la bande animée de l'accueil (fictifs).
export const figures = [
  { value: 482, label: 'Fidèles' },
  { value: 4, label: 'Départements' },
  { value: 3, label: 'Rencontres par semaine' },
  { value: 150, label: 'Prédications en ligne', suffix: '+' },
]

// Diaporama de la bannière d'accueil.
export const heroSlides = [img.louange, img.egliseInterieur, img.egliseExterieur]

// Extraits du catalogue affichés sur la page d'accueil.
export const publicEvents = programs.slice(0, 3)
export const sermons = media.slice(0, 3).map((m) => ({ ...m, date: shortDate(m.date) }))
export const books = bookCatalog.slice(0, 4)
