import { img } from './images'

// Données fictives partagées par l'accueil, les programmes, la médiathèque
// et la librairie. À remplacer par les vraies données (puis par l'API).

const MONTHS = ['Janv.', 'Févr.', 'Mars', 'Avr.', 'Mai', 'Juin', 'Juil.', 'Août', 'Sept.', 'Oct.', 'Nov.', 'Déc.']
const MONTHS_LONG = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre']
const DAYS = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi']

export const parseDate = (iso) => {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, m - 1, d)
}

// « dimanche 13 décembre 2026 »
export const longDate = (iso) => {
  const d = parseDate(iso)
  return `${DAYS[d.getDay()]} ${d.getDate()} ${MONTHS_LONG[d.getMonth()]} ${d.getFullYear()}`
}

// « 13 déc. 2026 »
export const shortDate = (iso) => {
  const d = parseDate(iso)
  return `${d.getDate()} ${MONTHS[d.getMonth()].toLowerCase()} ${d.getFullYear()}`
}

export const monthLabel = (y, m) => `${MONTHS_LONG[m]} ${y}`

/* ---------- Programmes ---------- */

export const programTypes = { culte: 'Culte', evenement: 'Événement' }

const rawPrograms = [
  { id: 'culte-13-dec', type: 'culte', date: '2026-12-13', start: '09h00', end: '12h00', title: 'Culte dominical', place: 'Auditorium principal', image: img.egliseInterieur, text: 'Louange, prédication et prière pour les familles. Accueil des nouveaux à la fin du culte.' },
  { id: 'priere-17-dec', type: 'culte', date: '2026-12-17', start: '19h00', end: '21h00', title: 'Réunion de prière', place: 'Salle de prière', image: img.priere, text: 'Soirée hebdomadaire d’intercession pour l’église, les familles et la nation.' },
  { id: 'etude-19-dec', type: 'culte', date: '2026-12-19', start: '18h30', end: '20h00', title: 'Étude biblique', place: 'Salle polyvalente', image: img.bible, text: 'Étude du livre des Actes, chapitre 2 : la naissance de l’Église.' },
  { id: 'culte-20-dec', type: 'culte', date: '2026-12-20', start: '09h00', end: '12h00', title: 'Culte dominical', place: 'Auditorium principal', image: img.louange, text: 'Culte de préparation de Noël avec la chorale.' },
  { id: 'concert-23-dec', type: 'evenement', date: '2026-12-23', start: '18h00', end: '21h00', title: 'Concert de la chorale', place: 'Auditorium principal', image: img.scene, text: 'Chants de Noël par la chorale CARN et les jeunes. Entrée libre.' },
  { id: 'veillee-25-dec', type: 'evenement', date: '2026-12-25', start: '18h00', end: '22h00', title: 'Veillée de Noël', place: 'Auditorium principal', image: img.noel, text: 'Chants de Noël, théâtre des jeunes et message de Noël.' },
  { id: 'culte-27-dec', type: 'culte', date: '2026-12-27', start: '09h00', end: '12h00', title: 'Culte d’actions de grâce', place: 'Auditorium principal', image: img.adoration, text: 'Témoignages et louange pour l’année écoulée.' },
  { id: 'nuit-31-dec', type: 'evenement', date: '2026-12-31', start: '21h00', end: '01h00', title: 'Nuit de passage', place: 'Auditorium principal', image: img.assemblee, text: 'Prière et louange pour entrer dans la nouvelle année.' },
  { id: 'conf-10-jan', type: 'evenement', date: '2027-01-10', start: '15h00', end: '18h00', title: 'Conférence des familles', place: 'Salle polyvalente', image: img.communion, text: 'Thème : « Bâtir sa maison sur le roc ». Pour les couples et les parents.' },
  { id: 'retraite-17-jan', type: 'evenement', date: '2027-01-17', start: '08h00', end: '17h00', title: 'Retraite des jeunes', place: 'Grand-Bassam', image: img.leverSoleil, text: 'Une journée de louange, d’enseignement et de jeux pour la jeunesse.' },
]

export const programs = rawPrograms.map((p) => {
  const d = parseDate(p.date)
  return { ...p, day: d.getDate(), month: MONTHS[d.getMonth()].replace('.', ''), time: `${p.start} – ${p.end}` }
})

/* ---------- Médiathèque ---------- */

export const media = [
  { id: 'marcher-par-la-foi', type: 'Vidéo', title: 'Marcher par la foi', speaker: 'Pasteur principal', theme: 'Foi', date: '2026-12-07', duration: '48 min', image: img.adoration, text: 'Hébreux 11 : comment la foi transforme notre marche quotidienne avec Dieu.' },
  { id: 'puissance-priere', type: 'Audio', title: 'La puissance de la prière', speaker: 'Pasteur principal', theme: 'Prière', date: '2026-11-30', duration: '52 min', image: img.bibleCafe, text: 'Jacques 5 : la prière fervente du juste a une grande efficacité.' },
  { id: 'servir-avec-joie', type: 'Vidéo', title: 'Servir avec joie', speaker: 'Responsable Jeunesse', theme: 'Service', date: '2026-11-23', duration: '41 min', image: img.scene, text: 'Servir dans l’église : un appel pour chaque génération.' },
  { id: 'esperance-tempete', type: 'Vidéo', title: 'L’espérance dans la tempête', speaker: 'Pasteur principal', theme: 'Foi', date: '2026-11-16', duration: '45 min', image: img.leverSoleil, text: 'Marc 4 : Jésus calme la tempête et fortifie notre confiance.' },
  { id: 'famille-selon-dieu', type: 'Audio', title: 'La famille selon Dieu', speaker: 'Responsable Femmes', theme: 'Famille', date: '2026-11-09', duration: '38 min', image: img.communion, text: 'Éphésiens 5 et 6 : l’amour, le respect et la transmission dans la famille.' },
  { id: 'adorer-en-esprit', type: 'Vidéo', title: 'Adorer en esprit et en vérité', speaker: 'Responsable Chorale', theme: 'Louange', date: '2026-11-02', duration: '35 min', image: img.louange, text: 'Jean 4 : l’adoration véritable au-delà des chants.' },
  { id: 'jeune-et-priere', type: 'Audio', title: 'Le jeûne et la prière', speaker: 'Pasteur principal', theme: 'Prière', date: '2026-10-26', duration: '55 min', image: img.priere, text: 'Matthieu 6 : se tenir devant Dieu dans la discrétion.' },
  { id: 'genereux-comme-dieu', type: 'Vidéo', title: 'Généreux comme Dieu', speaker: 'Pasteur principal', theme: 'Service', date: '2026-10-19', duration: '43 min', image: img.assemblee, text: '2 Corinthiens 9 : donner avec joie.' },
  { id: 'louange-du-matin', type: 'Audio', title: 'Louange du matin', speaker: 'Responsable Chorale', theme: 'Louange', date: '2026-10-12', duration: '30 min', image: img.cathedrale, text: 'Moment de louange enregistré pendant le culte dominical.' },
]

export const mediaThemes = [...new Set(media.map((m) => m.theme))]
export const mediaSpeakers = [...new Set(media.map((m) => m.speaker))]

/* ---------- Librairie ---------- */

export const bookCategories = ['Bibles', 'Vie chrétienne', 'Prière', 'Jeunesse']

// credit : auteur et licence de la photo (obligatoire pour les licences CC BY-SA).
export const bookCatalog = [
  { id: 'la-bible', title: 'La Bible', author: 'Édition Segond 21', category: 'Bibles', price: 8000, pages: 1824, stock: 25, image: img.livreLaBible, credit: 'Veverve, domaine public', text: 'Traduction Segond 21, fidèle aux textes originaux dans un français actuel. Couverture rigide.' },
  { id: 'vivre-par-l-esprit', title: 'Vivre par l’Esprit', author: 'Pasteur principal', category: 'Vie chrétienne', price: 5000, pages: 186, stock: 12, image: img.livreBibleOuverte, credit: 'Leon Brooks, domaine public', text: 'Un parcours en douze chapitres pour découvrir la vie guidée par le Saint-Esprit.' },
  { id: '30-jours-de-priere', title: '30 jours de prière', author: 'Département Femmes', category: 'Prière', price: 3500, pages: 96, stock: 30, image: img.livrePupitre, credit: 'DylanMusto14, CC BY-SA 2.0', text: 'Un guide quotidien de prière, avec un verset et un sujet pour chaque jour du mois.' },
  { id: 'grandir-dans-la-foi', title: 'Grandir dans la foi', author: 'École biblique CARN', category: 'Vie chrétienne', price: 4500, pages: 140, stock: 8, image: img.livreLibrairie, credit: 'Gerard van de Bruinhorst, CC BY-SA 4.0', text: 'Le manuel de l’école biblique : les fondements de la foi chrétienne en dix leçons.' },
  { id: 'bible-jeunesse', title: 'Bible des jeunes', author: 'Édition Segond 21', category: 'Bibles', price: 6500, pages: 1600, stock: 15, image: img.bible, credit: 'Unsplash', text: 'La Bible avec des introductions et des notes pensées pour les 12-18 ans.' },
  { id: 'meditations-quotidiennes', title: 'Méditations quotidiennes', author: 'Pasteur principal', category: 'Prière', price: 4000, pages: 380, stock: 0, image: img.bibleCafe, credit: 'Unsplash', text: 'Une méditation courte pour chaque jour de l’année.' },
  { id: 'jeunes-et-engages', title: 'Jeunes et engagés', author: 'Département Jeunesse', category: 'Jeunesse', price: 3000, pages: 120, stock: 20, image: img.scene, credit: 'Unsplash', text: 'Témoignages et défis pour vivre sa foi à l’école, au travail et en ligne.' },
  { id: 'chants-de-louange', title: 'Recueil de chants', author: 'Chorale CARN', category: 'Vie chrétienne', price: 2500, pages: 210, stock: 40, image: img.louange, credit: 'Unsplash', text: 'Les chants de louange du CARN avec les accords pour guitare et clavier.' },
]

/* ---------- À propos ---------- */

export const history = [
  { year: '2006', title: 'Les débuts', text: 'Un groupe de prière de douze personnes se réunit chaque semaine dans un salon à Port-Bouët.' },
  { year: '2010', title: 'Naissance du CARN', text: 'Le groupe devient le Centre d’Alliance de Réveil des Nations, avec un premier culte dominical.' },
  { year: '2016', title: 'Un nouveau lieu de culte', text: 'Inauguration de l’auditorium principal à Gonzagueville.' },
  { year: '2021', title: 'Les cultes en ligne', text: 'Lancement de la médiathèque et de la diffusion des prédications.' },
  { year: '2026', title: 'Aujourd’hui', text: 'Près de 500 fidèles, quatre départements et une école biblique.' },
]

export const departmentsInfo = [
  { id: 'chorale', title: 'Chorale', image: img.louange, text: 'Conduit la louange des cultes et prépare les concerts.' },
  { id: 'jeunesse', title: 'Jeunesse', image: img.scene, text: 'Rencontres, retraites et formation des 12-30 ans.' },
  { id: 'femmes', title: 'Femmes', image: img.communion, text: 'Prière, entraide et actions sociales.' },
  { id: 'hommes', title: 'Hommes', image: img.assemblee, text: 'Fraternité, accompagnement des familles et service.' },
]
