let stands = [
  { id: 1, nom: "Boutique Figurine", type: "boutique", desc: "Vente de figurines tout droit importées du japon !" },
  { id: 2, nom: "Ramen de Wish", type: "restauration", desc: "Ramen fait avec le coeur !" },
  { id: 3, nom: "Atelier Manga", type: "artiste", desc: "Démos de dessin en direct et cours d'encrage." },
  { id: 4, nom: "Scène Principale", type: "evenement", desc: "Concours de cosplay et tournois esport tout le week-end !" }
];

let boutiques = [
  { idstand: 1, id: 1, nbArticles: 150 }
];

let restaurants = [
  { idstand: 2, id: 1, nbProduits: 12, allergenes: "/images/allergenes-ramen.png" }
];

let artistes = [
  { idstand: 3, id: 1, specialite: "Illustration Manga", activites: "Démos live, cours de dessin, dédicaces" }
];

let evenements = [
  { idstand: 4, id: 1, categorie: "Cosplay & Esport", emploiDuTemps: "10h00 - Tournoi Smash Bros | 14h00 - Concours Cosplay | 17h00 - Finale Esport" }
];

const typesArticles = [
  { id: 1, name: "Figurine" },
  { id: 2, name: "Accessoire Cosplay" },
  { id: 3, name: "Goodies" }
];

const articles = [
  {
    id: 1,
    name: "Figurine Luffy 1/7",
    description: "Figurine collector importée du Japon, 22 cm.",
    price: 149.99,
    stock: 5,
    prestataireId: 1,
    categoryId: 1,
    rentable: false,
    reservable: true
  },
  {
    id: 2,
    name: "Figurine Maomao",
    description: "Figurine PVC issue des Carnets de l'Apothicaire.",
    price: 39.90,
    stock: 18,
    prestataireId: 1,
    categoryId: 1,
    rentable: false,
    reservable: true
  },
  {
    id: 3,
    name: "Nendoroid Frieren",
    description: "Figurine articulée avec accessoires et visages interchangeables.",
    price: 64.50,
    stock: 10,
    prestataireId: 1,
    categoryId: 1,
    rentable: true,
    reservable: true
  }
];

const reservationsArticles = [];

export {
  stands,
  boutiques,
  restaurants,
  artistes,
  evenements,
  typesArticles,
  articles,
  reservationsArticles
};