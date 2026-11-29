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

La lecture publique ne voit que les contenus au statut publié. L’écriture des formulaires est limitée par les règles Supabase. La page de connexion du back-office est visible par Google. L’accès aux données reste protégé par le mot de passe.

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

## 2 bis. Utiliser un domaine .tg

Le nom visé est `dyg-btp.tg`. Au 29 novembre 2026, ce nom n’existe pas encore dans le DNS : il faut d’abord l’acheter. Cet achat est payé au bureau d’enregistrement du `.tg`, pas à Vercel et pas à Supabase. Le réveil de la base ne fait pas partie de cette facture.

1. Acheter `dyg-btp.tg` (et `www.dyg-btp.tg` si le registrar le propose) auprès d’un registrar qui vend le `.tg`.
2. Ouvrir le projet sur https://vercel.com, puis Settings → Domains.
3. Ajouter `dyg-btp.tg`, puis `www.dyg-btp.tg`.
4. Vercel affiche les enregistrements DNS à copier. Les coller tels quels chez le registrar. Ne pas inventer d’autres adresses.
5. Attendre que Vercel marque le domaine comme valide et que le cadenas HTTPS soit actif. Cela peut prendre de quelques minutes à quelques heures.
6. Quand https://dyg-btp.tg ouvre le site, remplacer `https://dyg-btp.vercel.app` par `https://dyg-btp.tg` dans `frontend/public/sitemap.xml`, `frontend/public/robots.txt` et les liens canoniques. Tant que le `.tg` ne répond pas, Google doit continuer à utiliser l’adresse Vercel.

L’adresse `dyg-btp.vercel.app` continue de fonctionner après le branchement du domaine.

## 3. Garder Supabase actif

Sur l’offre gratuite, un projet Supabase inactif plusieurs jours se met en pause. Vercel envoie chaque jour à 08:00 UTC une lecture publique d’une seule ligne (`membres_equipe`, colonne `id`) vers `/api/keepalive`. Le code est `frontend/api/keepalive.js`. Sur le plan Hobby, Vercel n’autorise qu’une exécution par jour : c’est suffisant pour éviter la pause.

Cette tâche ne crée pas de facture supplémentaire. Les Cron Jobs sont inclus dans le plan gratuit Hobby, et un compte Hobby ne peut pas acheter d’usage en plus : il reste dans son plafond gratuit. Une lecture par jour reste très loin de ce plafond. Supabase, sur l’offre gratuite, ne facture pas non plus cette lecture. Le seul paiement séparé est l’achat du nom de domaine, s’il est commandé.

Cette lecture utilise la clé publique déjà présente dans `frontend/public/admin/supabase-config.js`. Elle ne lit pas les messages, les candidatures ni les mots de passe.

Pour vérifier que la tâche existe :

1. Ouvrir https://vercel.com et le projet `dyg-btp`.
2. Dans la colonne de gauche, ouvrir Schedules, puis l’onglet Cron Jobs.
3. La ligne attendue est le chemin `/api/keepalive`, horaire `0 8 * * *` (une fois par jour, entre 08:00 et 08:59 UTC).
4. Si la liste est vide, ouvrir le dernier déploiement de production et confirmer qu’il est vert. Le Root Directory du projet doit rester `frontend`. Sur le même onglet, le bouton ne doit pas indiquer que les Cron Jobs sont désactivés.
5. Pour voir si l’appel a vraiment eu lieu : sur la ligne `/api/keepalive`, cliquer View Logs. Le filtre des journaux devient `requestPath:/api/keepalive`.

Pour verrouiller l’adresse `/api/keepalive` : dans Vercel → Settings → Environment Variables, créer `CRON_SECRET` avec une longue valeur aléatoire, puis redéployer. Vercel l’envoie tout seul à la tâche planifiée. Sans cette variable, l’adresse reste ouverte mais ne fait qu’une lecture publique.

Si le projet est déjà en pause, le réveil automatique ne suffit pas : ouvrir le tableau Supabase et choisir Restore. Ensuite les tâches quotidiennes empêchent une nouvelle pause.

## 4. Référencement

Fichiers ajoutés :

- `frontend/public/robots.txt` autorise le site et le back-office, interdit seulement les pages de test, et indique le sitemap.
- `frontend/public/sitemap.xml` liste les pages publiques et la page `/admin`.
- Chaque page publique a un titre, une description et une adresse canonique vers `https://dyg-btp.vercel.app/...`.
- La page d’accueil contient les données structurées (entreprise, adresse à Lomé, téléphone, quatre domaines).
- Les pages `test-*.html` portent `noindex`. Le back-office est indexable.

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
- La vérification de `/api/keepalive` se fait dans Schedules → Cron Jobs, comme décrit plus haut. Le jeton GitHub actuel n’a pas le droit `workflow`, donc une Action GitHub ne peut pas être ajoutée tant que ce droit n’est pas activé sur le jeton.
- Exporter de temps en temps une sauvegarde Supabase (Database → Backups, ou un export SQL depuis le tableau de bord) et la garder hors du dépôt.

## 6. Astuces sécurité

- La clé dans `supabase-config.js` est la clé publique (anon / publishable). Elle a le droit de lire le contenu publié et d’envoyer un formulaire. Ne jamais y mettre la clé `service_role` : elle contourne toutes les règles.
- Ne pas committer de mot de passe, de jeton GitHub, ni de fichier `.env`. Si un jeton a été collé dans une adresse Git, le révoquer sur GitHub et remettre l’origine sur `https://github.com/EDITCHAO/dyg-btp.git`.
- Les règles Supabase doivent rester ainsi : le public lit seulement `publié` ; un visiteur ne peut pas modifier les équipes, les offres ni les comptes ; les formulaires n’insèrent qu’une demande nouvelle.
- Créer les comptes admin depuis le back-office, avec un mot de passe long, un compte par personne. Retirer un compte qui n’est plus utilisé.
- Le journal de sécurité sert à voir les connexions et les modifications. Le consulter si quelque chose a changé sans raison.
- Les en-têtes envoyés par Vercel empêchent le site d’être inclus dans une autre page, bloquent le reniflage de type de fichier, et n’autorisent pas la caméra, le micro ni la géolocalisation.
- La page `/admin` peut apparaître dans Google. Sa protection est le mot de passe et les règles Supabase, pas le fait de la cacher.
- Ne pas coller de données clients (messages, candidatures) dans un fichier du dépôt ni dans une conversation.
