import EnTete from "./EnTete.jsx";
import PiedDePage from "./PiedDePage.jsx";

// La mise en page commune : en-tête, contenu de la page, pied de page.
// ÉTAPE 3 : remplace {children} par <Outlet />, l'emplacement où React Router
// affiche la page de la route enfant. Le composant n'a alors plus besoin de props.
export default function Layout({ children }) {
  return (
    <div className="page">
      <EnTete />
      <main className="contenu">{children}</main>
      <PiedDePage />
    </div>
  );
}
