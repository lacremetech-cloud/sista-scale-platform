# ARCHITECTURE — Socle frontend et boucle participante actés, extensions à venir

> Document fondateur. Le **socle frontend (T2)** est **implémenté** (Next.js,
> TypeScript strict, Tailwind, design tokens, tests, CI). La **tranche T3** ajoute
> l'**authentification et la persistance** (Supabase Auth + Postgres sous RLS, voir
> [ADR 0003](adr/0003-supabase-auth-data-t3.md)). Les autres briques back-end
> (stockage/fichiers, vidéo, emails, paiement, IA) **ne sont pas encore intégrées** et
> restent des orientations. Voir aussi : [PRODUCT-SPEC.md](PRODUCT-SPEC.md) ·
> [ROADMAP.md](ROADMAP.md) · [adr/README.md](adr/README.md) ·
> [OPEN-QUESTIONS.md](OPEN-QUESTIONS.md)

## Statut des décisions

Ce document distingue clairement :

- ✅ **Actée et implémentée** : présente dans le code (tranches T2–T3).
- 🟡 **Orientation à valider** : proposée, à confirmer par un ADR avant implémentation.

## Décisions actées et implémentées (T2–T3)

- ✅ **Documentation avant développement** : fondations validées (voir
  [ADR 0001](adr/0001-documentation-before-development.md)).
- ✅ **Frontend Next.js (App Router) + TypeScript strict + Tailwind CSS** — implémenté
  (voir [ADR 0002](adr/0002-socle-applicatif-t2.md)).
- ✅ **Design tokens officiels `--ss-*`** centralisés (`app/globals.css` → Tailwind).
- ✅ **Authentification Supabase (email/mot de passe) + Postgres sous RLS** — implémenté
  en T3 (voir [ADR 0003](adr/0003-supabase-auth-data-t3.md)) : accès via clé publiable
  uniquement, aucune clé privilégiée dans l'application, aucun accès anonyme aux données
  personnelles, build **sans secret**. **Connexion à un projet distant à confirmer** (Q13).
- ✅ **Tests (Vitest) et CI (GitHub Actions : lint → typecheck → test → build)** — en place.
- ✅ **Accessibilité de base** (contraste WCAG AA, focus clavier, ARIA,
  `prefers-reduced-motion`) et **responsive mobile d'abord**.
- ✅ **Vercel** retenu comme hébergement — preview connectée.
- 🟡 **Compatibilité marque blanche** : design tokens + textes configurables
  (`lib/brand.ts`) en place ; multitenancy/portail **hors périmètre**.

## Vue d'ensemble

```
Participante / Admin (navigateur, mobile d'abord)
        │
        ▼
Frontend  (Next.js + TypeScript strict + Tailwind CSS)   ✅ implémenté (T2)
        │
        ▼
Backend / API  (Server Actions + routes serveur Next.js)  ✅ T3 (boucle participante)
        │
        ├── Auth            (Supabase Auth)               ✅ T3 (email/mot de passe)
        ├── Base de données (Supabase PostgreSQL + RLS)   ✅ T3
        ├── Stockage        (Supabase Storage)            🟡
        ├── Vidéos          (Bunny Stream)                🟡
        ├── Emails          (Resend)                      🟡
        ├── Communauté      (Discord)                     🟡
        ├── Paiements       (Stripe — tranche ultérieure) 🟡
        └── IA              (API d'IA — copilote encadré) 🟡
        │
        ▼
Hébergement / déploiement  (Vercel)                       ✅ retenu · preview connectée
```

## Composants

### Frontend ✅ (implémenté, T2)
- **Next.js 16 (App Router)**, **TypeScript strict**, **Tailwind CSS 3** — en place.
- Contraintes respectées dès le départ : **accessibilité** (contraste WCAG AA, clavier,
  ARIA, `prefers-reduced-motion`), **responsive mobile d'abord**, sobriété visuelle,
  thématisation marque blanche (tokens + `lib/brand.ts`).
- **Format d'auteur ≠ format affiché** : la participante lit un **cours riche rendu en
  HTML**, mais le contenu est **rédigé et versionné au format d'auteur** (Markdown/MDX
  ou données structurées **dans Git**, orientation V1), **pas** en HTML brut. Rendu sûr
  (assainissement) à prévoir. Voir [CONTENT-MODEL.md](CONTENT-MODEL.md).

### Backend / API ✅ (T3)
- Logique côté serveur via les **Server Actions** et **routes serveur** de Next.js
  (auth, diagnostic, quiz, livrable, validation).
- **Séparation nette** : logique métier **pure** (`lib/domain/`, testée sans IO), accès
  données scopés par utilisateur (`lib/data/`), présentation (composants).
- **Chaque page protégée vérifie l'utilisateur côté serveur** (`supabase.auth.getUser()`) ;
  le `proxy.ts` (convention Next.js 16) rafraîchit la session sans être l'unique contrôle.

### Authentification ✅ (T3)
- **Supabase Auth**, **email + mot de passe** uniquement pour T3 (pas de fournisseur
  social, pas de MFA). Confirmation d'e-mail via `app/auth/callback`.
- Accès applicatif par **clé publiable** uniquement ; **aucune clé privilégiée** dans
  l'application.
- Gestion des rôles à venir (participante en T3 ; administrateur/équipe, intervenant
  ultérieurement).
- Voir [ADR 0003](adr/0003-supabase-auth-data-t3.md).

### Base de données ✅ (T3)
- **PostgreSQL via Supabase** pour l'**état de la participante**. Six tables :
  `profiles`, `participant_diagnostics`, `mission_progress`, `quiz_attempts`,
  `mission_submissions`, `competency_validations`.
- **Row Level Security activée sur toutes les tables** : chaque participante n'accède
  qu'à ses propres lignes (`(select auth.uid())`). Droits **révoqués pour `anon`**,
  **accordés à `authenticated`** ; aucune politique publique permissive.
- Le **contenu éditorial** (cours, missions) vit **hors base**, versionné dans Git
  (modules TypeScript typés en T3) ; la base porte l'**état**, pas le contenu source.
- Le modèle de données reflète [CONTENT-MODEL.md](CONTENT-MODEL.md).
- **Règle permanente** : ne jamais modifier une migration déjà appliquée ; toute
  évolution passe par une nouvelle migration (voir [CLAUDE.md](../CLAUDE.md)). Migrations
  dans `supabase/migrations/`.

### Stockage 🟡
- **Stockage privé** (Supabase Storage envisagé) pour les **médias et fichiers de
  livrables**.
- Contrôle d'accès par rôle ; **pas d'exposition publique par défaut**.

### Vidéos 🟡
- **Bunny Stream** envisagé pour l'hébergement et la lecture des vidéos courtes
  intégrées aux missions.
- Intégration via lecteur embarqué ; contrôle d'accès à définir (voir
  [OPEN-QUESTIONS.md](OPEN-QUESTIONS.md)).

### Emails 🟡
- **Resend** envisagé pour les emails transactionnels (compte, notifications de
  correction, rappels).

### Communauté 🟡
- **Discord** envisagé pour la communauté et l'entraide (étape « demander à la
  communauté » du protocole d'autonomie).

### Paiements (futurs) 🟡
- **Stripe** envisagé, mais **hors** de la première tranche applicative (voir
  [ROADMAP.md](ROADMAP.md)). Aucune configuration pendant la fondation.

### IA 🟡
- **API d'IA** pour l'assistant pédagogique et la correction assistée.
- Posture **copilote** : encadrement des prompts, vérification par la participante,
  jamais de substitution au jugement (voir [PEDAGOGY.md](PEDAGOGY.md)).
- Clés d'API en variables d'environnement uniquement ; jamais committées.

### Administration 🟡
- Interface d'édition de contenu, de suivi des livrables et de correction encadrée.
- Conçue pour **limiter la charge opérationnelle** de la fondatrice et de l'équipe
  (automatisations, correction assistée, contenus réutilisables).

## Exigences transversales

### Sécurité 🟡
- Moindre privilège, protection des routes admin, validation des entrées.
- **Aucun secret** dans le dépôt ; usage exclusif de variables d'environnement.
- Assainissement du HTML éditorial rendu.

### Observabilité 🟡
- Journalisation applicative et suivi d'erreurs (outil à décider).
- Indicateurs produit sobres (progression, complétion) sans surveillance intrusive.

### Sauvegardes 🟡
- Sauvegardes régulières de la base et du stockage (stratégie à définir avec le
  fournisseur retenu).

### Environnements 🟡
- **local** : développement sur poste, données de test uniquement.
- **preview** : environnement de prévisualisation par branche (déploiements de PR).
- **production** : environnement stable, secrets isolés, sauvegardes actives.
- Aucune donnée réelle sensible en local ou en preview.

## Principe directeur : faible charge opérationnelle

L'architecture doit servir un objectif produit : **limiter la dépendance à
l'intervention quotidienne de l'équipe** (voir [VISION.md](VISION.md)). Cela oriente
vers : contenus réutilisables et versionnés, correction assistée par IA en première
ligne, automatisations d'emails et de progression, et administration efficace.

## Compatibilité marque blanche 🟡

La compatibilité marque blanche est **préparée**, pas **construite** en V1.

**Prévu en V1** :
- **design tokens** (couleurs, typographie, logo) ;
- **textes de marque configurables** ;
- **séparation** nette entre « contenu générique réutilisable » et « personnalisation
  de marque » ;
- le cœur générique n'emploie pas de langage religieux (voir [VISION.md](VISION.md)).

### Direction artistique et design tokens ✅ (implémenté, T2)

- La **palette et la typographie officielles** (Sora / Inter / Caveat, tokens
  `--ss-*`) sont définies dans [PRODUCT-SPEC.md](PRODUCT-SPEC.md) (§16 bis) et
  **centralisées** dans `app/globals.css` (valeurs canoniques + canaux RGB dérivés),
  consommées par Tailwind. C'est la **seule** source de vérité.
  Aucune nouvelle couleur structurante sans justification ; variations d'opacité
  autorisées.
- **Source d'inspiration** : la référence visuelle officielle (page opt-in
  `optin_sio_responsive.html`) est une **référence de design, pas une base technique à
  copier**. Ne **jamais** réutiliser : script/formulaire Systeme.io, popup opt-in, URLs
  juridiques de la page, hacks CSS propres à Systeme.io, logo en base64, structure
  no-scroll de landing, textes commerciaux non validés.
- **Effets** (halos mauves, badges pilule, CTA dégradé, bordures translucides)
  implémentés comme **utilitaires thématisables**, **plus discrets** dans les espaces de
  travail (voir [PRODUCT-SPEC.md](PRODUCT-SPEC.md)).
- **Accessibilité (contrainte forte)** : **contraste WCAG AA** pour le texte
  (attention aux tons `muted` / `muted-2` sur fond sombre, réservés au secondaire) ;
  navigation clavier et ARIA ; **respect de `prefers-reduced-motion`** pour toutes les
  animations ; aucun effet décoratif qui nuit à la lisibilité des cours longs.
- Ces éléments sont une **spécification** : rien n'est implémenté pendant la phase de
  fondation (mise en œuvre en tranche **T2**, voir [ROADMAP.md](ROADMAP.md)).

**Explicitement hors V1** :
- **pas de multitenancy complet** ;
- **pas de portail multi-marques** ;
- **aucune complexité technique anticipée** sans **client marque blanche réel**.

> Chaque orientation 🟡 ci-dessus devra faire l'objet d'un ADR argumenté avant
> implémentation.
