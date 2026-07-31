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
- **D5 — Authentification et base de données (T3) : Supabase Auth + Postgres sous RLS.**
  Accès applicatif via clé **publiable** uniquement (aucune clé privilégiée dans
  l'application), aucun accès anonyme aux données personnelles, build sans secret,
  contenu **versionné dans le dépôt** (pas de CMS). Voir
  [ADR 0003](adr/0003-supabase-auth-data-t3.md). **Reste à confirmer** : la connexion à
  un **projet Supabase distant réel** (provisionnement, migration appliquée, variables
  d'environnement en preview/production) — voir Q13 ci-dessous.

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
- **Recommandation provisoire** : (a) pour la première boucle, puis (b).
- **État T3** : option **(a) retenue** — livrable **texte** uniquement (aucun upload de
  fichier, pas de Storage). L'extension aux fichiers reste ouverte pour une tranche
  ultérieure.
- **Moment limite** : avant la tranche T3 (première boucle), voir [ROADMAP.md](ROADMAP.md).

## Q3 — Contrôle d'accès aux vidéos (Bunny Stream)

- **Question** : les vidéos doivent-elles être protégées par jeton signé / accès
  restreint, ou simplement non listées ?
- **Raison** : équilibre entre protection du contenu premium et simplicité.
- **Options** : (a) URLs signées par participante ; (b) accès restreint par
  domaine/référent ; (c) non listé sans protection forte.
- **Recommandation provisoire** : (a) — URLs signées, cohérent avec une offre premium.
- **Moment limite** : avant la tranche T6 (Vidéos).

## Q4 — Fournisseur et modèle d'API d'IA

- **Question** : quel fournisseur et quel modèle pour l'assistant pédagogique, la
  correction assistée et le copilote de prospection ?
- **Raison** : impacte coût, qualité, confidentialité et encadrement.
- **Options** : (a) un fournisseur unique ; (b) abstraction multi-fournisseurs.
- **Recommandation provisoire** : (b) — prévoir une abstraction pour ne pas se
  verrouiller, décider le fournisseur par ADR au moment de la tranche IA.
- **Moment limite** : avant la tranche T7 (IA).

## Q5 — Source de stockage du contenu éditorial (CMS)

- **Question** : les cours et missions sont-ils rédigés/stockés en **fichiers
  versionnés** (Markdown/MDX ou données structurées), en base, ou via un **CMS** ?
- **Raison** : impacte l'édition, le versionnage et la charge opérationnelle. (Le
  **format d'auteur vs affiché** et les **sources** éditoriales autorisées sont fixés
  dans [CONTENT-MODEL.md](CONTENT-MODEL.md) ; l'**état de la participante** est en
  Supabase.)
- **Options** : (a) **contenu versionné dans le dépôt** (probablement MDX ou format
  structuré) ; (b) base + interface admin ; (c) CMS tiers.
- **Recommandation provisoire — V1** : (a) — **contenu versionné dans le repository**,
  probablement **MDX ou format structuré**, pour **lancer vite** et travailler
  efficacement avec Claude Code.
- **État T3** : orientation **(a) confirmée** — le contenu de la première mission est
  **versionné dans le dépôt** (modules TypeScript typés sous `lib/missions/`), sans CMS
  ([ADR 0003](adr/0003-supabase-auth-data-t3.md)). MDX reste une évolution possible.
- **Évolution ultérieure** : interface d'administration ou CMS **lorsque la structure
  éditoriale est stabilisée** et le besoin réel validé. **Ne pas construire un CMS
  complet avant le premier test utilisateur.**
- **Moment limite** : orientation d'auteur avant la tranche T3 ; décision CMS avant la
  tranche T5.

---

## Questions pédagogiques et opérationnelles (à trancher avant la bêta)

Ces questions doivent être tranchées **avant la bêta** (tranche T8, voir
[ROADMAP.md](ROADMAP.md)). Elles conditionnent la charge opérationnelle et la qualité
de l'accompagnement collectif.

### Q6 — Charge de travail hebdomadaire réaliste recommandée
- **Question** : quelle charge hebdomadaire recommander à une participante (heures/semaine) ?
- **Raison** : cadre les attentes et le rythme sans créer de promesse de résultat.
- **Options** : (a) fourchette basse « compatible emploi » ; (b) fourchette intensive
  « sprint 30 jours » ; (c) deux rythmes proposés.
- **Recommandation provisoire** : (c) — proposer deux rythmes, sans promesse automatique.
- **Moment limite** : avant la bêta (T8).

### Q7 — Organisation des lives et hot seats
- **Question** : fréquence, format et animation des lives collectifs et hot seats ?
- **Raison** : pilier de l'assistance **collective** et de la charge d'équipe.
- **Options** : (a) live hebdo + hot seats mensuels ; (b) rythme bimensuel ; (c) à la
  demande selon volume.
- **Recommandation provisoire** : (a) au démarrage, à ajuster selon la charge observée.
- **Moment limite** : avant la bêta (T8).

### Q8 — Délai et limites de correction
- **Question** : délai cible de correction, **nombre de nouvelles soumissions
  incluses**, règles d'**escalade** vers l'humain, **responsabilités précises** de
  l'équipe ?
- **Raison** : éviter toute obligation de correction individuelle **illimitée** (voir
  [PEDAGOGY.md](PEDAGOGY.md) §12).
- **Options** : (a) délai fixe + quota de soumissions incluses + échantillonnage ;
  (b) correction aux seuls checkpoints ; (c) mix checkpoints + hot seats.
- **Recommandation provisoire** : (c) — checkpoints + hot seats, avec délai cible et
  quota explicites.
- **Moment limite** : avant la bêta (T8).

### Q9 — Taille des groupes alpha et bêta
- **Question** : combien de testeuses en alpha (T4) et en bêta (T8) ?
- **Raison** : équilibre entre signal pédagogique et charge.
- **Options** : (a) alpha 3-5 / bêta 10-20 ; (b) alpha 5 / bêta 30+.
- **Recommandation provisoire** : (a) — alpha **3 à 5**, bêta restreinte au début.
- **Moment limite** : alpha avant T4 ; bêta avant T8.

### Q10 — Cas-école principal de la première boucle
- **Question** : quel cas-école sert la première boucle et l'alpha (salle de sport,
  coach, panneaux solaires) ?
- **Raison** : la première boucle a besoin d'**un** cas-école exemplaire et complet.
- **Options** : (a) salle de sport ; (b) coach sport et nutrition ; (c) panneaux solaires.
- **Recommandation provisoire** : (a) **salle de sport** (cas local très lisible), à
  confirmer.
- **Moment limite** : avant la tranche T3.

### Q11 — Conservation et anonymisation des données client déposées
- **Question** : quelle politique de **conservation** et d'**anonymisation** des données
  d'un vrai client déposées en Mode Terrain ?
- **Raison** : protection des données et responsabilité (RGPD, France).
- **Options** : (a) anonymisation par défaut + durée de conservation limitée ;
  (b) conservation liée à la durée d'accès (1 an) ; (c) au choix de la participante.
- **Recommandation provisoire** : (a) — anonymisation par défaut et durée limitée ; à
  cadrer avec une base légale claire.
- **Moment limite** : avant le Mode Terrain (T11), au plus tard.

### Q12 — Place du CRM de prospection
- **Question** : le CRM de prospection est-il un **outil intégré** à la plateforme ou un
  **modèle externe** recommandé en V1 ?
- **Raison** : impacte la charge de développement et l'expérience de suivi.
- **Options** : (a) **modèle externe** recommandé (tableur/outil tiers) en V1 ;
  (b) CRM **léger intégré** ; (c) intégration d'un CRM tiers.
- **Recommandation provisoire** : (a) — **modèle externe** en V1 pour lancer vite,
  intégration ultérieure si le besoin est avéré.
- **Moment limite** : avant la tranche T9 (Rail commercial).

## Q13 — Connexion à un projet Supabase distant réel

- **Question** : quand et comment provisionner le **projet Supabase distant** (auth +
  base), appliquer la migration T3 et renseigner les variables d'environnement en
  preview/production ?
- **Raison** : la tranche T3 acte Supabase ([ADR 0003](adr/0003-supabase-auth-data-t3.md))
  et implémente la boucle contre cette base, mais **aucun projet distant n'a été créé**
  dans le cadre de la livraison (pas d'autorisation de provisionnement, aucun secret
  committé). Sans projet distant, la boucle est **vérifiée par tests unitaires et
  doublures**, pas par une **intégration distante réelle**.
- **Options** : (a) créer le projet Supabase et connecter la preview Vercel avant le
  premier test utilisateur (T4) ; (b) différer et rester en vérification locale.
- **Recommandation provisoire** : (a) — provisionner le projet, appliquer
  `supabase/migrations/20260801000000_init_t3.sql`, renseigner
  `NEXT_PUBLIC_SUPABASE_URL` et `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` (jamais de clé de
  service), **avant** l'alpha.
- **Moment limite** : avant la tranche T4 (alpha pédagogique).
