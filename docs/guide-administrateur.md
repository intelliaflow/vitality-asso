# Administrer le site de Vitality Asso

Guide de Jacky, président. Mis à jour le 29 décembre 2026.

Vous avez tous les droits : modifier tout le contenu du site, créer des activités, inviter et retirer les responsables d'activité, voir qui a modifié quoi.

## Les adresses à garder

| Quoi | Adresse |
| --- | --- |
| Le site | [ADRESSE DU SITE] |
| L'interface d'édition (Pages CMS) | [app.pagescms.org](https://app.pagescms.org) |
| L'historique des modifications (GitHub) | [github.com/intelliaflow/vitality-asso/commits/main](https://github.com/intelliaflow/vitality-asso/commits/main) |
| Le guide des responsables d'activité | Le document « Gérer les rendez-vous de votre activité », à leur transmettre |

Ajoutez le site et l'interface d'édition à vos favoris.

## Ce qu'il faut savoir d'abord

- **Vous ne pouvez pas casser le site.** Si un champ obligatoire manque, l'enregistrement est refusé et l'ancienne version reste en ligne.
- Une modification enregistrée est **en ligne au bout de 2 minutes environ**. Rechargez la page du site pour la voir.
- **Tout est tracé.** Chaque enregistrement est conservé avec le nom de son auteur et la date. Une erreur se corrige toujours, même des mois plus tard.
- Le site se met à jour seul **chaque matin vers 5 h** : les rendez-vous passés disparaissent, la rubrique « La mer à Villerville » se rafraîchit. Rien à faire.
- Quelques boutons sont en anglais : **Save** (enregistrer), **New entry** (nouvelle entrée), **Delete** (supprimer), **Duplicate** (dupliquer).

## Se connecter

Vous vous connectez avec votre **compte GitHub** (c'est lui qui donne les droits d'administrateur).

1. Ouvrez [app.pagescms.org](https://app.pagescms.org).
2. **Sign in with GitHub**, puis votre identifiant et votre mot de passe GitHub.
3. Ouvrez le projet **vitality-asso**. Le menu des rubriques est à gauche.

## Les rubriques

| Rubrique | Contenu | Qui s'en occupe |
| --- | --- | --- |
| Agenda | Les rendez-vous, rangés par activité : Relaxation, Tai Chi, Qi Gong, Balades, Kayak et paddle, Nettoyages de plage, Autres rendez-vous | Chaque responsable pour son activité ; vous pour les balades, les sorties en mer et le reste |
| Activités | Une fiche par activité : résumé, horaire, lieu, animateur, tarif, photo | Vous |
| Infos de l'association | Présentation, saison, téléphone, WhatsApp, cotisation, lieux, IBAN, photos « En images » | Vous |
| Partenaires | Ceux qui aident l'association | Vous |

Un champ laissé vide n'apparaît pas sur le site.

## Gérer l'agenda

### Ajouter un rendez-vous

1. **Agenda**, puis l'activité (par exemple **Balades**).
2. **New entry**.
3. Le titre et le lieu habituels sont déjà remplis : vérifiez-les. Choisissez la **Date**, indiquez l'**Heure** (par exemple « 10 h – 12 h »).
4. **Description courte** : une ou deux phrases (parcours, niveau, ce qu'il faut apporter).
5. Laissez **Publié sur le site** coché. **Save**.

Astuce : pour une série de dates semblables, ouvrez un rendez-vous existant, menu ⋯, **Duplicate**, puis changez seulement la date.

### Annuler, confirmer, retirer

| Situation | Geste |
| --- | --- |
| Annulé (météo, imprévu) | Cochez **Annulé**, Save. Le rendez-vous reste affiché, barré avec un tampon « Annulé ». Ne le supprimez pas |
| Date pas encore sûre | Cochez **Date à confirmer**. Décochez-la quand c'est sûr |
| Date abandonnée | Décochez **Publié sur le site**, Save |
| Rendez-vous passé | Rien : il disparaît seul |

Sur le site, l'agenda montre les 30 prochains jours. Le bouton « Voir tout l'agenda » affiche le reste.

## Gérer les activités

### Modifier une activité

**Activités**, cliquez sur l'activité, modifiez (horaire, tarif, animateur, résumé), **Save**. Un « Jour et horaire » vide affiche « Horaires sur demande ».

### Créer une nouvelle activité

Deux étapes : la fiche, puis sa place dans l'agenda.

1. **Activités**, **New entry**.
2. Remplissez **Nom de l'activité**, **Rubrique** (Bien-être ou Plein air) et **Résumé**. Puis horaire, lieu, animateur, tarif si vous les connaissez.
3. **Illustration** : choisissez le dessin le plus proche, ou mettez une **Photo**.
4. **Ordre d'affichage** : plus le nombre est petit, plus l'activité est haute dans la liste.
5. **Save**. La fiche est en ligne.
6. Pour ses rendez-vous, utilisez **Agenda**, **Autres rendez-vous** en attendant. Si l'activité dure, demandez à Anis de lui créer sa propre rubrique dans l'Agenda (5 minutes).

### Masquer une activité sans la supprimer

Décochez **Publié sur le site**, Save. Recochez pour la faire revenir.

## Infos de l'association et partenaires

- **Infos de l'association** : téléphone, cotisation, lien WhatsApp, lieux, IBAN. Modifiez, Save.
- **Partenaires**, **New entry** : nom, une phrase sur ce qu'ils apportent, lien et logo facultatifs. Demandez toujours l'accord du partenaire avant de publier son nom et son logo.

## Gérer les responsables d'activité

### Inviter un responsable

1. Pages CMS, projet vitality-asso, **Collaborators**.
2. **Invite collaborator**, saisissez son adresse e-mail, envoyez.
3. Il reçoit un e-mail et se connecte avec cette adresse, sans compte GitHub.
4. Envoyez-lui le **guide des responsables d'activité** et dites-lui quelle rubrique de l'Agenda est la sienne.

### Retirer un responsable

**Collaborators**, à côté de son nom, **Remove**. Ses modifications passées restent dans l'historique.

### La règle de confiance

L'outil gratuit ne sait pas limiter quelqu'un à sa seule activité : techniquement, un responsable peut tout modifier. La règle, écrite dans son guide : **il ne touche qu'à sa rubrique de l'Agenda, et à rien d'autre sans votre accord.**

## Voir qui a modifié quoi, et revenir en arrière

1. Ouvrez [l'historique](https://github.com/intelliaflow/vitality-asso/commits/main) (connecté à GitHub).
2. Chaque ligne est un enregistrement : quoi, qui, quand. Les mises à jour automatiques du matin n'y figurent pas.
3. Cliquez sur une ligne : l'ancienne version apparaît en rouge, la nouvelle en vert.

Pour annuler une erreur, le plus simple : retournez dans Pages CMS et remettez l'ancienne valeur (celle en rouge), puis Save. Pour un élément supprimé ou une grosse erreur, prévenez Anis, qui restaure la version précédente en quelques minutes.

## Photos : règles simples

- JPEG, prise en largeur, moins de 500 Ko (taille « moyenne » sur téléphone).
- Personnes reconnaissables d'accord ; pas d'enfant reconnaissable sans l'accord des parents.
- Uniquement des photos de l'association ou de ses membres, jamais d'images trouvées sur Internet.

## Affiches

Le kit d'affiches (modèle PowerPoint, une page par activité, et la fiche « Une affiche en 5 minutes ») permet à chaque responsable de faire ses affiches dans le style du site. Une affiche peut être jointe à un rendez-vous (champ **Affiche ou photo**) : un lien « Voir l'affiche » apparaît alors sur le site.

## En cas de souci

| Situation | Que faire |
| --- | --- |
| La modification n'apparaît pas | Attendez 2 minutes, rechargez la page. Sur téléphone, fermez et rouvrez l'onglet |
| Save refuse d'enregistrer | Un champ obligatoire est vide, signalé en rouge |
| Un responsable ne reçoit pas l'invitation | Vérifiez l'adresse, faites-lui regarder ses courriers indésirables, renvoyez l'invitation |
| La rubrique « La mer » a disparu | Prévisions indisponibles ce matin, elle revient le lendemain. Plus de 3 jours : prévenez Anis |
| Autre chose | Notez ce que vous avez fait et prévenez Anis |
