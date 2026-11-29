import { formaterPrix } from "../data/restaurants.js";

// ÉTAPE 5 : remplace le <a href> par un <Link to>, vers /restaurant/ suivi de l'id.
export default function CarteRestaurant({ restaurant }) {
  const { id, titre, categorie, jour, heure, lieu, prix, tags } = restaurant;
  return (
    <article className="carte">
      <span className="categorie">{categorie}</span>
      <h3>{titre}</h3>
      <p className="infos">
        {jour} · {heure} · {lieu}
      </p>
      <p className="prix">{formaterPrix(prix)}</p>
      <ul className="tags">
        {tags.map((tag) => (
          <li key={tag} className="tag">
            {tag}
          </li>
        ))}
      </ul>
      <a href={`/restaurant/${id}`} className="lien-detail">
        Voir le détail →
      </a>
    </article>
  );
}
