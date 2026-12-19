# Site vitrine de Louise Bouniol

Site statique construit avec Astro et servi par nginx.

## Lancer

```
docker compose up -d --build
```

Le site répond sur http://localhost:8090. Pour changer le port ou indiquer l'adresse publique, copier `.env.example` en `.env`.

## Publier sur GitHub Pages

1. Créer un dépôt sur GitHub et y pousser la branche `main`.
2. Dans le dépôt, ouvrir **Settings > Pages** et choisir **GitHub Actions** comme source.
3. Chaque `git push` sur `main` reconstruit et publie le site. Pour le premier envoi, relancer au besoin le déploiement depuis l'onglet **Actions**.

L'adresse est détectée automatiquement, que le site soit servi sous `/nom-du-depot/` ou sur un domaine personnalisé. Pour écrire un lien interne dans le code, passer par `lien('/chemin/')`.

## Modifier

En local, relancer `docker compose up -d --build` après chaque modification.

- **Ajouter un projet** : déposer les images dans `src/assets/projets/` et l'étiquette de la boîte (format 220 × 300) dans `src/assets/boites/`, puis copier un fichier de `src/content/projets/` et l'adapter. Le nom du fichier devient l'adresse de la page.
- **Description d'un projet** : le texte sous les `---` de son fichier dans `src/content/projets/`. Il s'affiche à côté de la boîte sur l'accueil et en haut de la page du projet.
- **Ordre des projets** : champ `ordre`.
- **Couverture** : premier élément de `visuels`.
- **Vidéos** : fichier MP4 dans `public/videos/`, avec une image fixe dans `image`.
- **E-mail et lien Behance** : `src/site.ts`.
- **Texte d'accueil et À propos** : `src/pages/index.astro`.
