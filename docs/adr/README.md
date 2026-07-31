# Architecture Decision Records (ADR)

Ce dossier regroupe les **décisions d'architecture** du projet Sista Scale. Un ADR
capture une décision structurante, son contexte et ses conséquences, afin de garder
une trace claire des choix engageants.

## Qu'est-ce qu'un ADR ?

Un ADR (Architecture Decision Record) est un court document qui répond à :
**quelle décision, dans quel contexte, avec quelles conséquences ?**

On crée un ADR pour toute décision structurante : choix de stack, modèle de données,
authentification, sécurité, IA, paiement, etc. (voir [CLAUDE.md](../../CLAUDE.md) et
[ARCHITECTURE.md](../ARCHITECTURE.md)).

## Convention

- Un fichier par décision, nommé `NNNN-titre-court.md` (numéro incrémental).
- Statuts possibles : `Proposé`, `Accepté`, `Remplacé`, `Déprécié`.
- Une décision remplacée n'est pas supprimée : elle est marquée `Remplacé` et pointe
  vers l'ADR qui la remplace.

## Structure recommandée d'un ADR

1. **Titre**
2. **Statut** (Proposé / Accepté / Remplacé / Déprécié)
3. **Date**
4. **Contexte** (le problème et les contraintes)
5. **Décision** (ce qui est décidé)
6. **Conséquences** (positives, négatives, suivis nécessaires)
7. **Alternatives envisagées**

## Index des ADR

| N° | Titre | Statut |
|----|-------|--------|
| [0001](0001-documentation-before-development.md) | Documenter et valider les fondations avant le développement | Accepté |
| [0002](0002-socle-applicatif-t2.md) | Socle applicatif T2 : Next.js, TypeScript strict, Tailwind, tests et CI | Accepté |
| [0003](0003-supabase-auth-data-t3.md) | Authentification et persistance T3 : Supabase Auth + Postgres (RLS) | Accepté |

> Les orientations d'architecture marquées 🟡 dans [ARCHITECTURE.md](../ARCHITECTURE.md)
> (Bunny, Resend, Discord, Stripe, IA) devront chacune faire l'objet d'un ADR argumenté
> **avant** implémentation. Next.js et Vercel sont actés par l'[ADR 0002](0002-socle-applicatif-t2.md) ;
> Supabase (auth + base) par l'[ADR 0003](0003-supabase-auth-data-t3.md).
