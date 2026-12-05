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
| `/admin` | Tableau de bord d’administration |

Les autres pages publiques et les modules d’administration affichent une page provisoire.

Autres commandes :

```bash
npm run build    # version de production dans dist/
npm run preview  # servir la version de production
npm run lint     # vérification du code
```

## Couleurs

Le projet utilise la palette verte du cahier des charges. Elle est définie une seule fois dans `src/theme/palettes.js` et ne doit pas être modifiée.

## Structure

```
src/
  theme/         palette CARN et thème MUI
  layouts/       PublicLayout (en-tête, pied de page), AdminLayout (barre latérale, barre supérieure), menus
  components/    logo, illustrations, cartes du tableau de bord
  pages/public/  page d’accueil et pages provisoires (phase 2)
  pages/admin/   tableau de bord et pages provisoires (phase 4)
  data/          données fictives
```

Les photos de `public/images/` sont des photos libres de droits (licence Unsplash, voir `public/images/CREDITS.md`). Pour les remplacer par celles de l’église, garder les mêmes noms de fichiers ou modifier `src/data/images.js`. Les versets qui défilent sont dans `src/data/verses.js`.

Les animations (apparition au défilement, compteurs, diaporama, versets) sont désactivées automatiquement si l’utilisateur a demandé de réduire les animations dans son système.

La carte de la page Contact utilise OpenStreetMap (aucune clé d’API). Sa position se règle dans `church.location` de `src/data/public.js`.

Les données de `src/data/public.js` (adresse, téléphone, pasteur…) sont fictives et doivent être remplacées par les informations fournies par l’église.
