# Forum Voitures

**Forum Voitures** est un forum automobile en français, inspiré du forum espagnol ForoCoches.

On peut y publier des sujets, répondre aux discussions et filtrer les messages par auteur, mot-clé ou date.

Ce projet est une application web de type forum développée dans le cadre du cours **Technologie du Web** (Sorbonne Université, mai 2025).

Projet réalisé en binôme : nous avons développé ensemble toute la solution, de l'interface à la base de données.

## Aperçu

![Vue du forum avec le menu de navigation, la recherche, la liste des discussions et le bouton Nouveau message](Documentation/forum-voitures-apercu.png)

*Forum public avec des messages de démonstration.*

## Installation et exécution

Cloner le dépôt, puis se placer dans le dossier créé par Git.

```bash
git clone https://github.com/Saracas-Code/Forum-Voitures.git
cd Forum-Voitures
```

### Avec Docker Compose

Depuis la racine du dépôt, démarrer le client, le serveur et MongoDB, puis charger les données de démonstration.

```bash
docker compose up -d --build
docker compose run --rm seed
```

Ouvrir [le forum](http://localhost:8080/) et se connecter avec le compte membre `alice` / `alice123`. L’API Express écoute sur le port `3000`.

Le chargement des exemples remplace le contenu existant des collections `users` et `messages` de la base `forum`.

### Avec Node.js et MongoDB

Avec Node.js 20, npm et une instance MongoDB locale sur le port `27017`, exécuter ces commandes depuis la racine du dépôt.

```bash
npm ci
npm ci --prefix client
npm ci --prefix server
node common/cleanSeedFile.js common/users-seed.js
node common/cleanSeedFile.js common/messages-seed.js
node common/seedAndEnrichMessages.js
```

Lancer ensuite le serveur et le client dans deux terminaux distincts, depuis la racine du dépôt.

```bash
npm --prefix server run dev
```

```bash
npm --prefix client run dev
```

Le forum est accessible sur [localhost:5173](http://localhost:5173/).

## Structure du projet

```
Forum-Voitures/
├── client/         # Frontend (React + Vite)
├── server/         # Backend (Node.js + Express)
├── common/         # Données de démonstration et scripts de préparation
├── docker-compose.yml
└── .gitignore
```

---

## Note sur la sécurité des données

Ce projet a été réalisé ayant suivi la matière **Introduction à la cryptologie** à la Sorbonne. Une des leçons essentielles que nous en avons tirée est l'importance de protéger les données sensibles.

C’est pourquoi, même dans un projet pédagogique, nous avons intégré un **chiffrement sécurisé** des mots de passe dans la base de données. Grâce à la bibliothèque `bcrypt`, chaque mot de passe est automatiquement haché avant d’être stocké, garantissant ainsi qu’aucune donnée confidentielle ne soit enregistrée en clair.

Ce choix s’inscrit dans une démarche de bonnes pratiques en matière de développement web sécurisé.

## Préparation des données de démonstration

Pour alimenter la base de données avec des données de test, nous avons utilisé un script de nettoyage (`cleanSeedFile.js`) qui convertit des fichiers .js contenant des identifiants au format non compatible (comme { "`$oid`": "..." }) en une version exploitable pour Node.js, en les remplaçant par `new ObjectId("...")`. Ce processus produit des fichiers nettoyés, tels que `users-seed.cleaned.js`.

Ensuite, nous utilisons le script **`seedAndEnrichMessages.js`** qui :

1. **Insère les données nettoyées** dans la base MongoDB ;
2. **Enrichit les messages** en y ajoutant un champ `userLogin` (le nom d'utilisateur), aussi bien pour l’auteur principal que pour les auteurs des réponses dans le champ `replyList`.

**> Pourquoi cette agrégation ?**
Par défaut, les messages ne contiennent que l’identifiant (`_id`) de leur auteur. Grâce à cette agrégation, on peut directement accéder au login de chaque utilisateur dans les messages et réponses. Cela facilite grandement l’affichage dans le frontend sans avoir à faire de requêtes supplémentaires. De plus, il nous semblait didactique d’intégrer une opération de base de données plus avancée, afin de mieux comprendre le fonctionnement des jointures manuelles et de la mise à jour de documents dans MongoDB.

## Comptes de démonstration

Pour tester rapidement les différentes fonctionnalités du forum, vous pouvez utiliser les identifiants suivants :

- Compte administrateur :

**Login** : admin1

**Mot de passe** : admin123

➕ Permet d’accéder à toutes les fonctionnalités d’administration (modération, validation d’utilisateurs, etc.)

- Compte membre :

**Login** : alice

**Mot de passe** : alice123

➕ Permet de publier, répondre et interagir dans les forums publics.

> N’hésitez pas à enrichir les jeux de données ou à tester la sécurité avec d'autres comptes simulés.
