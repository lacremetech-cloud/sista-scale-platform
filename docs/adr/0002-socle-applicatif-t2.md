# ADR 0002 — Socle applicatif T2 : Next.js, TypeScript strict, Tailwind, tests et CI

- **Statut** : Accepté
- **Date** : 2026-07-31

## Contexte

La tranche **T2** de la [ROADMAP.md](../ROADMAP.md) initialise l'application et acte les
choix de stack, après validation des fondations documentaires (T1, voir
[ADR 0001](0001-documentation-before-development.md)). L'[ARCHITECTURE.md](../ARCHITECTURE.md)
listait ces orientations comme « à valider par ADR » (🟡). Le présent ADR **confirme**
le socle frontend, l'outillage de qualité et le déploiement, **sans** engager les
briques des tranches ultérieures (Supabase, Bunny, Stripe, IA), qui feront l'objet
d'ADR dédiés le moment venu.

## Décision

Pour le socle applicatif V1 (versions réellement retenues) :

- **Next.js 16 (App Router)** — **version Active LTS** ; rendu serveur, routage,
  `next/font`. Next 16 supprime `next lint` : le lint passe par la **configuration
  ESLint plate** (`eslint.config.mjs`) et `eslint .`.
- **React 19 / React DOM 19**.
- **ESLint 9** avec `eslint-config-next` (config plate).
- **TypeScript strict** (`strict: true`, plus `noUnusedLocals` / `noUnusedParameters`).
- **Tailwind CSS 3.4** (dernier correctif) — **maintien temporaire de la v3** pour la
  stabilité de T2. La migration vers Tailwind 4 est **explicitement reportée** (elle
  changerait la configuration et le pipeline PostCSS) ; elle fera l'objet d'une décision
  ultérieure.
- **Design tokens officiels** `--ss-*` centralisés dans `app/globals.css` (valeurs
  canoniques + canaux RGB dérivés pour l'opacité), consommés par Tailwind (voir
  [PRODUCT-SPEC.md](../PRODUCT-SPEC.md) §16 bis).
- **`next/font`** pour **Sora**, **Inter** et **Caveat** (auto-hébergement). Sora est
  chargé **jusqu'à 800** (l'axe Google Sora plafonne à 800 ; pas de graisse 900
  synthétique).
- **Vitest + Testing Library + jsdom** pour les tests de composants et de page.
- **GitHub Actions** pour la CI : `lint → typecheck → test → build`.
- **`engines.node = 22.x`** + `.nvmrc` (Node 22).
- **Sécurité des dépendances** : `overrides` npm pour `postcss` (≥ 8.5.18) et `sharp`
  (≥ 0.35.0) afin de purger les vulnérabilités HIGH transitives ; `npm audit --omit=dev`
  ne remonte aucune vulnérabilité HIGH/CRITICAL.
- **Vercel** comme cible de déploiement (preview par branche), lorsque l'accès est
  configuré (**preview encore à connecter**).

**Contraintes respectées** : accessibilité (contraste WCAG AA, navigation clavier,
ARIA, `prefers-reduced-motion`), responsive mobile d'abord, aucun secret, aucune
réutilisation d'artefact de la page opt-in (script/formulaire Systeme.io, popup, URLs
juridiques, hacks CSS, logo base64, structure no-scroll).

## Conséquences

**Positives**
- Un socle typé, testé et vérifié en CI dès la première tranche applicative.
- Des design tokens uniques, cohérents avec la marque, prêts pour la thématisation
  (marque blanche préparée, non construite).
- Un rendu premium fidèle à la direction artistique, sans dette technique importée.

**Négatives / coûts**
- Dépendance à l'écosystème Next/Vercel (acceptée pour la V1).
- `next/font` récupère les polices au build : nécessite un accès réseau au build.

**Suivis nécessaires**
- ADR ultérieurs pour l'authentification, la base de données (Supabase), la vidéo
  (Bunny), le paiement (Stripe) et l'IA, au fil des tranches T3+.

## Alternatives envisagées

- **Vite + SPA React** : rejeté — moins adapté au rendu serveur et au SEO de la page
  marque, et à l'évolution vers des pages de cours.
- **Tailwind v4** : écarté pour la V1 au profit de la v3.4 (configuration éprouvée,
  intégration `content` classique) ; réévaluable plus tard.
- **Jest** : remplacé par **Vitest** (démarrage rapide, config unifiée avec l'écosystème
  Vite/ESM).
