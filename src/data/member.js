// Données fictives de l'espace fidèle (cahier des charges, section 6).
// Connexion simulée : aucune vérification côté serveur dans cette version.

export const demoAccount = { email: 'fidele@carn.example', password: 'carn2026' }

export const demoMember = {
  id: 'CARN-0482',
  firstName: 'Marie',
  lastName: 'Kouassi',
  email: 'fidele@carn.example',
  phone: '+225 07 00 00 00 00',
  department: 'Chorale',
  memberSince: '2021-03-14',
  address: 'Gonzagueville, Port-Bouët',
}

export const departmentsList = ['Chorale', 'Jeunesse', 'Femmes', 'Hommes']

// Annonces réservées aux membres (en plus des annonces publiques).
export const memberAnnouncements = [
  { id: 1, date: '2026-12-04', category: 'Église', title: 'Inscriptions à l’école biblique', text: 'La nouvelle session commence le 10 janvier. Inscriptions à l’accueil ou auprès de votre responsable.' },
  { id: 2, date: '2026-12-03', category: 'Chorale', title: 'Répétitions avant Noël', text: 'Répétitions supplémentaires chaque samedi à 15h00. Présence de tous les choristes souhaitée.' },
  { id: 3, date: '2026-12-01', category: 'Église', title: 'Jeûne de fin d’année', text: 'Trois jours de jeûne et de prière du 26 au 28 décembre. Programme détaillé à venir.' },
  { id: 4, date: '2026-11-28', category: 'Femmes', title: 'Collecte de vêtements', text: 'Le département des Femmes reçoit vos dons jusqu’au 20 décembre, salle polyvalente.' },
  { id: 5, date: '2026-11-25', category: 'Jeunesse', title: 'Retraite des jeunes', text: 'Inscriptions ouvertes pour la retraite du 17 janvier à Grand-Bassam. Participation : 5 000 FCFA.' },
]

export const initialNotifications = [
  { id: 1, date: '2026-12-05', kind: 'evenement', title: 'Veillée de Noël', text: 'Le programme de la veillée du 25 décembre est en ligne.', read: false },
  { id: 2, date: '2026-12-04', kind: 'annonce', title: 'Nouvelle annonce', text: 'Inscriptions à l’école biblique.', read: false },
  { id: 3, date: '2026-12-03', kind: 'priere', title: 'Demande de prière', text: 'Votre demande « Santé de ma mère » est en cours de suivi.', read: false },
  { id: 4, date: '2026-11-30', kind: 'media', title: 'Nouvelle prédication', text: '« La puissance de la prière » est disponible dans la médiathèque.', read: true },
  { id: 5, date: '2026-11-26', kind: 'annonce', title: 'Chorale', text: 'Répétitions supplémentaires chaque samedi.', read: true },
]

export const prayerStatus = {
  nouvelle: 'Nouvelle',
  'en-cours': 'En cours de suivi',
  traitee: 'Traitée',
}

export const initialPrayers = [
  { id: 1, date: '2026-12-02', subject: 'Santé de ma mère', text: 'Ma mère est hospitalisée depuis une semaine. Merci de prier pour sa guérison.', privacy: 'pasteur', status: 'en-cours' },
  { id: 2, date: '2026-11-15', subject: 'Examen professionnel', text: 'Je passe un concours le 20 novembre.', privacy: 'equipe', status: 'traitee' },
]
