import { useState } from "react";
import Filtres from "../components/Filtres.jsx";
import CarteRestaurant from "../components/CarteRestaurant.jsx";
import { restaurants, filtrerRestaurants } from "../data/restaurants.js";

export default function Accueil() {
  // ÉTAPE 7 : ces deux valeurs sont dans l'état, donc elles disparaissent quand on change de page
  // et elles ne sont pas dans l'adresse. Remplace-les par des paramètres de recherche :
  // /?categorie=Grillades&q=poulet, lus et écrits avec useSearchParams.
  const [categorie, setCategorie] = useState("Tous");
  const [recherche, setRecherche] = useState("");

  const visibles = filtrerRestaurants(restaurants, categorie, recherche);

  return (
    <>
      <h1>Où manger à Kinshasa ?</h1>
      <Filtres
        categorie={categorie}
        recherche={recherche}
        onChoisirCategorie={setCategorie}
        onChangerRecherche={setRecherche}
      />
      {visibles.length === 0 ? (
        <p className="vide">Aucun restaurant ne correspond à ta recherche.</p>
      ) : (
        <ul className="grille">
          {visibles.map((restaurant) => (
            <li key={restaurant.id}>
              <CarteRestaurant restaurant={restaurant} />
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
