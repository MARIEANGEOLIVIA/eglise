import { img } from './images'

// Données fictives de l'espace public. À remplacer par les vraies
// informations fournies par l'église (cahier des charges V4.1, section 8).

export const church = {
  name: 'Centre d’Alliance de Réveil des Nations',
  short: 'CARN',
  tagline: 'Une famille pour adorer, grandir et servir ensemble.',
  vision:
    'Le CARN est une église qui annonce l’Évangile, accompagne chaque fidèle dans sa croissance spirituelle et sert la communauté avec amour.',
  address: 'Adresse de l’église (à compléter)',
  phone: '+225 00 00 00 00 00',
  email: 'contact@carn.example',
  // Position fictive (Abidjan) : à remplacer par les coordonnées réelles de l'église.
  location: { lat: 5.3364, lon: -4.0267 },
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

export const publicEvents = [
  { id: 1, image: img.egliseInterieur, day: 14, month: 'Déc', title: 'Culte dominical', time: '09h00 – 12h00', place: 'Auditorium principal', text: 'Louange, prédication et prière pour les familles.' },
  { id: 2, image: img.priere, day: 20, month: 'Déc', title: 'Réunion de prière', time: '19h00 – 21h00', place: 'Salle de prière', text: 'Une soirée d’intercession pour l’église et la nation.' },
  { id: 3, image: img.noel, day: 25, month: 'Déc', title: 'Veillée de Noël', time: '18h00 – 22h00', place: 'Auditorium principal', text: 'Chants de Noël, théâtre des jeunes et message de Noël.' },
]

export const announcements = [
  { id: 1, date: '02 déc.', title: 'Inscriptions à l’école biblique', text: 'La nouvelle session commence le 10 janvier. Inscriptions à l’accueil.' },
  { id: 2, date: '28 nov.', title: 'Collecte de vêtements', text: 'Le département des Femmes reçoit vos dons jusqu’au 20 décembre.' },
  { id: 3, date: '25 nov.', title: 'Répétitions de la chorale', text: 'Répétitions supplémentaires chaque samedi à 15h00 avant Noël.' },
]

export const sermons = [
  { id: 1, image: img.adoration, title: 'Marcher par la foi', speaker: 'Pasteur principal', theme: 'Foi', date: '07 déc. 2026', duration: '48 min', type: 'Vidéo' },
  { id: 2, image: img.bibleCafe, title: 'La puissance de la prière', speaker: 'Pasteur principal', theme: 'Prière', date: '30 nov. 2026', duration: '52 min', type: 'Audio' },
  { id: 3, image: img.scene, title: 'Servir avec joie', speaker: 'Responsable Jeunesse', theme: 'Service', date: '23 nov. 2026', duration: '41 min', type: 'Vidéo' },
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

export const books = [
  { id: 1, title: 'La Bible', author: 'Édition Louis Segond', price: 8000, cover: ['#04483E', '#2E8B57'] },
  { id: 2, title: 'Vivre par l’Esprit', author: 'Pasteur principal', price: 5000, cover: ['#2C5040', '#7DBE7A'] },
  { id: 3, title: '30 jours de prière', author: 'Département Femmes', price: 3500, cover: ['#0B5A46', '#98B9A0'] },
  { id: 4, title: 'Grandir dans la foi', author: 'École biblique CARN', price: 4500, cover: ['#17302B', '#6FB36B'] },
]
