// Les données de Kin Resto.
// Les id sont des chaînes ("1", "2"…) : c'est aussi le type que renvoie useParams.

export const categories = ["Tous", "Congolais", "Grillades", "Fast-food", "Végétarien"];

export const restaurants = [
  {
    id: "1",
    titre: "Chez Maman Colonel",
    categorie: "Congolais",
    jour: "Lun–Sam",
    heure: "11h–22h",
    lieu: "Bandalungwa",
    prix: 15000,
    description: "La cuisine de maman : liboke de poisson, pondu, fufu et makemba, servis généreusement.",
    tags: ["Liboke", "Familial"],
  },
  {
    id: "2",
    titre: "Le Brasero de la Gombe",
    categorie: "Grillades",
    jour: "Mar–Dim",
    heure: "17h–00h",
    lieu: "Gombe",
    prix: 25000,
    description: "Poulet mayo, chèvre et poisson braisés sur une terrasse animée, avec chikwangue et piment.",
    tags: ["Poulet braisé", "Terrasse"],
  },
  {
    id: "3",
    titre: "Kin Burger",
    categorie: "Fast-food",
    jour: "Tous les jours",
    heure: "10h–23h",
    lieu: "Lingwala",
    prix: 9000,
    description: "Burgers, frites de manioc et jus de gingembre maison, à emporter ou sur place.",
    tags: ["Rapide", "À emporter"],
  },
  {
    id: "4",
    titre: "Le Jardin de Ngaliema",
    categorie: "Végétarien",
    jour: "Mar–Sam",
    heure: "12h–21h",
    lieu: "Ngaliema",
    prix: 18000,
    description: "Une cuisine sans viande autour des légumes locaux : feuilles de manioc, haricots, avocats.",
    tags: ["Bio", "Calme"],
  },
  {
    id: "5",
    titre: "Mwambe House",
    categorie: "Congolais",
    jour: "Tous les jours",
    heure: "11h–23h",
    lieu: "Limete",
    prix: 20000,
    description: "Le poulet à la moambe, spécialité de la maison, et les grands plats de fête du dimanche.",
    tags: ["Moambe", "Groupe"],
  },
  {
    id: "6",
    titre: "Grill du Fleuve",
    categorie: "Grillades",
    jour: "Jeu–Dim",
    heure: "18h–01h",
    lieu: "Kintambo",
    prix: 30000,
    description: "Capitaine et tilapia grillés face au fleuve Congo, avec un orchestre le samedi soir.",
    tags: ["Poisson", "Musique live"],
  },
];

// Renvoie le restaurant dont l'id est donné, ou undefined s'il n'existe pas.
export function trouverRestaurant(id) {
  return restaurants.find((restaurant) => restaurant.id === id);
}

// Renvoie les restaurants de la catégorie choisie dont le nom contient la recherche.
export function filtrerRestaurants(liste, categorie, recherche) {
  const texte = recherche.trim().toLowerCase();
  return liste.filter((restaurant) => {
    const bonneCategorie = categorie === "Tous" || restaurant.categorie === categorie;
    const bonNom = restaurant.titre.toLowerCase().includes(texte);
    return bonneCategorie && bonNom;
  });
}

// 15000 → "Environ 15 000 FC par personne".
export function formaterPrix(prix) {
  return `Environ ${prix.toLocaleString("fr-FR")} FC par personne`;
}
