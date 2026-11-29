import { formaterPrix, trouverRestaurant } from "../data/restaurants.js";

export default function DetailRestaurant() {
  // ÉTAPE 5 : récupère l'id de l'adresse avec useParams, au lieu de cette valeur écrite à la main.
  const id = "1";
  const restaurant = trouverRestaurant(id);

  // ÉTAPE 6 : branche ce bouton sur useNavigate pour revenir à la page précédente.
  function revenir() {}

  if (!restaurant) {
    return (
      <section className="detail">
        <h1>Restaurant introuvable</h1>
        <p>Aucun restaurant ne porte le numéro « {id} ».</p>
        {/* ÉTAPE 5 : remplace ce <a href> par un <Link to>. */}
        <a href="/" className="bouton">
          Retour aux restaurants
        </a>
      </section>
    );
  }

  const { titre, categorie, jour, heure, lieu, prix, description, tags } = restaurant;
  return (
    <section className="detail">
      <button type="button" className="bouton bouton-secondaire" onClick={revenir}>
        ← Retour
      </button>
      <p className="categorie">{categorie}</p>
      <h1>{titre}</h1>
      <p className="infos">
        {jour} · {heure} · {lieu}
      </p>
      <p className="prix">{formaterPrix(prix)}</p>
      <p>{description}</p>
      <ul className="tags">
        {tags.map((tag) => (
          <li key={tag} className="tag">
            {tag}
          </li>
        ))}
      </ul>
    </section>
  );
}
