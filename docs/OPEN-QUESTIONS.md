# QUESTIONS OUVERTES

> Document fondateur. On ne consigne ici que les décisions **réellement non
> tranchées**. Pour chacune : **question · raison · options · recommandation
> provisoire · moment limite de décision**. Rien de tout ceci ne doit être présenté
> ailleurs comme un fait acquis (voir [CLAUDE.md](../CLAUDE.md)).

---

## Q1 — Nom exact de la branche de fondation

- **Question** : la branche doit-elle s'appeler `claude/sista-scale-foundations-v1`
  (énoncé de la mission) ou `claude/sista-scale-foundations-v1-rip1sa` (branche
  désignée par le cadre de travail) ?
- **Raison** : la consigne de mission et la configuration de l'environnement diffèrent
  d'un suffixe.
- **Options** : (a) utiliser la branche désignée `-rip1sa` ; (b) renommer en
  `-v1` ; (c) créer un alias.
- **Recommandation provisoire** : (a) — développer sur la branche désignée
  `claude/sista-scale-foundations-v1-rip1sa`, car le cadre interdit de pousser sur une
  autre branche sans permission explicite. À signaler dans le rapport de mission.
- **Moment limite** : avant fusion de la PR de fondation.

## Q2 — Pays et cadre administratif de la micro-entreprise (Niveau 1)

- **Question** : quel(s) pays et régime(s) administratif(s) le contenu « création et
  organisation de la micro-entreprise » doit-il couvrir ?
- **Raison** : les démarches administratives dépendent du pays ; le contenu doit
  rester **cadré et non un conseil juridique**.
- **Options** : (a) France uniquement ; (b) France + francophonie (Belgique, Suisse,
  Canada, Afrique francophone) ; (c) cadre générique + renvoi vers sources
  officielles locales.
- **Recommandation provisoire** : (c) — cadre générique orienté action + renvoi vers
  les sources officielles, pour préserver la marque blanche et éviter le conseil
  juridique.
- **Moment limite** : avant la production du contenu du Niveau 1.

## Q3 — Formats et stockage des livrables

- **Question** : quels formats de livrables accepter (texte, fichier, lien) et avec
  quelles limites (taille, types) ?
- **Raison** : impacte le stockage, la sécurité et l'expérience de dépôt.
- **Options** : (a) texte + lien uniquement au début ; (b) texte + lien + fichiers ;
  (c) intégrations tierces (Google Drive, etc.).
- **Recommandation provisoire** : (a) pour la première tranche livrable, puis (b).
- **Moment limite** : avant la tranche T7 (Livrables), voir [ROADMAP.md](ROADMAP.md).

## Q4 — Contrôle d'accès aux vidéos (Bunny Stream)

- **Question** : les vidéos doivent-elles être protégées par jeton signé / accès
  restreint, ou simplement non listées ?
- **Raison** : équilibre entre protection du contenu premium et simplicité.
- **Options** : (a) URLs signées par participante ; (b) accès restreint par
  domaine/référent ; (c) non listé sans protection forte.
- **Recommandation provisoire** : (a) — URLs signées, cohérent avec une offre premium.
- **Moment limite** : avant la tranche T9 (Bunny).

## Q5 — Fournisseur et modèle d'API d'IA

- **Question** : quel fournisseur et quel modèle pour l'assistant pédagogique et la
  correction assistée ?
- **Raison** : impacte coût, qualité, confidentialité et encadrement.
- **Options** : (a) un fournisseur unique ; (b) abstraction multi-fournisseurs.
- **Recommandation provisoire** : (b) — prévoir une abstraction pour ne pas se
  verrouiller, décider le fournisseur par ADR au moment de la tranche IA.
- **Moment limite** : avant la tranche T11 (IA).

## Q6 — Périmètre et modèle de tarification de l'offre

- **Question** : quel prix, quelle structure (paiement unique, échelonné,
  abonnement ?) pour l'accès d'un an à l'offre collective ?
- **Raison** : décision **métier** ; ne doit pas être inventée (voir
  [CLAUDE.md](../CLAUDE.md)).
- **Options** : (a) paiement unique ; (b) échelonné ; (c) abonnement annuel.
- **Recommandation provisoire** : à décider par la fondatrice ; aucune valeur ne doit
  être supposée dans le produit tant que la décision n'est pas prise.
- **Moment limite** : avant la tranche T12 (Paiement).

## Q7 — Frontière exacte entre offre collective et offre premium individuelle

- **Question** : quels éléments relèvent de l'offre collective (corrections
  encadrées, lives, communauté) vs de la future offre premium (accompagnement
  individuel de la fondatrice) ?
- **Raison** : la distinction doit rester **claire** pour la promesse et le produit.
- **Options** : (a) frontière figée maintenant ; (b) frontière posée par principes,
  détails à préciser plus tard.
- **Recommandation provisoire** : (b) — poser le principe (collectif vs individuel),
  préciser les détails avec la fondatrice avant le lancement.
- **Moment limite** : avant la bêta (T13).

## Q8 — Portée et modalités de l'intervention des intervenants

- **Question** : comment Teysir (scraping, cold call, suivi commercial) et Rachid
  (setting) contribuent-ils concrètement (contenus enregistrés, lives, corrections) ?
- **Raison** : impacte la production de contenu et le planning des lives.
- **Options** : (a) contenus enregistrés uniquement ; (b) contenus + lives ; (c)
  contenus + lives + corrections ciblées.
- **Recommandation provisoire** : (b) au démarrage, à confirmer avec les intéressés.
- **Moment limite** : avant la production du Niveau 3.

## Q9 — Choix de la CMS / source de contenu éditorial

- **Question** : les cours HTML et missions sont-ils stockés en base, en fichiers
  versionnés, ou via un CMS ?
- **Raison** : impacte l'édition, le versionnage et la charge opérationnelle.
- **Options** : (a) base de données + admin maison ; (b) fichiers versionnés ; (c)
  CMS tiers.
- **Recommandation provisoire** : (a) — base + interface admin, cohérent avec le
  versionnage et la faible charge opérationnelle ; à trancher par ADR.
- **Moment limite** : avant la tranche T5 (Missions et progression).
