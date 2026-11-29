# Kin Resto — démo du J1 : le routage avec React Router

Application de démonstration de l'atelier du J1 (Module 8). Tout est prêt : les données, le style,
les composants et les pages. Il ne manque que le **routage**. Les commentaires `ÉTAPE` dans le code
montrent où intervenir, dans le même ordre que les slides.

- Branche `main` : l'état de départ, à utiliser pendant la démo.
- Branche `solution` : le résultat attendu à la fin de la démo.

## Lancer le projet

```bash
node -v          # 22.22 ou plus
npm install
npm run dev      # http://localhost:5173
```

`react-router` (version 8) est déjà installé : tout s'importe depuis `"react-router"`, jamais depuis `"react-router-dom"`.

## Les routes à obtenir

| Adresse | Page |
|---|---|
| `/` | `Accueil` |
| `/restaurant/:id` | `DetailRestaurant` |
| `/reserver` | `Reserver` |
| `/merci` | `Merci` |
| `/a-propos` | `APropos` |
| toute autre adresse | `PageIntrouvable` |

Le déroulé détaillé de la démo est dans [`DEMO.md`](DEMO.md).
