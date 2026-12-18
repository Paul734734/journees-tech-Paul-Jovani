# Journées Tech ISTILE

Auteur : Paul Jovani

## Lancer le projet

    npm install
    npm run dev
    npm run build

## Arbre des composants

    App
    ├── Header
    │   └── Menu
    ├── main
    │   ├── Accueil
    │   ├── ChiffresCles
    │   ├── Programme
    │   ├── ActiviteALaUne
    │   ├── Inscription
    │   └── InfosPratiques
    └── Footer

## Erreurs corrigées (partie D)

1. Le nom de la fonction `infos_pratiques` n'est pas en PascalCase : renommée `InfosPratiques`.
2. Le composant n'était pas exporté : ajout de `export default`.
3. Le JSX retournait plusieurs éléments sans parent : regroupés dans une balise `section`.
4. L'attribut `class` n'existe pas en JSX : remplacé par `className`.
5. La balise `img` n'était pas fermée : ajout de la fermeture automatique `/>`.
6. L'image n'avait pas d'attribut `alt` : ajout d'un texte alternatif, avec `width` et `height`.
7. L'attribut `for` du label n'existe pas en JSX : remplacé par `htmlFor`.
8. La balise `input` n'était pas fermée : ajout de la fermeture automatique `/>`.
9. Le fichier `/favicon.svg` n'existait pas : ajout dans le dossier `public`.
