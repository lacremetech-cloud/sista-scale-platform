# Sista Scale — Plateforme

Plateforme pédagogique et opérationnelle de l'incubateur **Sista Scale** : accompagner
une femme dans la construction, de zéro, de sa propre agence de services digitaux de
génération de leads (copywriting · tunnel de vente · publicité Meta · prospection et
closing).

> **État actuel :**
> - **T1 — Fondations documentaires : terminée** (voir [ADR 0001](docs/adr/0001-documentation-before-development.md)).
> - **T2 — Socle applicatif : implémenté, en validation** (Next.js + TypeScript strict +
>   Tailwind, design tokens officiels, page manifeste responsive, tests, CI). Voir
>   [ADR 0002](docs/adr/0002-socle-applicatif-t2.md).
>
> **Non encore intégrés** : Supabase (auth / base / stockage), Bunny (vidéo), Stripe
> (paiement) et l'IA. Ces briques restent des orientations, chacune conditionnée à un
> ADR (voir [docs/ROADMAP.md](docs/ROADMAP.md)). Aucun secret dans le dépôt.

## Application (T2)

Socle **Next.js (App Router) + TypeScript strict + Tailwind CSS**, polices Sora / Inter /
Caveat via `next/font`, design tokens officiels `--ss-*`.

Prérequis : **Node 22** (voir `.nvmrc`).

```bash
npm ci          # installation reproductible
npm run dev     # développement (http://localhost:3000)
npm run lint    # ESLint (config plate)
npm run typecheck  # TypeScript strict (tsc --noEmit)
npm test        # tests Vitest
npm run build   # build de production
```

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
- [docs/OPEN-QUESTIONS.md](docs/OPEN-QUESTIONS.md) — décisions non tranchées
- [docs/adr/](docs/adr/README.md) — décisions d'architecture

## Prochaine étape

Valider T2 (revue + preview), puis dérouler la roadmap tranche par tranche (voir
[docs/ROADMAP.md](docs/ROADMAP.md)) — prochaine tranche **T3 (première boucle
participante complète)**. Chaque orientation d'infrastructure est confirmée par un ADR
avant implémentation.
