const U = 'https://images.unsplash.com/';
const P = '?auto=format&fit=crop&q=80&w=';

// Visuels cohérents pour Marguerite — cantine de quartier, midi & soir.
export const PHOTOS = {
  // grande salle baignée de lumière (hero)
  salle: `${U}photo-1555396273-367ea4eb4db5${P}1400`,
  // assiette du midi, bistrot français
  plat: `${U}photo-1432139509613-5c4255815697${P}900`,
  // café / espresso
  cafe: `${U}photo-1495474472287-4d71bcdd2085${P}700`,
  // dressage en cuisine
  dressage: `${U}photo-1556910103-1c02745aae4d${P}700`,
  // intérieur, ambiance du soir (grand bandeau "Le lieu")
  lieu: `${U}photo-1521017432531-fbd92d768814${P}1600`,
  // assiette à table, intimité (sidebar réservation)
  sidebar: `${U}photo-1414235077428-338989a2e8c0${P}700`,
} as const;

// Vignettes générées (galerie, petits formats) — /public/img
export const LOCAL = {
  legumes: '/img/legumes.jpg',
  espresso: '/img/espresso.jpg',
  dressage: '/img/dressage.jpg',
  marche: '/img/marche.jpg',
  tarte: '/img/tarte.jpg',
  tomates: '/img/tomates.jpg',
  table: '/img/table.jpg',
  pain: '/img/pain.jpg',
  carafe: '/img/carafe.jpg',
} as const;

// Pictogrammes (trait fin, encre + accents tomate/safran) — /public/icons
export const ICONS = {
  marguerite: '/icons/marguerite.png',
  ardoise: '/icons/ardoise.png',
  marche: '/icons/marche.png',
  cafe: '/icons/cafe.png',
  verre: '/icons/verre.png',
  saison: '/icons/saison.png',
  huile: '/icons/huile.png',
  adresse: '/icons/adresse.png',
  couverts: '/icons/couverts.png',
} as const;
