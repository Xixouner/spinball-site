# Site web de Spinball

Page statique (HTML/CSS/JS, aucune dépendance, aucun tracker) prête pour GitHub Pages.
Ouvrir `site/index.html` suffit pour la voir en local.

## Principe : aucune image

La page est **entièrement typographique** : pas une seule `<img>`, aucun `background-image`.
Tout passe par la typographie, les filets, les chiffres et des aplats de couleur. C'est un choix
assumé : plus rapide, plus lisible, et ça ne vieillit pas. Le kit de presse (archive) garde les
captures pour ceux qui en ont besoin.

## Contenu

- accroche « You are the ball. » + capture du plateau ;
- trois piliers (physique, équipement, coût des pouvoirs) ;
- les trois tables et leurs noms anglais ;
- la citation d'Alma et la portée réelle (une démo, un boss, une fin) ;
- l'éditeur de tables ;
- la section « Play the demo » avec les deux boutons ;
- les chiffres (1 h de jeu, 4 tables, 312 tests, 0 €) et l'équipe.

## En ligne

- Site : <https://xixouner.github.io/spinball-site/>
- Démo Windows (release) : <https://github.com/Xixouner/spinball-site/releases/latest>
- Mise à jour : `tools/deploy-site.sh` (site seul) ou `tools/publish-demo.sh` (site + démo WebGL)

## Ce qu'il reste à brancher

- `site/demo/` : le build WebGL (le bouton « Open the browser demo » le détecte tout seul,
  sinon il affiche un message honnête) ;
- le lien de téléchargement Windows dans la section « Play the demo ».

## GitHub Pages : ce qui bloque aujourd'hui

Le dépôt `Veetel/Spinball` est **privé**, et GitHub Pages sur un dépôt privé demande un plan
payant. Vérifié sur ce compte : `has_pages: false`.

Deux solutions, toutes les deux gratuites :

### A. Dépôt public dédié (le plus simple)

```bash
# 1. créer un dépôt public (nom au choix)
gh repo create Veetel/spinball-site --public --description "Spinball — landing page"

# 2. pousser uniquement le dossier site/
cd site && git init -b main && git add -A \
  && git commit -m "feat: landing page" \
  && git remote add origin https://github.com/Veetel/spinball-site.git \
  && git push -u origin main

# 3. activer Pages depuis la branche main
gh api -X POST repos/Veetel/spinball-site/pages \
  -f source[branch]=main -f source[path]=/
```

URL : `https://veetel.github.io/spinball-site/`

### B. Workflow GitHub Actions dans un dépôt public

Le fichier `.github/workflows/pages.yml` à ajouter dans le dépôt du site :

```yaml
name: Deploy site
on:
  push:
    branches: [main]
permissions:
  contents: read
  pages: write
  id-token: write
jobs:
  deploy:
    runs-on: ubuntu-latest
    environment: github-pages
    steps:
      - uses: actions/checkout@v4
      - uses: actions/configure-pages@v5
      - uses: actions/upload-pages-artifact@v3
        with:
          path: .
      - uses: actions/deploy-pages@v4
```

## Vérifier la page avant de publier

```bash
python3 -m http.server 8081 --directory site   # http://127.0.0.1:8081
```
