# CapKing Pedal Restoration

**Auteur :** Samuel Lortie (TP1)

## Installation et démarrage

Prérequis : Node.js installé.

```bash
# Installer les dépendances
npm install

# Démarrer l'application 
npm run dev
```

## Les composants

Tous les composants sont dans `src/components/`.

| Composant | Rôle |
| --- | --- |
| `App` (`src/App.jsx`) | Assemble la page et fournit les données des 6 pédales. |
| `Header` | Affiche le nom du site. |
| `Content` | Structure la zone principale : le titre, la phrase de présentation et la grille de cartes reçue dans `children`. |
| `Product` | Affiche une carte (image, titre, description, prix) à partir des props reçues. |
| `Footer` | Affiche le nom du site, l'auteur et l'année. |

## Où trouver les notions demandées

- **Exemple de props** : le composant `Product` (`src/components/Product.jsx`) reçoit `image`, `alt`, `title`, `description` et `price`. Il est utilisé 6 fois dans `src/App.jsx` avec des valeurs différentes.

- **Exemple de `children`** : dans `src/App.jsx`, les six `<Product />` sont placés entre `<Content>` et `</Content>`. Le composant `Content` (`src/components/Content.jsx`) les affiche avec `{children}`.

- **CSS global** : `src/assets/styles/index.scss`, qui charge `_variables.scss` (couleurs, polices, espacements) et `_base.scss` (styles de base). Il est importé dans `src/main.jsx`.

- **CSS Modules** : les fichiers `.module.scss` à côté des composants dans `src/assets/components`

## Ressources externes et aides utilisées

- **Polices** : Inter et Oswald depuis Google Fonts
- **Images des pédales** : site officiel de Dunlop,Boss electro-harmonix
- **Icônes** : svgrepo.com
