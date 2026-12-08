# CARN — Frontend

Plateforme web du Centre d’Alliance de Réveil des Nations (CARN).
React + Vite, Material UI, MUI X Charts, React Router. Données fictives uniquement.

Le cahier des charges (V4.1) et les maquettes HTML sont dans `cahier-des-charges/`.

## Installation et lancement

```bash
npm install
npm run dev
```

Ouvrir ensuite l’adresse affichée par Vite (par défaut http://localhost:5173).

| Adresse | Contenu |
|---|---|
| `/` | Page d’accueil publique |
| `/a-propos` | Vision, mission, histoire, valeurs, pasteur, départements |
| `/programmes` | Cultes et événements, en liste ou en calendrier (`?ev=<id>` ouvre la fiche) |
| `/mediatheque`, `/mediatheque/:id` | Prédications audio et vidéo, filtres, lecteur de démonstration |
| `/librairie`, `/librairie/:id` | Catalogue de livres, fiche livre |
| `/librairie/panier` | Panier et commande (paiement simulé) |
| `/contact` | Coordonnées, formulaire, carte |
| `/espace-fidele/connexion` | Connexion à l’espace fidèle |
| `/espace-fidele` | Tableau de bord fidèle, avec `profil`, `annonces`, `notifications`, `prieres` |
| `/admin` | Tableau de bord d’administration |

Les modules d’administration autres que le tableau de bord affichent une page provisoire.

### Compte de démonstration (espace fidèle)

- E-mail : `fidele@carn.example`
- Mot de passe : `carn2026`

La connexion, le profil, les notifications, les demandes de prière et le panier sont simulés et gardés dans le navigateur (localStorage). Le bouton « Réinitialiser les données de démonstration » de la page Profil remet l’espace fidèle à zéro. Aucun paiement réel n’est effectué.

Autres commandes :

```bash
npm run build    # version de production dans dist/
npm run preview  # servir la version de production
npm run lint     # vérification du code
```

## Couleurs

Le projet utilise la palette « Bleu Roi » (couleur principale `#4169E1`, nuances de `#0F1DB0` à `#C4D2F9`). Elle remplace la palette verte du cahier des charges. Elle est définie une seule fois dans `src/theme/palettes.js` : pour changer les couleurs, modifier ce fichier.

## Structure

```
src/
  theme/         palette CARN et thème MUI
  layouts/       PublicLayout (en-tête, pied de page), AdminLayout et MemberLayout (barre latérale, barre supérieure), menus
  context/       panier (CartProvider) et espace fidèle simulé (MemberProvider)
  components/    logo, illustrations, versets, lecteur, cartes livre et média, tableau de bord
  pages/public/  accueil, à propos, programmes, médiathèque, librairie, panier, contact
  pages/member/  connexion, tableau de bord, profil (QR code), annonces, notifications, prières
  pages/admin/   tableau de bord et pages provisoires (phase 4)
  data/          données fictives
```

Les photos de `public/images/` sont des photos libres de droits (licence Unsplash, voir `public/images/CREDITS.md`). Pour les remplacer par celles de l’église, garder les mêmes noms de fichiers ou modifier `src/data/images.js`. Les versets qui défilent sont dans `src/data/verses.js`.

Les animations (apparition au défilement, compteurs, diaporama, versets) sont désactivées automatiquement si l’utilisateur a demandé de réduire les animations dans son système.

La carte de la page Contact utilise OpenStreetMap (aucune clé d’API). Sa position se règle dans `church.location` de `src/data/public.js`.

Les données de `src/data/public.js` (adresse, téléphone, pasteur…) sont fictives et doivent être remplacées par les informations fournies par l’église.
