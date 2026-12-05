// Données fictives du tableau de bord (cahier des charges V4.1, section 1).

export const currentUser = { firstName: 'Olivia', name: 'Olivia Dago', role: 'Administratrice', initials: 'OD' }

export const kpis = [
  { key: 'membres', value: 482, label: 'Membres', trend: 12 },
  { key: 'evenements', value: 8, label: 'Événements', trend: 1 },
  { key: 'ouvrages', value: 120, label: 'Ouvrages vendus', trend: 18 },
  { key: 'cotisations', value: 2450000, label: 'Cotisations', trend: 10, money: true },
]

export const stats = {
  mois: { label: 'Ce mois-ci', x: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin'], membres: [195, 280, 255, 350, 355, 380], evenements: [95, 170, 150, 250, 165, 170] },
  trimestre: { label: 'Ce trimestre', x: ['T1', 'T2', 'T3', 'T4'], membres: [240, 320, 360, 400], evenements: [140, 210, 190, 260] },
  annee: { label: 'Cette année', x: ['2021', '2022', '2023', '2024', '2025', '2026'], membres: [180, 230, 290, 340, 410, 482], evenements: [60, 75, 90, 95, 110, 120] },
}

export const upcomingEvents = [
  { id: 1, day: 14, month: 'Déc', title: 'Culte dominical', time: '09h00 – 12h00', kind: 'culte' },
  { id: 2, day: 20, month: 'Déc', title: 'Réunion de prière', time: '19h00 – 21h00', kind: 'priere' },
  { id: 3, day: 25, month: 'Déc', title: 'Veillée de Noël', time: '18h00 – 22h00', kind: 'noel' },
]

export const recentActivities = [
  { id: 1, kind: 'membre', text: 'Nouveau membre inscrit : Marie Kouassi', when: 'Il y a 2h' },
  { id: 2, kind: 'evenement', text: 'Un nouvel événement ajouté : Veillée de Noël', when: 'Il y a 3h' },
  { id: 3, kind: 'livre', text: 'Commande de livre : La Bible', when: 'Il y a 5h' },
]

export const departments = [
  { label: 'Chorale', value: 35 },
  { label: 'Jeunesse', value: 30 },
  { label: 'Femmes', value: 20 },
  { label: 'Hommes', value: 15 },
]

export const verse = {
  text: '« Car là où sont deux ou trois réunis en mon nom, je suis au milieu d’eux. »',
  ref: 'Matthieu 18:20',
}

// Format « 2 450 000 F » : séparateur de milliers remplacé par une espace simple.
export const formatFcfa = (n) => `${new Intl.NumberFormat('fr-FR').format(n).replace(/\s/g, ' ')} F`
