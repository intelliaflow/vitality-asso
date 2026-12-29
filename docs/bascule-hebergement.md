# Passer le site sur le nom de domaine de l'association

Checklist pour Anis. Les libellés des menus Cloudflare peuvent varier légèrement selon la langue choisie. Durée : environ 1 h de manipulations, plus l'attente de la mise en service du domaine (de quelques minutes à quelques heures).

## Ce qu'on met en place

| Élément | Choix | Coût |
| --- | --- | --- |
| Nom de domaine | `.fr` au nom de l'association, chez OVHcloud (bureau d'enregistrement français) | Environ 10 € par an |
| Hébergement | Cloudflare (réseau mondial, HTTPS automatique) | Gratuit, trafic illimité pour un site statique |
| Code | Dépôt GitHub `intelliaflow/vitality-asso`, passé en **privé** | Gratuit |
| Publication | GitHub Actions (comme aujourd'hui) : chaque modification et chaque matin à 5 h 15 | Gratuit (2 000 min par mois en privé, le site en consomme environ 100) |
| Édition | Pages CMS, sans changement | Gratuit |

Rien ne change pour les éditeurs : même interface, mêmes gestes.

## 1. Acheter le nom de domaine (10 min)

1. Sur [ovhcloud.com](https://www.ovhcloud.com/fr/domains/), cherchez le nom voulu, par exemple `vitality-asso.fr`.
2. Titulaire du domaine : **l'association** (type « Association », nom « Vitality Asso », RNA W143008404, adresse du siège). Pas une personne physique : le domaine doit rester à l'asso si les bénévoles changent.
3. Refusez toutes les options : pas d'hébergement, pas d'e-mail, pas de « DNS Anycast ».
4. Payez. Le domaine est actif en quelques minutes.

## 2. Créer le compte Cloudflare (10 min)

1. Créez un compte sur [dash.cloudflare.com](https://dash.cloudflare.com/sign-up), si possible avec une adresse e-mail de l'association.
2. **Ajouter un domaine** : saisissez le domaine acheté, choisissez l'offre **Free**.
3. Cloudflare affiche **deux serveurs de noms** (du type `xxx.ns.cloudflare.com`). Gardez la page ouverte.

## 3. Brancher le domaine sur Cloudflare (5 min, puis attente)

1. Espace client OVHcloud, **Noms de domaine**, votre domaine, onglet **Serveurs DNS**, **Modifier les serveurs DNS**.
2. Remplacez les serveurs d'OVHcloud par les deux serveurs de Cloudflare. Validez.
3. Attendez l'e-mail de Cloudflare indiquant que le domaine est **actif**. En général moins d'une heure pour un `.fr`, parfois jusqu'à 24 h. Vous pouvez faire les étapes 4 et 5 pendant ce temps.

## 4. Créer les accès pour la publication (10 min)

1. Cloudflare, en haut à droite **Mon profil**, **Jetons d'API**, **Créer un jeton**, modèle **Modifier les Workers Cloudflare** (en anglais : *Edit Cloudflare Workers*). Compte : le vôtre. Zones : votre domaine. Créez, puis **copiez le jeton** (il ne s'affiche qu'une fois).
2. Notez l'**ID de compte** : page d'accueil du compte Cloudflare, menu ⋯ à côté du nom du compte, « Copier l'ID de compte ».
3. GitHub, dépôt `vitality-asso`, **Settings**, **Secrets and variables**, **Actions** :
   - onglet **Secrets**, **New repository secret** : `CLOUDFLARE_API_TOKEN` = le jeton, puis `CLOUDFLARE_ACCOUNT_ID` = l'ID de compte ;
   - onglet **Variables**, **New repository variable** : `SITE_URL` = `https://votre-domaine.fr` (sans `/` à la fin), puis `HEBERGEUR` = `cloudflare`.

À partir de ce moment, les publications partent vers Cloudflare et non plus vers GitHub Pages.

## 5. Première publication (5 min)

1. GitHub, onglet **Actions**, **Publier le site**, **Run workflow**.
2. Attendez la coche verte (environ 1 min).
3. Cloudflare, **Workers et Pages** : le projet `vitality-asso` est apparu. Son adresse provisoire `vitality-asso.<votre-compte>.workers.dev` affiche déjà le site.

## 6. Mettre le site sur le domaine (5 min, une fois le domaine actif)

1. Cloudflare, **Workers et Pages**, `vitality-asso`, **Paramètres**, **Domaines et routes**, **Ajouter**, **Domaine personnalisé** : `votre-domaine.fr`.
2. Recommencez avec `www.votre-domaine.fr`.
3. Le certificat HTTPS se crée tout seul en quelques minutes. Ouvrez `https://votre-domaine.fr` : c'est en ligne.

## 7. Passer le dépôt en privé (5 min)

À faire seulement quand le site s'affiche sur le domaine.

1. GitHub, dépôt, **Settings**, **General**, tout en bas **Change repository visibility**, **Make private**. L'ancienne adresse github.io s'arrête d'elle-même (GitHub Pages gratuit ne publie que les dépôts publics).
2. Ouvrez [app.pagescms.org](https://app.pagescms.org), faites une petite modification et enregistrez : elle doit apparaître sur le site 2 minutes plus tard. Pages CMS accède au dépôt par son application GitHub : la visibilité privée ne change rien pour lui.

## 8. Après la bascule (Claude s'en charge)

- Remplacer l'ancienne adresse dans le README, les deux guides et le dossier de présentation.
- Regénérer le QR code des modèles d'affiches avec la nouvelle adresse.
- Les mentions légales nomment automatiquement Cloudflare comme hébergeur.

À faire par l'association : changer le lien dans la bio Instagram et l'épingler dans le groupe WhatsApp.

## Revenir en arrière

Supprimez la variable `HEBERGEUR` dans GitHub (étape 4) et relancez **Publier le site** : le site repart sur GitHub Pages. Cela suppose que le dépôt soit public (GitHub Pages gratuit n'accepte que les dépôts publics).
