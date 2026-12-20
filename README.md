# Vitality Asso, site web

Site vitrine de l'association Vitality Asso (Villerville, Calvados). Une page programme, une page mentions légales, une 404.

## Stack

| Brique | Choix | Pourquoi |
|---|---|---|
| Générateur | Astro 7, sortie 100 % statique | HTML pur, 0 JS sauf 10 lignes pour masquer les rendez-vous passés |
| Contenu | Markdown + YAML dans `src/content/`, typés par Zod (`src/content.config.ts`) | Un champ mal rempli casse le build au lieu de casser le site |
| Édition | Pages CMS (`.pages.yml`) | Interface web, invitation par e-mail, aucun compte GitHub requis pour l'éditeur |
| Hébergement | GitHub Pages via GitHub Actions | Gratuit, HTTPS, rebuild à chaque modification + chaque lundi |
| Polices | Old Standard TT (titres), Source Serif 4 (texte), auto-hébergées via Fontsource | Aucune requête vers Google Fonts (RGPD) |

Lighthouse local : 100 / 100 / 100 / 100 (perf, accessibilité, bonnes pratiques, SEO).

## Arborescence utile

```
.pages.yml                      # schéma de l'interface d'édition
src/content/infos/association.yml
src/content/activites/*.md
src/content/rendez-vous/*.md
public/images/                  # photos envoyées via le CMS
src/styles/global.css           # toute la charte graphique
```

## Développement

```bash
npm ci
npm run dev      # http://localhost:4321
npm run build    # sortie dans dist/
```

## Hébergement, coûts et propriété

| Poste | Service | Coût |
|---|---|---|
| Hébergement | GitHub Pages (dépôt public) | 0 € — 1 Go de site, 100 Go de trafic/mois ([limites](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)) |
| Interface d'édition | Pages CMS, offre gratuite | 0 € ([pagescms.org](https://pagescms.org/)) |
| Nom de domaine (facultatif) | .fr chez un registrar français | ≈ 10 €/an (vérifier le prix de **renouvellement**) |

Adresse actuelle : https://intelliaflow.github.io/vitality-asso/

**Le site doit appartenir à l'association** : créer un compte GitHub avec une adresse e-mail de l'asso, puis Settings > General > Transfer ownership. Acheter le domaine au nom de l'asso.

## Mise en service

1. Dépôt > Settings > Pages > Source : **GitHub Actions** (fait).
2. Chaque push sur `main` publie le site ; un rebuild automatique a lieu chaque lundi pour retirer les rendez-vous passés.
3. Domaine personnalisé : Settings > Pages > Custom domain, puis enregistrements DNS chez le registrar (A/AAAA vers GitHub Pages, ou CNAME pour `www`). HTTPS automatique. `SITE` et `BASE` sont injectés par `configure-pages`, rien à modifier dans le code.
4. Pages CMS : se connecter sur https://app.pagescms.org avec le compte GitHub propriétaire, ouvrir le dépôt, puis **Collaborators > Invite collaborator** (e-mail du président et d'un suppléant).
5. Faire une première modification d'essai avec `GUIDE-MISE-A-JOUR.md`.

## Contenus éditables

| Rubrique CMS | Fichier(s) | Champs notables |
|---|---|---|
| Infos de l'association | `src/content/infos/association.yml` | présentation, saison, téléphone, WhatsApp, cotisation, lieux, IBAN, galerie |
| Activités | `src/content/activites/*.md` | horaire, lieu, tarif, photo ou illustration, publié |
| Rendez-vous | `src/content/rendez-vous/*.md` | date, heure, lieu, affiche, annulé, publié |

Un champ vide masque l'élément correspondant. Le schéma Zod (`src/content.config.ts`) bloque la publication si un champ obligatoire manque : l'ancienne version reste en ligne.

## Choix assumés

- Pas de formulaire de contact : pas de backend, pas de spam, pas de données personnelles stockées. Lien `mailto:` dès qu'un e-mail est renseigné.
- Pas de carte embarquée : lien OpenStreetMap (zéro traceur, zéro poids).
- Pas de page « activités de Villerville » : lien vers l'agenda officiel inDeauville à la place (pas de double saisie).
- Pas d'intégration du flux Instagram : l'API Meta exige un compte pro + jeton qui expire, et injecte des traceurs. Lien simple.
- Photos servies depuis `public/` (pas d'optimisation Astro) car c'est ce que Pages CMS sait écrire simplement. Demander des JPEG < 500 Ko (voir guide).
- Une impression de la page (Ctrl+P) donne un programme propre pour le panneau de la mairie.

## À compléter avec l'association

- Horaires, tarifs et intervenants de chaque activité (affichés « Horaires sur demande » tant que vides).
- E-mail et/ou téléphone de contact.
- Nom du ou de la responsable de la publication (mentions légales).
- Adresse précise de la Salle des maquettes et de l'esplanade du Club Nautique.
- Montant de la cotisation.
- 3 à 5 photos (activités, lieux) dont l'asso détient les droits.
