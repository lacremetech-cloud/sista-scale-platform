# ROADMAP — Tranches verticales

> Document fondateur. Voir aussi : [PRODUCT-SPEC.md](PRODUCT-SPEC.md) ·
> [ARCHITECTURE.md](ARCHITECTURE.md) · [CURRICULUM-30-DAYS.md](CURRICULUM-30-DAYS.md) ·
> [METRICS.md](METRICS.md)

La roadmap est organisée en **tranches verticales** : chaque tranche livre un
**résultat utilisable** de bout en bout et prépare la suivante. Pour chacune :
**objectif · inclus · exclu · dépendances · définition de terminé (DoD)**.

> Ordre indicatif. Chaque tranche impliquant une orientation d'architecture doit être
> précédée d'un ADR (voir [adr/](adr/README.md)). **T1 et T2 sont terminées (fusionnées
> dans `main`) ; T3 est implémentée sur sa branche et en revue ; les tranches suivantes
> ne sont pas engagées.**

> **Vocabulaire** : les tranches produit sont numérotées **T1…T13** ; elles sont
> distinctes des **Étapes 0 à 8** de la progression pédagogique
> ([CURRICULUM-30-DAYS.md](CURRICULUM-30-DAYS.md)) et des **Parcours Local /
> Infopreneur** (segments de marché).

### Principe directeur : une vraie boucle avant l'extension

On ne découpe **pas** horizontalement (toutes les missions, puis tous les quiz, puis
toutes les corrections…). On livre d'abord une **première boucle participante complète**
sur une **mission complète** (T3), on la **teste** (T4), **puis** on étend. Le produit doit
soutenir en continu le **double rail** (commercial + delivery), les **modes Terrain /
Laboratoire** et la distinction **preuve de compétence / résultat terrain** (voir
[PEDAGOGY.md](PEDAGOGY.md)).

---

## T1 — Fondations documentaires ✅ (terminée)

- **Objectif** : établir et valider les fondations pédagogiques et produit avant tout
  développement.
- **Inclus** : `CLAUDE.md`, `docs/` (vision, pédagogie, résultats, curriculum, spec
  produit, architecture, roadmap, modèle de contenu, métriques, questions ouvertes, ADR).
- **Exclu** : tout code applicatif, toute infrastructure, tout secret.
- **Dépendances** : aucune.
- **DoD** : documents validés, cohérents, liens valides, aucun secret. **Fusionnée dans
  `main`.**

## T2 — Socle visuel et ADR techniques ✅ (terminée)

- **Objectif** : initialiser l'application et acter les choix de stack.
- **Inclus** : **Next.js 16**, **TypeScript strict**, **Tailwind 3**, conventions,
  tests (Vitest) et **CI** (GitHub Actions), **page manifeste** responsive, **design
  tokens officiels** `--ss-*`, ADR technique ([ADR 0002](adr/0002-socle-applicatif-t2.md)).
- **Exclu** : auth, contenus dynamiques, **aucun multitenant complet**.
- **Dépendances** : T1 ; ADR de stack (acté).
- **DoD** : app buildable, lint/typecheck/tests/build verts, accessibilité (WCAG AA de
  base) et responsive, tokens de marque en place. **Fusionnée dans `main`** ; preview
  Vercel connectée.

## T3 — Première boucle participante complète 🔄 (implémentée, en revue)

- **Objectif** : rendre jouable une **première boucle de bout en bout** sur **une
  mission complète de l'Étape 0**, testable par une utilisatrice.
- **Inclus** : **authentification Supabase** (email/mot de passe) ; **diagnostic**
  d'entrée ; tableau de bord minimal ; page de mission (`comprendre-le-modele`) ; cours
  rendu ; quiz minimal (seuil 80 %, réessayable) ; **livrable texte** (brouillon +
  soumission) ; **feedback minimal honnête** ; **validation d'une compétence**
  (`understand_service_model`) ; **déblocage** des missions dont les prérequis sont
  validés. **Persistance via Postgres sous RLS** ([ADR 0003](adr/0003-supabase-auth-data-t3.md)).
- **Exclu** : vidéos hébergées, correction IA, paiement, administration riche, e-mail
  transactionnel, upload de fichiers, Storage/Realtime, multitenant.
- **Dépendances** : T2 ; [ADR 0003](adr/0003-supabase-auth-data-t3.md) (Supabase Auth +
  base) ; [CONTENT-MODEL.md](CONTENT-MODEL.md).
- **DoD** : une utilisatrice enchaîne compte → diagnostic → tableau de bord → mission →
  cours → quiz → livrable → feedback → validation de compétence → déblocage. Build **sans
  secret**, RLS active, aucune clé privilégiée dans l'application. **Connexion à un projet
  Supabase distant à confirmer** avant premier test réel (voir
  [OPEN-QUESTIONS.md](OPEN-QUESTIONS.md)).

## T4 — Alpha pédagogique

- **Objectif** : valider la compréhension réelle avant d'étendre.
- **Inclus** : **3 à 5 testeuses** ; observation de la compréhension ; **mesure du
  temps** ; identification des blocages ; corrections.
- **Exclu** : extension des contenus tant que les blocages majeurs ne sont pas corrigés.
- **Dépendances** : T3.
- **DoD** : retours collectés et analysés, blocages majeurs corrigés, décision
  d'extension prise sur données.

## T5 — Étapes 0 à 2 complètes

- **Objectif** : livrer le socle pédagogique du Parcours Local (Étapes 0-2).
- **Inclus** : contenus ; **diagnostic** ; missions ; **offre** ; premiers livrables ;
  **file de correction simple** ; administration **minimale nécessaire**.
- **Exclu** : Étapes 3-8, Parcours Infopreneur, correction IA avancée.
- **Dépendances** : T4 ; [CURRICULUM-30-DAYS.md](CURRICULUM-30-DAYS.md).
- **DoD** : une participante réalise les Étapes 0 à 2 avec livrables et corrections
  simples.

## T6 — Vidéos et livrables enrichis

- **Objectif** : enrichir les missions (vidéo, fichiers) et les notifications utiles.
- **Inclus** : **Bunny** ; **contrôle d'accès** aux vidéos ; **fichiers privés** si
  besoin ; **notifications essentielles**.
- **Exclu** : correction IA (T7), paiement.
- **Dépendances** : T5 ; ADR vidéo (Bunny) et stockage.
- **DoD** : une mission affiche une vidéo à accès contrôlé et accepte un livrable
  fichier privé.

## T7 — Assistance et correction IA

- **Objectif** : déployer la correction assistée et l'assistant, sous garde-fous.
- **Inclus** : **rubriques (grilles) versionnées** ; **garde-fous** ; **escalade
  humaine** (confiance faible) ; **coûts et journalisation**.
- **Exclu** : validation autonome d'un livrable critique par l'IA.
- **Dépendances** : T5 ; ADR IA.
- **DoD** : l'IA produit un retour sur grille versionnée, escalade en cas de doute,
  coûts et logs suivis ; jamais de validation seule d'un livrable critique.

## T8 — Bêta du socle

- **Objectif** : éprouver le socle (Étapes 0-2) avec de vraies participantes.
- **Inclus** : **participantes réelles** ; Étapes 0 à 2 ; **collecte des données
  pédagogiques** ; **validation de la charge opérationnelle**.
- **Exclu** : Étapes 3-8, paiement automatisé.
- **Dépendances** : T5, T6, T7.
- **DoD** : un groupe bêta réalise les Étapes 0-2 ; métriques collectées ; charge
  opérationnelle mesurée et soutenable.

## T9 — Rail commercial

- **Objectif** : livrer les Étapes 3 et 4 (prospection et vente).
- **Inclus** : **Étapes 3 et 4** ; **cold call** ; **cold outreach** ; **CRM de
  prospection** ; **setting** ; **closing**.
- **Exclu** : delivery (rail parallèle, T10).
- **Dépendances** : T8.
- **DoD** : une participante prospecte (deux moteurs), suit dans le CRM, et valide la
  compétence de vente (simulation) — indépendamment du delivery.

## T10 — Rail delivery Laboratoire

- **Objectif** : livrer les Étapes 5 à 8 en **Mode Laboratoire** (cas-écoles).
- **Inclus** : **Étapes 5 à 8** ; **cas-écoles** ; **étude marketing** ; **funnel** ;
  **publicités** ; **CRM** ; **pilotage simulé**.
- **Exclu** : dépendance à un client réel signé.
- **Dépendances** : T8 ; dossiers de cas-écoles ([CONTENT-MODEL.md](CONTENT-MODEL.md)).
- **DoD** : une participante réalise le delivery complet sur cas-école et valide les
  compétences sans avoir signé de client.

## T11 — Mode Terrain

- **Objectif** : permettre de basculer le delivery sur un **vrai client**.
- **Inclus** : **remplacement des cas-écoles par un dossier client réel** ;
  **onboarding** ; **suivi** ; **reporting** ; **amélioration**.
- **Exclu** : automatisation avancée non nécessaire.
- **Dépendances** : T10.
- **DoD** : une participante ayant signé convertit ses livrables Laboratoire en
  livrables Terrain et pilote un système réel.

## T12 — Paiement et gestion automatisée des accès

- **Objectif** : encaisser et gérer les accès, **seulement lorsque nécessaire**.
- **Inclus** : paiement (Stripe envisagé) et gestion d'accès automatisée **si le besoin
  est avéré**. Au **lancement initial**, le paiement peut rester **externe** et l'accès
  attribué **manuellement** ou via une **automatisation simple**.
- **Exclu** : modalités commerciales définitives (décision métier, voir
  [OPEN-QUESTIONS.md](OPEN-QUESTIONS.md)).
- **Dépendances** : T3 ; ADR paiement.
- **DoD** : un accès payé est provisionné (manuel/automatisé), sans secret exposé,
  conforme aux règles de sécurité.

## T13 — Lancement contrôlé

- **Objectif** : ouvrir de façon maîtrisée.
- **Inclus** : **sécurité** ; **observabilité** ; **sauvegardes** ; **contenus
  essentiels** ; **support collectif** ; **charge opérationnelle mesurée**.
- **Exclu** : **Parcours Infopreneur** et **véritable système de marque blanche**
  (évolutions ultérieures).
- **Dépendances** : T8 à T12 selon périmètre de lancement.
- **DoD** : offre stable, sécurisée, sauvegardée, support collectif en place, charge
  opérationnelle sous contrôle.

---

## Évolutions ultérieures (hors roadmap V1)

- **Parcours Infopreneur** (spécialisation avancée) ;
- **véritable système de marque blanche** (multitenancy, portail multi-marques) —
  seulement avec un client marque blanche réel.

## Vue synthétique

| Tranche | Résultat | Statut |
|---------|----------|--------|
| T1 | Fondations documentaires | Terminée |
| T2 | Socle visuel + ADR techniques | Terminée |
| T3 | Première boucle participante complète | Implémentée, en revue |
| T4 | Alpha pédagogique (3-5 testeuses) | À venir |
| T5 | Étapes 0 à 2 complètes | À venir |
| T6 | Vidéos et livrables enrichis | À venir |
| T7 | Assistance et correction IA | À venir |
| T8 | Bêta du socle | À venir |
| T9 | Rail commercial (Étapes 3-4) | À venir |
| T10 | Rail delivery Laboratoire (Étapes 5-8) | À venir |
| T11 | Mode Terrain | À venir |
| T12 | Paiement et accès automatisés | À venir |
| T13 | Lancement contrôlé | À venir |
