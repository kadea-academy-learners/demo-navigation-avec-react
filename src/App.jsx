import Layout from "./components/Layout.jsx";
import Accueil from "./pages/Accueil.jsx";
// Ces pages sont prêtes. Tu les utiliseras dans tes routes.
// import DetailRestaurant from "./pages/DetailRestaurant.jsx";
// import Reserver from "./pages/Reserver.jsx";
// import Merci from "./pages/Merci.jsx";
// import APropos from "./pages/APropos.jsx";
// import PageIntrouvable from "./pages/PageIntrouvable.jsx";

export default function App() {
  // ÉTAPE 2 : remplace ce retour par <Routes> et une <Route> par page.
  // ÉTAPE 3 : fais de <Layout /> une route parente qui entoure toutes les pages.
  return (
    <Layout>
      <Accueil />
    </Layout>
  );
}
