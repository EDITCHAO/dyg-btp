# DYG-BTP — déploiement, référencement, DevOps et sécurité

Ce fichier décrit comment le site est mis en ligne, comment la base Supabase reste active, comment Google peut le trouver, et les règles à garder. Il n’est pas publié sur le site : il reste dans le dépôt.

Adresse publique actuelle : https://dyg-btp.vercel.app  
Dépôt : https://github.com/EDITCHAO/dyg-btp  
Répertoire Vercel à conserver : `frontend`

## 1. Ce que le projet apporte

Le site public est un site statique (HTML, CSS, JavaScript) dans `frontend/public`. L’administration est dans `frontend/public/admin`. Les données vivantes sont dans Supabase, projet `kudpduceglskljzzwlzb`.

Côté visiteur :

- Pages Accueil, À propos, Réalisations, Carrière, et les trois équipes (administration, travaux, QHSE).
- Présentation en français et en anglais.
- Quatre domaines de construction : bâtiments, routes, hydraulique et topographie, de l’étude jusqu’à la réalisation, depuis 2020 à Lomé.
- Interlocuteur Euloge. Les échanges utiles sont enregistrés pour l’administration.
- Formulaires (contact, devis, candidature) envoyés vers Supabase.
- Personnel publié, avec les portraits de l’administration servis par le site et aussi enregistrés dans `membres_equipe`.
- Mentions : directeur YANA Douguemaga, téléphone +228 99 33 96 58, e-mail contact@dyg-btp.com.

Côté administration, après connexion :

- Tableau de bord, pages, articles, réalisations, services, témoignages, équipes, partenaires, offres, médiathèque.
- Demandes de devis, demandes de service, messages, candidatures.
- Comptes administrateurs et journal de sécurité.

La lecture publique ne voit que les contenus au statut publié. L’écriture des formulaires est limitée par les règles Supabase. Le back-office n’est pas référencé.

## 2. Déployer le site

Le déploiement se fait tout seul quand `main` est poussé sur GitHub, si le projet Vercel est relié à ce dépôt.

Réglages Vercel à ne pas changer :

- Root Directory : `frontend` (pas `DYG-BTP/frontend`, ce chemin n’existe plus).
- Framework : aucun, site statique.
- Output : `public`, déjà indiqué dans `frontend/vercel.json`.
- Branche de production : `main`.

Mettre à jour le site :

1. Modifier les fichiers dans `frontend/public` (ou l’API `frontend/api`).
2. Commit sur `main`.
3. Pousser vers GitHub.
4. Attendre la fin du déploiement dans Vercel, puis recharger la page avec un rafraîchissement forcé.

Voir le site en local, depuis le dossier `frontend` :

```
npx serve public -p 3000
```

Puis ouvrir http://127.0.0.1:3000

Nom de domaine plus tard : `dyg-btp.com` et `www.dyg-btp.com` ne sont pas encore enregistrés dans le DNS. Quand le domaine sera acheté, l’ajouter dans Vercel → Settings → Domains, puis chez le registrar copier les enregistrements indiqués par Vercel. Ensuite remplacer `https://dyg-btp.vercel.app` par `https://www.dyg-btp.com` dans `frontend/public/sitemap.xml`, `frontend/public/robots.txt`, et les liens canoniques des pages. Tant que le domaine n’existe pas, les moteurs doivent pointer vers l’adresse Vercel, sinon ils cherchent une adresse vide.

## 3. Garder Supabase actif

Sur l’offre gratuite, un projet Supabase inactif plusieurs jours se met en pause. Deux envois automatiques font une lecture publique d’une seule ligne (`membres_equipe`, colonne `id`) :

- GitHub Actions, tous les jours à 08:00 UTC : `.github/workflows/supabase-keepalive.yml`. On peut aussi le lancer à la main dans l’onglet Actions du dépôt, bouton « Run workflow ».
- Vercel Cron, même horaire, qui appelle `/api/keepalive`. Le code est `frontend/api/keepalive.js`. Sur le plan Hobby, Vercel n’autorise qu’une exécution par jour : c’est suffisant.

Les deux utilisent la clé publique déjà présente dans `frontend/public/admin/supabase-config.js`. Ils ne lisent pas les messages, les candidatures ni les mots de passe.

Pour verrouiller l’adresse `/api/keepalive` : dans Vercel → Settings → Environment Variables, créer `CRON_SECRET` avec une longue valeur aléatoire, puis redéployer. Vercel l’envoie tout seul à la tâche planifiée. Sans cette variable, l’adresse reste ouverte mais ne fait qu’une lecture publique.

Si le projet est déjà en pause, le réveil automatique ne suffit pas : ouvrir le tableau Supabase et choisir Restore. Ensuite les tâches quotidiennes empêchent une nouvelle pause.

## 4. Référencement

Fichiers ajoutés :

- `frontend/public/robots.txt` autorise le site, interdit `/admin` et les pages de test, et indique le sitemap.
- `frontend/public/sitemap.xml` liste les pages publiques.
- Chaque page publique a un titre, une description et une adresse canonique vers `https://dyg-btp.vercel.app/...`.
- La page d’accueil contient les données structurées (entreprise, adresse à Lomé, téléphone, quatre domaines).
- Le back-office et les pages `test-*.html` portent `noindex`.

Pour que Google affiche le site :

1. Aller sur https://search.google.com/search-console
2. Ajouter la propriété `https://dyg-btp.vercel.app`
3. Prouver que le site vous appartient (balise HTML ou enregistrement DNS, au choix proposé par Google).
4. Ouvrir Sitemaps et envoyer `https://dyg-btp.vercel.app/sitemap.xml`
5. Demander l’indexation de la page d’accueil.

Google décide du délai. Un sitemap, des titres clairs et une adresse canonique qui existe vraiment raccourcissent l’attente. Éviter de changer l’adresse canonique tous les jours.

Les images d’équipe et de domaines ont une taille adaptée au web. Les textes vus par Google décrivent la construction (bâtiments, routes, hydraulique, topographie), pas une activité limitée aux études.

## 5. Astuces DevOps

- Un changement n’est en ligne qu’après un push sur `main` et un déploiement Vercel vert.
- Le fichier utilisé par Vercel est `frontend/vercel.json`. L’autre `vercel.json`, à la racine du dépôt, ne sert que si le Root Directory redevient la racine.
- Incrémenter `?v=` sur un CSS ou un JS quand son contenu change, pour que les visiteurs ne gardent pas l’ancienne copie.
- Les images dans `/images` sont mises en cache une semaine. Après un remplacement de photo, le nom du fichier peut être changé si l’ancienne image reste affichée.
- Ne pas déployer les fichiers `tmp-*` ni un dossier `node_modules`.
- Avant un push : vérifier la page concernée en local, y compris une page qui partage le même script.
- Le journal GitHub Actions « Supabase keepalive » doit rester vert. Un échec veut dire que la base n’a pas répondu.
- Exporter de temps en temps une sauvegarde Supabase (Database → Backups, ou un export SQL depuis le tableau de bord) et la garder hors du dépôt.

## 6. Astuces sécurité

- La clé dans `supabase-config.js` est la clé publique (anon / publishable). Elle a le droit de lire le contenu publié et d’envoyer un formulaire. Ne jamais y mettre la clé `service_role` : elle contourne toutes les règles.
- Ne pas committer de mot de passe, de jeton GitHub, ni de fichier `.env`. Si un jeton a été collé dans une adresse Git, le révoquer sur GitHub et remettre l’origine sur `https://github.com/EDITCHAO/dyg-btp.git`.
- Les règles Supabase doivent rester ainsi : le public lit seulement `publié` ; un visiteur ne peut pas modifier les équipes, les offres ni les comptes ; les formulaires n’insèrent qu’une demande nouvelle.
- Créer les comptes admin depuis le back-office, avec un mot de passe long, un compte par personne. Retirer un compte qui n’est plus utilisé.
- Le journal de sécurité sert à voir les connexions et les modifications. Le consulter si quelque chose a changé sans raison.
- Les en-têtes envoyés par Vercel empêchent le site d’être inclus dans une autre page, bloquent le reniflage de type de fichier, et n’autorisent pas la caméra, le micro ni la géolocalisation.
- `/admin` n’est pas un secret d’adresse : sa protection est le mot de passe et les règles Supabase. Ne pas le désigner dans `robots.txt` ne le rendrait pas privé ; `noindex` évite seulement qu’il apparaisse dans Google.
- Ne pas coller de données clients (messages, candidatures) dans un fichier du dépôt ni dans une conversation.
