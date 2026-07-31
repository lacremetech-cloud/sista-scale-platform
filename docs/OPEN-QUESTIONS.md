# QUESTIONS OUVERTES

> Document fondateur. On ne consigne dans les **questions ouvertes** que les décisions
> **réellement non tranchées**. Pour chacune : **question · raison · options ·
> recommandation provisoire · moment limite de décision**. Rien de tout ceci ne doit
> être présenté ailleurs comme un fait acquis (voir [CLAUDE.md](../CLAUDE.md)).
>
> Les décisions récemment **actées** sont récapitulées ci-dessous pour éviter de les
> rouvrir ; elles sont détaillées dans les documents référencés.

## Décisions récemment actées

- **D1 — Pays et cadre administratif (V1) : la France.** Les contenus administratifs,
  juridiques et réglementaires doivent être **datés, sourcés, révisables** et
  **séparés du cœur pédagogique** (marque blanche), et orienter vers les sources
  officielles (pas de conseil juridique). Voir
  [CURRICULUM-30-DAYS.md](CURRICULUM-30-DAYS.md) (Étape 1) et
  [CONTENT-MODEL.md](CONTENT-MODEL.md).
- **D2 — Offre collective : prix de lancement envisagé 1 990 €**, avec un **accès d'un
  an** au programme, à ses mises à jour, aux ressources et aux lives collectifs.
  **Aucun accompagnement individuel personnel de la fondatrice** dans cette offre. Voir
  [VISION.md](VISION.md) et [PRODUCT-SPEC.md](PRODUCT-SPEC.md).
- **D3 — Offre premium distincte : autour de 5 000 €**, pouvant inclure un
  **accompagnement individuel**. **Hors périmètre fonctionnel de la V1.** Voir
  [VISION.md](VISION.md).
- **D4 — Rôles des intervenants.** **Teysir** : scraping, constitution des listes, cold
  calling et suivi commercial. **Rachid** : setting, qualification conversationnelle et
  prise de rendez-vous. Voir [CURRICULUM-30-DAYS.md](CURRICULUM-30-DAYS.md) (Étape 3).

> Le nom exact de la branche de travail est une contrainte ponctuelle d'environnement,
> pas une décision produit : il ne figure plus dans les questions ouvertes.

---

## Q1 — Intégration technique du paiement et modalités commerciales définitives

- **Question** : comment encaisser l'offre (intégration Stripe ou autre) et quelles
  sont les modalités commerciales définitives (paiement unique, échelonné,
  conditions) autour du prix de lancement envisagé de 1 990 € ?
- **Raison** : le **prix de lancement** est fixé (D2), mais l'**intégration technique**
  et les **modalités commerciales définitives** restent à décider ; décision partie
  **métier**, partie **technique** (ADR).
- **Options** : (a) paiement unique ; (b) paiement échelonné ; (c) combinaison, avec
  gestion d'accès d'un an.
- **Recommandation provisoire** : préparer l'intégration de façon neutre (abstraction
  paiement) et trancher les modalités avec la fondatrice avant la tranche paiement ;
  aucune valeur ne doit être supposée dans le produit tant que la décision n'est pas
  prise.
- **Moment limite** : avant la tranche T12 (Paiement), voir [ROADMAP.md](ROADMAP.md).

## Q2 — Formats et stockage des livrables

- **Question** : quels formats de livrables accepter (texte, fichier, lien) et avec
  quelles limites (taille, types) ?
- **Raison** : impacte le stockage, la sécurité et l'expérience de dépôt.
- **Options** : (a) texte + lien uniquement au début ; (b) texte + lien + fichiers ;
  (c) intégrations tierces (Google Drive, etc.).
- **Recommandation provisoire** : (a) pour la première tranche livrable, puis (b).
- **Moment limite** : avant la tranche T7 (Livrables), voir [ROADMAP.md](ROADMAP.md).

## Q3 — Contrôle d'accès aux vidéos (Bunny Stream)

- **Question** : les vidéos doivent-elles être protégées par jeton signé / accès
  restreint, ou simplement non listées ?
- **Raison** : équilibre entre protection du contenu premium et simplicité.
- **Options** : (a) URLs signées par participante ; (b) accès restreint par
  domaine/référent ; (c) non listé sans protection forte.
- **Recommandation provisoire** : (a) — URLs signées, cohérent avec une offre premium.
- **Moment limite** : avant la tranche T9 (Bunny).

## Q4 — Fournisseur et modèle d'API d'IA

- **Question** : quel fournisseur et quel modèle pour l'assistant pédagogique, la
  correction assistée et le copilote de prospection ?
- **Raison** : impacte coût, qualité, confidentialité et encadrement.
- **Options** : (a) un fournisseur unique ; (b) abstraction multi-fournisseurs.
- **Recommandation provisoire** : (b) — prévoir une abstraction pour ne pas se
  verrouiller, décider le fournisseur par ADR au moment de la tranche IA.
- **Moment limite** : avant la tranche T11 (IA).

## Q5 — Source de stockage du contenu éditorial (CMS)

- **Question** : les cours HTML et missions sont-ils stockés en base, en fichiers
  versionnés, ou via un CMS ?
- **Raison** : impacte l'édition, le versionnage et la charge opérationnelle. (Les
  **sources** éditoriales autorisées sont, elles, fixées dans
  [CONTENT-MODEL.md](CONTENT-MODEL.md).)
- **Options** : (a) base de données + admin maison ; (b) fichiers versionnés ; (c)
  CMS tiers.
- **Recommandation provisoire** : (a) — base + interface admin, cohérent avec le
  versionnage et la faible charge opérationnelle ; à trancher par ADR.
- **Moment limite** : avant la tranche T5 (Missions et progression).
