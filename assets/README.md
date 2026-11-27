# Guide d'intégration des visuels — Portfolio

Placez vos images dans les dossiers correspondants. Tous les emplacements sont déjà pré-câblés dans le code avec des transitions fluides et une gestion intelligente de secours si un fichier est absent.

---

## 1. Fichiers principaux (`assets/`)

| Fichier | Emplacement | Recommandation |
|---|---|---|
| `logo.png` | Logo centré tout en haut de la page d'accueil (au-dessus de votre nom) | PNG détouré ou JPG fond blanc (`mix-blend-mode: multiply`) |
| `signature.png` | Signature optionnelle en bas de la section principale | PNG détouré ou JPG fond blanc |
| `cv.pdf` | Lien de téléchargement du CV en bas à droite du HUD (`CV ↓`) | Fichier PDF (téléchargé sous le nom `CV-ROUSSET-Mael.pdf`) |

---

## 2. Galerie & Prévisualisations (`assets/gallery/`)

### Prévisualisations flottantes au survol du menu :
- `preview-galerie.jpg` : Image affichée en fondu flottant au survol de « Galerie »
- `preview-projets.jpg` : Image affichée en fondu flottant au survol de « Projets »

*(Si ces fichiers ne sont pas encore présents, le menu fonctionne normalement sans afficher de cadre cassé).*

### Visuels pour la grille 5 colonnes de la Galerie :
Dans `index.html`, remplacez les éléments placeholder par vos images (sans texte) :

```html
<!-- Exemple avec une vraie image -->
<div class="gallery-item">
  <img src="assets/gallery/mon-projet-01.jpg" alt="Création">
</div>
```

---

## 3. Visuels pour les Projets (`index.html`)

Dans la liste des projets, renseignez la miniature dans `data-img` (et `<img src="...">`) puis ajoutez toutes les photos du projet séparées par des virgules dans `data-imgs` :

```html
<article class="project-item"
  data-name="Identité Graphique"
  data-tags="Graphisme · Branding"
  data-year="2024"
  data-logiciels="Illustrator, Photoshop, InDesign"
  data-desc="Description de votre projet..."
  data-img="assets/projets/couverture.jpg"
  data-imgs="assets/projets/couverture.jpg, assets/projets/detail-01.jpg, assets/projets/detail-02.jpg">
```

---

## Arborescence recommandée

```
Site Portfolio 2/
├── index.html
├── style.css
├── script.js
└── assets/
    ├── README.md
    ├── logo.png
    ├── signature.png
    ├── cv.pdf
    └── gallery/
        ├── preview-galerie.jpg
        ├── preview-projets.jpg
        ├── projet-01.jpg
        └── ...
```
