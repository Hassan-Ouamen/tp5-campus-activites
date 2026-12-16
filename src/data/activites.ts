
export type Activite = {
  id: string;
  titre: string;
  categorie: string;
  lieu: string;
  description: string;
  capacite: number;
  inscrits: number;
  placesRestantes: number;
};

export const activites: Activite[] = [
  {
    id: 'a1',
    titre: 'Atelier Expo',
    categorie: 'atelier',
    lieu: 'Salle des ateliers',
    description: 'Un atelier de decouverte et de presentation de projets.',
    capacite: 12,
    inscrits: 9,
    placesRestantes: 3,
  },
  {
    id: 'a2',
    titre: 'Initiation Git',
    categorie: 'atelier',
    lieu: 'Salle informatique',
    description: 'Decouverte de Git et des bases du controle de version.',
    capacite: 18,
    inscrits: 18,
    placesRestantes: 0,
  },
  {
    id: 'a3',
    titre: 'Conference IA',
    categorie: 'conference',
    lieu: 'Amphitheatre',
    description: 'Une conference autour de l intelligence artificielle.',
    capacite: 60,
    inscrits: 45,
    placesRestantes: 15,
  },
  {
    id: 'a4',
    titre: 'Visite laboratoire',
    categorie: 'visite',
    lieu: 'Laboratoire de la faculte',
    description: 'Une visite pour decouvrir les activites du laboratoire.',
    capacite: 15,
    inscrits: 12,
    placesRestantes: 3,
  },
  {
    id: 'a5',
    titre: 'UX mobile',
    categorie: 'atelier',
    lieu: 'Salle de formation',
    description: 'Un atelier pratique sur la conception UX des applications mobiles.',
    capacite: 20,
    inscrits: 11,
    placesRestantes: 9,
  },
  {
    id: 'a6',
    titre: 'Forum stages',
    categorie: 'forum',
    lieu: 'Hall de la faculte',
    description: 'Un forum de rencontre entre etudiants et entreprises.',
    capacite: 80,
    inscrits: 70,
    placesRestantes: 10,
  },
];
