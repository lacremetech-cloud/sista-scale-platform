# ROADMAP — Tranches verticales

> Document fondateur. Voir aussi : [PRODUCT-SPEC.md](PRODUCT-SPEC.md) ·
> [ARCHITECTURE.md](ARCHITECTURE.md) · [CURRICULUM-30-DAYS.md](CURRICULUM-30-DAYS.md)

La roadmap est organisée en **tranches verticales** : chaque tranche livre de la
valeur de bout en bout et prépare la suivante. Pour chacune : **objectif · inclus ·
exclu · dépendances · définition de terminé (DoD)**.

> Ordre indicatif. Chaque tranche impliquant une orientation d'architecture doit être
> précédée d'un ADR (voir [adr/](adr/README.md)). **Seule la tranche T1 est engagée à
> ce jour.**

> **Vocabulaire** : les tranches produit sont numérotées **T1…T14** ; elles sont
> distinctes des **Étapes 0 à 8** de la progression pédagogique
> ([CURRICULUM-30-DAYS.md](CURRICULUM-30-DAYS.md)) et des **Parcours Local /
> Infopreneur** (segments de marché).

### Principes transverses (produit ↔ pédagogie commerciale)

Quel que soit l'ordre des tranches, le produit doit soutenir ces principes (voir
[PEDAGOGY.md](PEDAGOGY.md) et [LEARNING-OUTCOMES.md](LEARNING-OUTCOMES.md)) :

- la participante **commence la prospection avant de maîtriser tout le delivery**
  (double rail) ;
- la prospection expose **deux moteurs** (cold call + cold outreach écrit) avec un
  **canal principal + un canal complémentaire** choisis selon la niche ;
- la prospection est **mesurée par des actions contrôlables** (CRM), silences et refus
  contextualisés, relances intégrées ;
- un **diagnostic de prospection** peut aider sans **créer de dépendance** à
  l'assistant.

---

## T1 — Fondation documentaire ✅ (en cours / cette mission)

- **Objectif** : établir et valider les fondations pédagogiques et produit avant tout
  développement.
- **Inclus** : `CLAUDE.md`, `docs/` (vision, pédagogie, résultats, curriculum, spec
  produit, architecture, roadmap, modèle de contenu, questions ouvertes, ADR).
- **Exclu** : tout code applicatif, toute infrastructure, tout secret.
- **Dépendances** : aucune.
- **DoD** : arborescence complète, documents cohérents entre eux, liens relatifs
  valides, aucun secret, PR ouverte vers la branche principale (non fusionnée).

## T2 — Socle applicatif

- **Objectif** : initialiser l'application (squelette Next.js + TypeScript strict +
  Tailwind) sans fonctionnalité métier.
- **Inclus** : projet, conventions, linting, tests, CI de base, page d'accueil /
  manifeste statique.
- **Exclu** : auth, base de données, contenus dynamiques.
- **Dépendances** : T1 validée ; ADR de stack.
- **DoD** : app buildable et déployable en preview, tests et lint verts, accessibilité
  et responsive de base.

## T3 — Authentification

- **Objectif** : créer un compte, se connecter, gérer les rôles.
- **Inclus** : inscription, connexion, rôles (participante, admin, intervenant),
  protection des routes.
- **Exclu** : contenus de mission, paiement.
- **Dépendances** : T2 ; ADR auth (Supabase Auth envisagé).
- **DoD** : parcours création de compte + connexion fonctionnel et sécurisé, aucun
  secret exposé.

## T4 — Étape 0 fonctionnelle

- **Objectif** : rendre jouable l'Étape 0 (manifeste, diagnostic, tableau de bord).
- **Inclus** : manifeste, diagnostic initial, tableau de bord, objectif 30 jours.
- **Exclu** : quiz, livrables, correction (arrivent ensuite).
- **Dépendances** : T3 ; modèle de contenu ([CONTENT-MODEL.md](CONTENT-MODEL.md)).
- **DoD** : une participante complète son diagnostic et voit son tableau de bord.

## T5 — Missions et progression

- **Objectif** : ouvrir une mission, lire un cours HTML, voir la progression, valider
  et débloquer la suivante.
- **Inclus** : rendu de mission (cours HTML, exemples, mindset), états de mission,
  déblocage, progression visible.
- **Exclu** : vidéos hébergées (Bunny), correction humaine.
- **Dépendances** : T4.
- **DoD** : une participante parcourt une mission complète et débloque la suivante.

## T6 — Quiz

- **Objectif** : ajouter les quiz avec correction automatique et feedback immédiat.
- **Inclus** : moteur de quiz, feedback, réessai non punitif.
- **Exclu** : livrables, correction assistée.
- **Dépendances** : T5.
- **DoD** : un quiz est jouable, corrigé automatiquement, intégré à la progression.

## T7 — Livrables

- **Objectif** : déposer un livrable rattaché à des critères de validation.
- **Inclus** : dépôt (texte/fichier/lien), états du livrable, critères visibles.
- **Exclu** : correction assistée/humaine (T8).
- **Dépendances** : T5 ; stockage (Supabase Storage envisagé).
- **DoD** : une participante dépose un livrable et le retrouve dans son suivi.

## T8 — Correction

- **Objectif** : fournir un premier retour (assisté par IA) puis correction humaine
  encadrée.
- **Inclus** : correction assistée (forces / à corriger / prochaine action), file de
  correction côté admin, correction humaine encadrée.
- **Exclu** : accompagnement individuel personnel de la fondatrice (hors offre).
- **Dépendances** : T7 ; ADR IA (posture copilote encadrée).
- **DoD** : un livrable reçoit un premier retour et peut être corrigé par l'équipe.

## T9 — Bunny (vidéos)

- **Objectif** : intégrer les vidéos courtes des missions.
- **Inclus** : lecteur vidéo intégré, contrôle d'accès aux vidéos.
- **Exclu** : production des vidéos (contenu éditorial).
- **Dépendances** : T5 ; ADR vidéo (Bunny Stream envisagé).
- **DoD** : une vidéo s'affiche et se lit dans une mission, accès contrôlé.

## T10 — Administration

- **Objectif** : outiller l'équipe pour éditer le contenu et corriger, à faible charge.
- **Inclus** : édition/versionnage des cours et missions, suivi des livrables,
  correction encadrée, gestion des lives/événements.
- **Exclu** : analytics avancés.
- **Dépendances** : T5, T7, T8.
- **DoD** : un admin crée/édite une mission et traite un livrable de bout en bout.

## T11 — IA

- **Objectif** : déployer l'assistant pédagogique copilote et enrichir la correction
  assistée.
- **Inclus** : assistant contextuel encadré, garde-fous, journalisation.
- **Exclu** : décisions automatiques non supervisées.
- **Dépendances** : T8 ; ADR IA.
- **DoD** : l'assistant répond dans le cadre défini, sans exposer de secret, avec
  vérification humaine possible.

## T12 — Paiement

- **Objectif** : encaisser l'accès à l'offre.
- **Inclus** : Stripe (envisagé), gestion d'accès, factures.
- **Exclu** : tarification finale (décision métier).
- **Dépendances** : T3 ; ADR paiement.
- **DoD** : un achat donne accès à l'offre, sans secret exposé, conforme aux règles de
  sécurité.

## T13 — Bêta

- **Objectif** : ouvrir à un groupe restreint de participantes réelles.
- **Inclus** : parcours Étapes 0 à 2 jouables (Parcours Local), collecte de retours,
  corrections.
- **Exclu** : Étapes 3 à 8 complètes, Parcours Infopreneur.
- **Dépendances** : T4 à T10 (au minimum), contenus des Étapes 0 à 2.
- **DoD** : un groupe bêta réalise le parcours 0-2 avec livrables validés.

## T14 — Lancement

- **Objectif** : ouvrir l'offre plus largement.
- **Inclus** : durcissement (sécurité, observabilité, sauvegardes), contenus étendus,
  support collectif.
- **Exclu** : marque blanche tierce (évolution ultérieure).
- **Dépendances** : T13 concluante.
- **DoD** : offre stable, sécurisée, sauvegardée, avec charge opérationnelle maîtrisée.

---

## Vue synthétique

| Tranche | Thème | Statut |
|---------|-------|--------|
| T1 | Fondation documentaire | En cours |
| T2 | Socle applicatif | À venir |
| T3 | Authentification | À venir |
| T4 | Étape 0 fonctionnelle | À venir |
| T5 | Missions et progression | À venir |
| T6 | Quiz | À venir |
| T7 | Livrables | À venir |
| T8 | Correction | À venir |
| T9 | Bunny (vidéos) | À venir |
| T10 | Administration | À venir |
| T11 | IA | À venir |
| T12 | Paiement | À venir |
| T13 | Bêta | À venir |
| T14 | Lancement | À venir |
