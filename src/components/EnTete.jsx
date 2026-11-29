// ÉTAPE 4 : remplace chaque <a href> par un <NavLink to>.
// NavLink ajoute la classe "active" au lien de la page affichée (le style est déjà prêt dans index.css).
// Attention au lien "/" : sans la prop end, il reste actif sur toutes les pages.
export default function EnTete() {
  return (
    <header className="entete">
      <div className="entete-interieur">
        <a href="/" className="logo">
          Kin<span>Resto</span>
        </a>
        <nav className="nav" aria-label="Navigation principale">
          <a href="/">Restaurants</a>
          <a href="/reserver">Réserver une table</a>
          <a href="/a-propos">À propos</a>
        </nav>
      </div>
    </header>
  );
}
