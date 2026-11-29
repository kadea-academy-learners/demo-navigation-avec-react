import { useState } from "react";
import { restaurants } from "../data/restaurants.js";

// Le formulaire est prêt : ce sont des champs contrôlés, comme au module 7.
export default function Reserver() {
  const [nom, setNom] = useState("");
  const [restaurant, setRestaurant] = useState(restaurants[0].titre);
  const [personnes, setPersonnes] = useState("2");

  const incomplet = nom.trim() === "" || Number(personnes) < 1;

  function envoyer(e) {
    e.preventDefault();
    // ÉTAPE 6 : après l'envoi, redirige vers la page /merci avec useNavigate.
  }

  return (
    <>
      <h1>Réserver une table</h1>
      <form className="formulaire" onSubmit={envoyer}>
        <label>
          Ton nom
          <input value={nom} onChange={(e) => setNom(e.target.value)} />
        </label>
        <label>
          Restaurant
          <select value={restaurant} onChange={(e) => setRestaurant(e.target.value)}>
            {restaurants.map((r) => (
              <option key={r.id}>{r.titre}</option>
            ))}
          </select>
        </label>
        <label>
          Nombre de personnes
          <input type="number" min="1" value={personnes} onChange={(e) => setPersonnes(e.target.value)} />
        </label>
        <button className="bouton" disabled={incomplet}>
          Confirmer la réservation
        </button>
      </form>
    </>
  );
}
