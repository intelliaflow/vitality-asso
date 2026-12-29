# Vitality Asso, site web

Site vitrine de l'association Vitality Asso (Villerville, Calvados). Une page programme, une page mentions légales, une 404.

## Documentation

| Document | Pour qui |
|---|---|
| [docs/dossier-presentation.md](docs/dossier-presentation.md) | Bureau de l'association : contenu, hébergement, coûts, décisions, mise en service |
| [docs/guide-administrateur.md](docs/guide-administrateur.md) | Président (administrateur) : tout le contenu, activités, invitations, historique |
| [docs/guide-responsable-activite.md](docs/guide-responsable-activite.md) | Responsables d'activité : gérer les rendez-vous de leur activité |
| [docs/bascule-hebergement.md](docs/bascule-hebergement.md) | Mise en service sur le domaine de l'association (Cloudflare, dépôt privé) |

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
src/content/rendez-vous/<activité>/*.md
public/images/                  # photos envoyées via le CMS
src/styles/global.css           # toute la charte graphique
```

## Développement

```bash
npm ci
npm run mer      # facultatif : prévisions marée/météo dans public/mer.json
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
2. Chaque push sur `main` publie le site ; un rebuild automatique a lieu chaque jour pour retirer les rendez-vous passés.
3. Domaine personnalisé : Settings > Pages > Custom domain, puis enregistrements DNS chez le registrar (A/AAAA vers GitHub Pages, ou CNAME pour `www`). HTTPS automatique. `SITE` et `BASE` sont injectés par `configure-pages`, rien à modifier dans le code.
4. Pages CMS : se connecter sur https://app.pagescms.org avec le compte GitHub propriétaire, ouvrir le dépôt, puis **Collaborators > Invite collaborator** (e-mail du président et d'un suppléant).
5. Faire une première modification d'essai avec le guide [`docs/guide-administrateur.md`](docs/guide-administrateur.md).

## Contenus éditables

| Rubrique CMS | Fichier(s) | Champs notables |
|---|---|---|
| Infos de l'association | `src/content/infos/association.yml` | présentation, saison, téléphone, WhatsApp, cotisation, lieux, IBAN, galerie |
| Activités | `src/content/activites/*.md` | horaire, lieu, tarif, photo ou illustration, publié |
| Agenda (une rubrique par activité) | `src/content/rendez-vous/<activité>/*.md` | date, heure, lieu, affiche, annulé, publié |

Un champ vide masque l'élément correspondant. Le schéma Zod (`src/content.config.ts`) bloque la publication si un champ obligatoire manque : l'ancienne version reste en ligne.

## Choix assumés

- Pas de formulaire de contact : pas de backend, pas de spam, pas de données personnelles stockées. Lien `mailto:` dès qu'un e-mail est renseigné.
- Pas de carte : les lieux sont donnés par leur adresse (zéro traceur, zéro poids).
- Pas de page « activités de Villerville » : lien vers l'agenda officiel inDeauville à la place (pas de double saisie).
- Pas d'intégration du flux Instagram : l'API Meta exige un compte pro + jeton qui expire, et injecte des traceurs. Lien simple.
- Photos servies depuis `public/` (pas d'optimisation Astro) car c'est ce que Pages CMS sait écrire simplement. Demander des JPEG < 500 Ko (voir guide).
- Une impression de la page (Ctrl+P) donne un programme propre pour le panneau de la mairie.

## Rubrique « La mer à Villerville »

- `scripts/mer.mjs` interroge Open-Meteo (prévisions météo + modèle marin `sea_level_height_msl`) au moment du build et écrit `public/mer.json` (non versionné). Les visiteurs ne contactent jamais Open-Meteo : pas de donnée transmise à un tiers.
- Le workflow tourne **chaque jour à 4 h 15 UTC** : la page contient toujours 7 jours de prévisions, donc le tableau reste juste même si un build saute.
- Si l'API échoue, le build passe quand même et la rubrique est masquée (ainsi que son entrée de menu). Idem si le fichier a plus de 7 jours.
- Horaires : basse mer à ±15 min des tables publiées ; la pleine mer est donnée en **plage horaire** (tenue du plein de l'estuaire de la Seine, le modèle à ~8 km ne la situe pas plus finement).
- Coefficient : marnage à Brest ÷ 5,80 m × 100 (définition SHOM : 100 = 6,10 m ; diviseur recalé sur les coefficients publiés de décembre 2026, écart ≤ 3–5 points). Affiché comme estimation.
- Licence : API gratuite Open-Meteo, usage non commercial (site associatif sans pub ni abonnement), attribution CC BY 4.0 présente sous le tableau.
- **Point d'attention GitHub** : sur un dépôt public, les tâches planifiées sont suspendues après 60 jours sans commit. Une modification de contenu par l'éditeur suffit à les maintenir ; sinon, relancer « Publier le site » depuis l'onglet Actions.

## À compléter avec l'association

- Horaires, tarifs et intervenants de chaque activité (affichés « Horaires sur demande » tant que vides).
- E-mail et/ou téléphone de contact.
- Nom du ou de la responsable de la publication (mentions légales).
- Adresse précise de la Salle des maquettes et de l'esplanade du Club Nautique.
- Montant de la cotisation.
- 3 à 5 photos (activités, lieux) dont l'asso détient les droits.
