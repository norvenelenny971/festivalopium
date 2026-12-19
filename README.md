# Festi'JS — Opivm

## Le binôme

| Prénom NOM | Identifiant Git | Groupe |
|------------|-----------------|--------|
| Lenny NORVENE | norvenelenny971 |        |
| Mohammed TARCHOUNE |  |  |

### Répartition du travail

- **Lenny →**
- **Mohammed →**

## Le festival

- **Thème :** rap rage et trap gothique, univers « opium »
- **En une phrase :** trois jours de concerts et d'ateliers en noir et blanc, du 11 au 13 juin 2027.
- **Mini-jeu :** l'affiche mystère, deviner un vrai artiste rap derrière une photo floutée

## Lancer le projet

Ouvrir `index.html` avec Live Server dans VS Code.

## Arborescence

```
index.html             accueil et affiche par jour
programmation.html     cartes, filtres, recherche, tri, tirage au sort
jeu.html               mini-jeu : l'affiche mystère
a-propos.html          présentation, scènes, infos pratiques
css/                   style commun, programmation, jeu
data/evenements.js     les scènes et les événements
data/artistes.js       les artistes du mini-jeu
js/Scene.js            classe Scene (un événement a une scène)
js/Evenement.js        classe parente
js/Concert.js          hérite de Evenement
js/Atelier.js          hérite de Evenement
js/Artiste.js          classe Artiste, pour le mini-jeu
js/main.js             accueil
js/programmation.js    filtres, recherche, tri, tirage au sort
js/jeu.js              mini-jeu
assets/                images et polices
```

## Journal de bord

| Séance | Ce qu'on a repris dans le site | Ce qui a bloqué |
|--------|--------------------------------|-----------------|
| 2 | Mise en page mobile first, en-tête et page d'accueil | Le grand titre débordait sur les petits écrans : taille réglée avec `clamp()` |
| 3 | Données du festival et classe `Evenement` | |
| 4 | Grille des cartes en Grid, barre de filtres en Flexbox | L'image de la tête d'affiche passait sous le texte selon la largeur de l'écran |
| 5 | `Concert` et `Atelier` héritent de `Evenement` | |
| 6 | Classe `Scene` : un événement a une scène | |
| 7 | Cartes générées en JavaScript avec `carte()`, `map` et `join` | Première version avec des modules, trop compliquée : remplacée par de simples `<script>` |
| 8 | Boutons par jour avec `afficher` et `activer` | |
| 10 | Recherche, tri et compteur | Garder le jour, la scène et le mot cherché en même temps : une seule fonction prépare la liste |
| 14 | Tirage au sort et mini-jeu « L'affiche mystère » | La boucle `while` pouvait tourner à l'infini s'il ne restait qu'un événement : condition ajoutée sur `liste.length` |

## Crédits

- Polices : Grenze Gotisch et Archivo, licence SIL Open Font License (textes dans `assets/polices/`)
- Image de foule : générée par un script, libre de droits
- Photos du mini-jeu, recadrées et passées en noir et blanc :
  - Destroy Lonely : Kevin Ryser
  - Travis Scott : IB2 / WENN.com
  - Playboi Carti, Ken Carson, Homixide Gang, Yeat, Trippie Redd, Lil Uzi Vert : auteur à compléter
