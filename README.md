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

## Mise en ligne (une seule fois)

1. Créer un dépôt GitHub (ex. `vitality-asso`) et y pousser ce dossier sur la branche `main`.
2. Dépôt > Settings > Pages > Source : **GitHub Actions**.
3. Le workflow `.github/workflows/deploy.yml` publie à chaque push sur `main`.
4. Domaine personnalisé (recommandé, ex. `vitality-asso.fr`, ~10 €/an) : Settings > Pages > Custom domain, puis enregistrements DNS chez le registrar. `SITE` et `BASE` sont injectés automatiquement par `configure-pages`.
5. Brancher Pages CMS : se connecter sur https://app.pagescms.org avec le compte GitHub propriétaire, installer l'app GitHub sur le dépôt, ouvrir le projet, puis **Collaborators > Invite collaborator** avec l'e-mail du président.

## Choix assumés

- Pas de formulaire de contact : pas de backend, pas de spam, pas de données personnelles stockées. Lien `mailto:` dès qu'un e-mail est renseigné.
- Pas de carte embarquée : lien OpenStreetMap (zéro traceur, zéro poids).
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
