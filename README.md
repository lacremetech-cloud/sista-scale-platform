# Sista Scale — Plateforme

Plateforme pédagogique et opérationnelle de l'incubateur **Sista Scale** : accompagner
une femme dans la construction, de zéro, de sa propre agence de services digitaux de
génération de leads (copywriting · tunnel de vente · publicité Meta · prospection et
closing).

> **État actuel :**
> - **T1 — Fondations documentaires : terminée** (voir [ADR 0001](docs/adr/0001-documentation-before-development.md)).
> - **T2 — Socle applicatif : terminé** (Next.js + TypeScript strict + Tailwind, design
>   tokens officiels, page manifeste responsive, tests, CI). Voir
>   [ADR 0002](docs/adr/0002-socle-applicatif-t2.md).
> - **T3 — Première boucle participante : implémentée, en revue** (auth Supabase, diagnostic,
>   tableau de bord, mission, cours, quiz, livrable, feedback, validation de compétence,
>   déblocage ; persistance Postgres sous RLS). Voir
>   [ADR 0003](docs/adr/0003-supabase-auth-data-t3.md).
>
> **Non encore intégrés** : Supabase **Storage / Realtime**, Bunny (vidéo), Stripe
> (paiement), e-mail transactionnel et l'IA. Ces briques restent des orientations,
> chacune conditionnée à un ADR (voir [docs/ROADMAP.md](docs/ROADMAP.md)). Aucun secret
> dans le dépôt ; le build compile **sans secret**.

## Application

Socle **Next.js (App Router) + TypeScript strict + Tailwind CSS**, polices Sora / Inter /
Caveat via `next/font`, design tokens officiels `--ss-*`. La tranche T3 ajoute
l'**authentification Supabase** (email/mot de passe), la **persistance sous RLS** et la
**première boucle participante** (diagnostic → mission → cours → quiz → livrable →
feedback → validation → déblocage).

Prérequis : **Node 22** (voir `.nvmrc`).

```bash
npm ci          # installation reproductible
npm run dev     # développement (http://localhost:3000)
npm run lint    # ESLint (config plate)
npm run typecheck  # TypeScript strict (tsc --noEmit)
npm test        # tests Vitest
npm run build   # build de production (compile sans secret)
```

### Configuration Supabase (T3)

L'application lit deux variables d'environnement **au runtime** (jamais au build) :

```bash
cp .env.example .env.local   # puis renseigner les valeurs (jamais committées)
```

- `NEXT_PUBLIC_SUPABASE_URL` — URL du projet Supabase.
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` — clé **publiable** (jamais de clé de service).

Sans ces variables, le build et les tests réussissent quand même ; les pages protégées
nécessitent une session valide au runtime. La migration à appliquer se trouve dans
`supabase/migrations/`. Voir [ADR 0003](docs/adr/0003-supabase-auth-data-t3.md).

## Documents fondateurs

À lire avant tout travail produit ou technique :

- [CLAUDE.md](CLAUDE.md) — règles permanentes du projet
- [docs/VISION.md](docs/VISION.md) — mission, positionnement, marque blanche
- [docs/PEDAGOGY.md](docs/PEDAGOGY.md) — principes d'apprentissage
- [docs/LEARNING-OUTCOMES.md](docs/LEARNING-OUTCOMES.md) — compétences observables
- [docs/CURRICULUM-30-DAYS.md](docs/CURRICULUM-30-DAYS.md) — Étapes 0 à 8
- [docs/PRODUCT-SPEC.md](docs/PRODUCT-SPEC.md) — spécification produit V1
- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) — architecture (socle frontend acté ; back-end à venir)
- [docs/ROADMAP.md](docs/ROADMAP.md) — tranches verticales
- [docs/CONTENT-MODEL.md](docs/CONTENT-MODEL.md) — modèle éditorial cours / mission
- [docs/METRICS.md](docs/METRICS.md) — indicateurs pédagogie / produit / opérations
- [docs/AUDIENCE-AND-MESSAGE.md](docs/AUDIENCE-AND-MESSAGE.md) — audience et message (statuts)
- [docs/COMPETITIVE-BENCHMARK.md](docs/COMPETITIVE-BENCHMARK.md) — benchmark concurrentiel
- [docs/EDITORIAL-STANDARDS.md](docs/EDITORIAL-STANDARDS.md) — standards éditoriaux
- [docs/OPEN-QUESTIONS.md](docs/OPEN-QUESTIONS.md) — décisions non tranchées
- [docs/adr/](docs/adr/README.md) — décisions d'architecture

## Prochaine étape

Revoir T3 (revue + preview), **provisionner le projet Supabase distant** et confirmer
l'intégration (voir [Q13 des questions ouvertes](docs/OPEN-QUESTIONS.md)), puis dérouler
la roadmap tranche par tranche (voir [docs/ROADMAP.md](docs/ROADMAP.md)) — prochaine
tranche **T4 (alpha pédagogique, 3 à 5 testeuses)**. Chaque orientation d'infrastructure
est confirmée par un ADR avant implémentation.
