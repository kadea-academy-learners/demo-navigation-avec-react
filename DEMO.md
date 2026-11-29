# Déroulé de la démo (≈ 60 min)

Chaque étape suit une slide de l'atelier du J1. Après chaque étape : sauvegarder, montrer le résultat
dans le navigateur, puis faire un commit (`git commit -m "étape N : …"`) pour que les apprenants
retrouvent la progression dans l'historique.

## 0. Montrer le problème (5 min)
`npm run dev`, puis cliquer sur « Voir le détail » d'une carte. Ouvrir l'onglet **Réseau**, filtré sur
**Doc** : un nouveau document est chargé, la page clignote et on revient à l'accueil. Choisir
« Grillades », taper « poulet », recharger : le filtre est perdu. C'est ce que le routage va corriger.

## 1. `main.jsx` — BrowserRouter (3 min)
```jsx
import { BrowserRouter } from "react-router";
// …
<StrictMode>
  <BrowserRouter>
    <App />
  </BrowserRouter>
</StrictMode>
```
Vérifier : rien ne change à l'écran, aucune erreur dans la console.

## 2. `App.jsx` — Routes et Route (8 min)
Décommenter les imports, puis :
```jsx
import { Routes, Route } from "react-router";

return (
  <Routes>
    <Route index element={<Accueil />} />
    <Route path="restaurant/:id" element={<DetailRestaurant />} />
    <Route path="reserver" element={<Reserver />} />
    <Route path="merci" element={<Merci />} />
    <Route path="a-propos" element={<APropos />} />
    <Route path="*" element={<PageIntrouvable />} />
  </Routes>
);
```
Dans `PageIntrouvable.jsx` : `<Link to="/" className="bouton">Retour aux restaurants</Link>`.
Vérifier en tapant `/a-propos` puis `/nimporte` dans la barre d'adresse. Faire remarquer que l'en-tête a disparu → étape 3.

## 3. `App.jsx` + `Layout.jsx` — route parente et Outlet (7 min)
```jsx
<Routes>
  <Route element={<Layout />}>
    {/* toutes les routes de l'étape 2 */}
  </Route>
</Routes>
```
Dans `Layout.jsx` : supprimer la prop `children`, importer `Outlet` et écrire `<main className="contenu"><Outlet /></main>`.
Vérifier : en-tête et pied de page sur toutes les pages, y compris la 404.

## 4. `EnTete.jsx` — NavLink et Link (7 min)
```jsx
import { Link, NavLink } from "react-router";

<Link to="/" className="logo">Kin<span>Resto</span></Link>
<NavLink to="/" end>Restaurants</NavLink>
<NavLink to="/reserver">Réserver une table</NavLink>
<NavLink to="/a-propos">À propos</NavLink>
```
Montrer la classe `active` dans l'inspecteur. Retirer `end` un instant : « Restaurants » reste allumé partout.
Onglet Réseau (Doc) : plus aucun document chargé au clic.

## 5. Paramètre d'URL — useParams (10 min)
`CarteRestaurant.jsx` :
```jsx
<Link to={`/restaurant/${id}`} className="lien-detail">Voir le détail →</Link>
```
`DetailRestaurant.jsx` :
```jsx
import { Link, useParams } from "react-router";
const { id } = useParams();          // toujours une chaîne : "3", jamais 3
```
et remplacer le `<a href="/">` de la partie « introuvable » par un `<Link to="/">`.
Vérifier `/restaurant/2` (Le Brasero de la Gombe) et `/restaurant/99` (Restaurant introuvable).
Faire le lien avec les données : les `id` sont des chaînes justement pour ça.

## 6. Naviguer depuis le code — useNavigate (8 min)
`DetailRestaurant.jsx` :
```jsx
const navigate = useNavigate();
function revenir() { navigate(-1); }
```
`Reserver.jsx` : `const navigate = useNavigate();` puis `navigate("/merci");` dans `envoyer`.
`Merci.jsx` : `<Link to="/" className="bouton">Retour aux restaurants</Link>`.
Montrer le piège : `onClick={navigate(-1)}` s'exécute au rendu. Il faut `onClick={() => navigate(-1)}`.

## 7. Garder les filtres dans l'adresse — useSearchParams (10 min)
`Accueil.jsx` : remplacer les deux `useState` :
```jsx
const [searchParams, setSearchParams] = useSearchParams();
const categorie = searchParams.get("categorie") ?? "Tous";
const recherche = searchParams.get("q") ?? "";

function choisirCategorie(nom) {
  const suivants = new URLSearchParams(searchParams);
  if (nom === "Tous") suivants.delete("categorie");
  else suivants.set("categorie", nom);
  setSearchParams(suivants);
}

function changerRecherche(texte) {
  const suivants = new URLSearchParams(searchParams);
  if (texte === "") suivants.delete("q");
  else suivants.set("q", texte);
  setSearchParams(suivants, { replace: true });
}
```
Vérifier : « Grillades » + « grill » donne `/?categorie=Grillades&q=grill`. Ouvrir un détail, « ← Retour » :
le filtre est toujours là. Coller l'adresse dans un nouvel onglet : même liste. Sans `replace: true`,
montrer que chaque lettre crée une entrée dans l'historique.

## Clôture (2 min)
`npm run lint` et `npm run build` sans erreur. Annoncer la pratique du J2 : la même démarche sur Kin Agenda.
En cas de blocage pendant la démo : `git checkout solution -- <fichier>`.
