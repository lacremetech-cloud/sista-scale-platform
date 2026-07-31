# CLAUDE.md — Règles permanentes du projet Sista Scale

Ce fichier définit les règles de travail permanentes pour toute personne — humaine
ou assistant IA — qui contribue au dépôt `sista-scale-platform`. Il prime sur les
habitudes individuelles. En cas de doute, il faut relire ce fichier et les documents
fondateurs avant d'agir.

> Statut du dépôt à ce jour : **fondations documentaires (T1) validées ; développement
> par tranches verticales en cours** (voir [docs/ROADMAP.md](docs/ROADMAP.md)). Les
> tranches **T1** et **T2 (socle applicatif)** sont terminées (fusionnées dans `main`) ;
> la tranche **T3 (première boucle participante)** est implémentée et en revue.
> Le développement se fait tranche par tranche : chaque orientation d'infrastructure
> (Bunny, Stripe, IA, paiement) reste **non implémentée** tant qu'un ADR ne l'a pas
> actée. **Supabase (auth + base) est acté par l'[ADR 0003](docs/adr/0003-supabase-auth-data-t3.md)**
> pour T3 (base sous RLS, clé publiable uniquement, aucune clé privilégiée dans
> l'application, build sans secret). Aucun secret n'est jamais committé.

## 1. Lire avant d'agir

- Toujours lire les documents fondateurs avant d'écrire du code ou de prendre une
  décision structurante :
  - [docs/VISION.md](docs/VISION.md)
  - [docs/PEDAGOGY.md](docs/PEDAGOGY.md)
  - [docs/LEARNING-OUTCOMES.md](docs/LEARNING-OUTCOMES.md)
  - [docs/CURRICULUM-30-DAYS.md](docs/CURRICULUM-30-DAYS.md)
  - [docs/PRODUCT-SPEC.md](docs/PRODUCT-SPEC.md)
  - [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)
  - [docs/ROADMAP.md](docs/ROADMAP.md)
  - [docs/CONTENT-MODEL.md](docs/CONTENT-MODEL.md)
  - [docs/METRICS.md](docs/METRICS.md)
  - [docs/OPEN-QUESTIONS.md](docs/OPEN-QUESTIONS.md)
  - [docs/adr/README.md](docs/adr/README.md)
- Un changement qui contredit un document fondateur n'est pas valide tant que le
  document n'a pas été mis à jour et la contradiction résolue.

## 2. Ne jamais inventer une décision métier

- Si une règle métier, une donnée pédagogique ou un arbitrage produit n'est pas
  écrit dans les documents fondateurs, il ne faut **pas** l'inventer.
- Toute information manquante doit être consignée dans
  [docs/OPEN-QUESTIONS.md](docs/OPEN-QUESTIONS.md) avec une recommandation
  provisoire, jamais présentée comme un fait acquis.
- Aucune citation ne doit être inventée ou faussement attribuée (voir la
  distinction citation / traduction / reformulation / maxime / phrase originale
  dans [docs/PEDAGOGY.md](docs/PEDAGOGY.md)).

## 3. Préserver la simplicité pédagogique

- Le parcours principal ne conserve que ce qui est nécessaire pour agir et obtenir
  un premier résultat.
- Les contenus avancés vont dans les espaces **Tutoriels**, **Aller plus loin** et
  **Ressources**, jamais dans le chemin critique de la participante.
- Toute notion ajoutée doit répondre à un besoin opérationnel réel. La formation ne
  doit pas devenir une encyclopédie.

## 4. Travailler par petites branches

- Un changement = une branche courte et un objectif clair.
- Les branches suivent la convention `claude/<sujet>` ou `feat/<sujet>`.
- Aucune fusion directe dans la branche principale : tout passe par une pull request.
- Ne jamais réécrire l'historique Git d'une branche partagée.

## 5. Migrations et base de données

- Ne jamais modifier une migration Supabase déjà appliquée. Toute évolution de
  schéma passe par une **nouvelle** migration.
- Aucune base de données n'est créée tant qu'un ADR n'a pas acté Supabase (non fait à
  ce jour ; l'état de la participante n'est pas encore persisté).

## 6. Sécurité et secrets

- Ne jamais committer de secret, de clé d'API, de jeton ou d'identifiant.
- Les valeurs sensibles vivent uniquement dans des variables d'environnement et
  dans des fichiers `.env*` ignorés par Git.
- Ne jamais exposer de secret dans les logs, les captures, les documents ou les
  messages de commit.

## 7. Qualité technique attendue (quand le développement commencera)

- **TypeScript strict** activé, sans `any` implicite.
- Prévoir dès la conception : **accessibilité** (contrastes, navigation clavier,
  ARIA), **responsive design** (mobile d'abord), **sécurité** et **tests**.
- Écrire un code qui ressemble au code environnant : mêmes conventions de nommage,
  même densité de commentaires, mêmes idiomes.

## 8. Protéger l'existant

- Ne supprimer aucun fichier existant sans raison explicite et validée.
- Ne pas dégrader une fonctionnalité en place pour en ajouter une autre.
- Toute modification d'un comportement existant doit être signalée dans la pull
  request.

## 9. Arbitrages importants

- Toute décision structurante (choix de stack, modèle de données, sécurité,
  tarification technique) fait l'objet d'un **ADR** dans
  [docs/adr/](docs/adr/README.md).
- En cas de doute sur un arbitrage : demander, ou à défaut documenter dans
  `OPEN-QUESTIONS.md` avec une recommandation provisoire et une date limite de
  décision.

## 10. Rapport factuel en fin de mission

À la fin de chaque mission, produire un rapport factuel indiquant :

- la branche et le commit produits ;
- les fichiers créés ou modifiés ;
- les décisions formalisées ;
- les questions restées ouvertes ;
- les vérifications réalisées ;
- la confirmation qu'aucun secret, aucune infrastructure non prévue et aucun code
  hors périmètre n'ont été ajoutés.

Le rapport décrit ce qui a réellement été fait : si un test échoue, on le dit ; si
une étape a été sautée, on le dit.

## 11. Positionnement marque blanche

- Le cœur générique du produit n'emploie pas de langage religieux, afin de préserver
  la possibilité d'une commercialisation en marque blanche (voir
  [docs/VISION.md](docs/VISION.md)).
- La fondatrice reste libre d'adapter ses propres coachings et prises de parole ;
  cette liberté ne remonte pas dans le produit générique.

## 12. Posture sur l'IA

- L'IA est présentée comme un **copilote**, jamais comme un substitut aveugle au
  jugement de la participante.
- Tout usage de l'IA dans le parcours est encadré : la participante apprend à
  vérifier, corriger et décider.
