# ADR 0003 — Authentification et persistance T3 : Supabase Auth + Postgres (RLS)

- **Statut** : Accepté
- **Date** : 2026-07-31

## Contexte

La tranche **T3** de la [ROADMAP.md](../ROADMAP.md) rend jouable une **première boucle
participante complète** : créer un compte → faire un diagnostic → tableau de bord →
ouvrir une mission → lire le cours → répondre au quiz → faire l'exercice → déposer un
livrable → recevoir un feedback minimal honnête → valider une compétence → débloquer
les missions dont les prérequis sont désormais validés.

Cette boucle exige, pour la **première fois** dans le projet, de **persister l'état de
la participante** (diagnostic, progression, tentatives de quiz, livrables, compétences
validées) et donc de l'**authentifier**. L'[ARCHITECTURE.md](../ARCHITECTURE.md) listait
Supabase comme orientation « à valider par ADR » (🟡). Le [CLAUDE.md](../../CLAUDE.md)
(§5) impose qu'aucune base ne soit créée tant qu'un ADR ne l'a pas actée. Le présent ADR
acte ce choix pour T3.

## Décision

Pour l'authentification et la persistance de la V1 :

- **Supabase Auth** (email + mot de passe uniquement pour T3 ; pas de fournisseur
  social, pas de MFA à ce stade).
- **Supabase Postgres** comme base de données, avec **Row Level Security (RLS) activée
  sur toutes les tables de données personnelles**. Chaque participante n'accède qu'à
  ses propres lignes, via des politiques fondées sur `(select auth.uid())`.
- **Accès applicatif via `@supabase/supabase-js` + `@supabase/ssr`** (sessions par
  cookies, compatibles rendu serveur). La session est rafraîchie dans un fichier
  **`proxy.ts`** (convention **Next.js 16**, qui remplace `middleware.ts`), mais le
  `proxy` **n'est pas** l'unique contrôle de sécurité : **chaque page protégée vérifie
  l'utilisateur côté serveur** (`supabase.auth.getUser()`), et la RLS constitue la
  défense de fond côté base.
- **Aucune clé privilégiée / de rôle administrateur dans l'application.** Le code
  n'utilise que l'URL du projet et la **clé publiable** (`publishable`), exposées via
  `NEXT_PUBLIC_SUPABASE_URL` et `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`. Aucune clé de
  service n'est référencée, ni committée, ni requise par le build.
- **Aucun accès anonyme aux données personnelles** : les droits sont **révoqués pour le
  rôle `anon`** et **accordés au rôle `authenticated`** uniquement ; aucune politique
  permissive publique (`using (true)`), aucun grant à `public`.
- **Contenu versionné dans le dépôt** (modules TypeScript typés pour T3 ; MDX possible
  ultérieurement) — **pas de CMS**. Le cours, le quiz et les cas obligatoires vivent
  dans le code, pas dans la base.
- **Le build et la CI compilent sans secret** : les variables d'environnement ne sont
  lues qu'au **runtime** ; les pages protégées sont `dynamic = "force-dynamic"` ; le
  `proxy` est un passe-plat inerte si l'environnement Supabase est absent. Aucun secret
  n'est nécessaire pour `lint`, `typecheck`, `test` ou `build`.
- **Migrations SQL versionnées** dans `supabase/migrations/` — une migration ne se
  modifie jamais après application ; toute évolution passe par une **nouvelle**
  migration ([CLAUDE.md](../../CLAUDE.md) §5).

**Modèle de données T3** (voir [CONTENT-MODEL.md](../CONTENT-MODEL.md)) : six tables —
`profiles`, `participant_diagnostics`, `mission_progress`, `quiz_attempts`,
`mission_submissions`, `competency_validations` — toutes sous RLS, indexées sur
`user_id`, avec contraintes d'unicité (`(user_id, mission_slug)`,
`(user_id, competency_key)`).

**Périmètre exclu de T3** (feront l'objet d'ADR ultérieurs) : Supabase Storage,
Realtime, fonctions Edge, envoi d'e-mails (Resend), vidéo (Bunny), paiement (Stripe),
IA. Aucune de ces briques n'est activée ici.

## Conséquences

**Positives**
- Une boucle participante réellement persistée, testable de bout en bout.
- La sécurité repose sur **plusieurs couches** : vérification serveur par page + RLS en
  base + absence de clé privilégiée dans l'application.
- Le build reste **sans secret**, donc reproductible en CI et en preview.
- Le contenu reste dans le dépôt (revue par PR, versionné, sans dépendance CMS).

**Négatives / coûts**
- Dépendance à Supabase pour l'auth et la base (acceptée pour la V1).
- La **connexion à un vrai projet Supabase distant reste à confirmer** : sans projet
  provisionné, la boucle est vérifiée par des tests unitaires et des doublures, pas par
  une intégration distante réelle (voir [OPEN-QUESTIONS.md](../OPEN-QUESTIONS.md)).
- Email/mot de passe implique une confirmation d'e-mail à gérer (flux `auth/callback`).

**Suivis nécessaires**
- Provisionner le projet Supabase, appliquer la migration, renseigner les variables
  d'environnement en preview/production, et **confirmer l'intégration distante**.
- ADR ultérieurs pour Storage, e-mail, vidéo, paiement et IA au fil des tranches T5+.

## Alternatives envisagées

- **Auth « maison » (sessions + hachage)** : rejetée — surface de sécurité à maintenir,
  sans bénéfice face à un fournisseur éprouvé.
- **Clé de service côté serveur pour contourner la RLS** : rejetée — contredit le
  principe « aucune clé privilégiée dans l'application » et « aucun accès aux données
  d'autrui ». La RLS + la clé publiable suffisent au périmètre T3.
- **CMS externe pour le contenu** : écarté pour la V1 — le contenu versionné en dépôt
  est plus simple, revu par PR, sans dépendance ni coût supplémentaire.
- **NextAuth / Auth.js** : écarté — Supabase Auth s'intègre nativement avec la base
  Postgres et la RLS retenues, évitant une seconde brique d'infrastructure.
