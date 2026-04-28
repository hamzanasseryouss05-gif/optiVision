// Initial reviews data per product id
const INITIAL_REVIEWS = {
  1: [
    { id: 1, author: 'Karim B.',   rating: 5, date: '2025-03-10', comment: 'Excellente qualité, très légères et élégantes. Je les porte tous les jours au bureau.' },
    { id: 2, author: 'Youssef M.', rating: 4, date: '2025-02-22', comment: 'Très bon produit, les verres anti-lumière bleue font vraiment la différence.' },
    { id: 3, author: 'Ahmed R.',   rating: 5, date: '2025-01-15', comment: 'Parfaites pour le travail devant écran. Livraison rapide, emballage soigné.' },
  ],
  2: [
    { id: 1, author: 'Omar L.',    rating: 4, date: '2025-03-05', comment: 'Design moderne et robuste. Idéal pour un usage quotidien.' },
    { id: 2, author: 'Samir K.',   rating: 5, date: '2025-02-18', comment: 'Qualité premium, je suis très satisfait de mon achat.' },
  ],
  3: [
    { id: 1, author: 'Hassan T.',  rating: 5, date: '2025-03-12', comment: 'Style classique intemporel, confort exceptionnel.' },
    { id: 2, author: 'Nabil A.',   rating: 3, date: '2025-02-28', comment: 'Bonne qualité mais le prix est un peu élevé.' },
  ],
  4: [
    { id: 1, author: 'Rachid D.',  rating: 5, date: '2025-03-08', comment: 'Parfait pour le sport ! Très bien fixées même lors des activités intenses.' },
  ],
  5: [
    { id: 1, author: 'Fatima Z.',  rating: 5, date: '2025-03-14', comment: 'Magnifiques ! Exactement comme sur les photos, très chics.' },
    { id: 2, author: 'Leila M.',   rating: 5, date: '2025-02-20', comment: 'La monture dorée est sublime. Beaucoup de compliments.' },
    { id: 3, author: 'Samira O.',  rating: 4, date: '2025-01-30', comment: 'Très élégantes, j\'adore le style parisien de ces lunettes.' },
  ],
  6: [
    { id: 1, author: 'Nadia C.',   rating: 5, date: '2025-03-01', comment: 'Trop jolies ! La couleur rose est exactement celle des photos.' },
    { id: 2, author: 'Houda B.',   rating: 4, date: '2025-02-10', comment: 'Légères et confortables, parfaites pour toute la journée.' },
  ],
  7: [
    { id: 1, author: 'Imane R.',   rating: 5, date: '2025-03-09', comment: 'Le style cat eye est absolument parfait. Je les adore !' },
    { id: 2, author: 'Zineb A.',   rating: 5, date: '2025-02-25', comment: 'Qualité irréprochable, monture solide et légère.' },
  ],
  8: [
    { id: 1, author: 'Kenza L.',   rating: 5, date: '2025-03-11', comment: 'Un vrai bijou ! La monture dorée est magnifique.' },
  ],
  9: [
    { id: 1, author: 'Sara M.',    rating: 5, date: '2025-03-06', comment: 'Mon fils adore ses lunettes ! Très résistantes aux chocs.' },
    { id: 2, author: 'Amina K.',   rating: 4, date: '2025-02-14', comment: 'Bonne qualité pour enfants, les couleurs sont jolies.' },
  ],
  10: [
    { id: 1, author: 'Yassine T.', rating: 5, date: '2025-03-03', comment: 'Parfaites pour les activités sportives de mon fils.' },
  ],
  11: [
    { id: 1, author: 'Mounia D.',  rating: 4, date: '2025-02-28', comment: 'Très pratiques pour l\'école, confortables toute la journée.' },
    { id: 2, author: 'Karima B.',  rating: 5, date: '2025-02-05', comment: 'Excellente qualité, ma fille les porte tous les jours.' },
  ],
  12: [
    { id: 1, author: 'Sanae R.',   rating: 5, date: '2025-03-13', comment: 'Les enfants adorent les couleurs ! Très amusantes.' },
  ],
};

// Compute average rating
export function getAverageRating(reviews) {
  if (!reviews || reviews.length === 0) return 0;
  return reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
}

export default INITIAL_REVIEWS;
