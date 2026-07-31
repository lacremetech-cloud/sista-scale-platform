# ADR 0001 — Documenter et valider les fondations avant le développement

- **Statut** : Accepté
- **Date** : 2026-07-30

## Contexte

Sista Scale est un incubateur premium qui accompagne une femme dans la construction,
de zéro, d'une agence de services digitaux de génération de leads, en combinant quatre
piliers indissociables (copywriting, tunnel de vente, publicité Meta, prospection et
closing). Le produit vise une transformation opérationnelle réelle — **signer un
client puis lui générer des prospects** — et non la simple consommation d'une
formation (voir [../VISION.md](../VISION.md)).

Le projet présente plusieurs risques si le développement démarre trop tôt :

- **Risque pédagogique** : empiler des compétences sans cohérence de parcours, ou
  transformer le programme en encyclopédie au lieu d'un chemin d'action.
- **Risque produit** : construire des fonctionnalités qui ne servent pas le résultat
  visé, ou oublier des exigences transverses (mindset contextuel, protocole
  d'autonomie, distinction collectif / individuel).
- **Risque d'invention** : combler par défaut des décisions métier non tranchées
  (tarification, périmètre, pays administratif), au lieu de les documenter.
- **Risque de dette** : figer une architecture (Supabase, Vercel, Bunny, Stripe, IA)
  avant d'avoir argumenté les choix, ou casser la compatibilité marque blanche.

Au démarrage, le dépôt est vide : c'est le bon moment pour poser des fondations
explicites et partagées.

## Décision

Nous **créons et validons les fondations pédagogiques et produit avant tout
développement fonctionnel**.

Concrètement :

1. La première tranche de travail (T1) est **exclusivement documentaire** :
   `CLAUDE.md` et l'ensemble des documents de `docs/` (vision, pédagogie, résultats
   d'apprentissage, curriculum 30 jours, spécification produit, architecture proposée,
   roadmap, modèle de contenu, questions ouvertes, ADR).
2. **Aucune infrastructure** n'est configurée pendant cette phase (ni Supabase, ni
   Vercel, ni Bunny, ni Stripe) et **aucune base de données** n'est créée.
3. **Aucun code applicatif** n'est écrit, et **aucun secret** n'est ajouté au dépôt.
4. Les informations manquantes sont **documentées** dans
   [../OPEN-QUESTIONS.md](../OPEN-QUESTIONS.md) plutôt qu'inventées.
5. Toute orientation d'architecture (stack, auth, stockage, vidéo, IA, paiement)
   devra être **confirmée par un ADR ultérieur** avant implémentation.
6. Le travail est livré par **petite branche** et **pull request** vers la branche
   principale, **sans fusion** ni modification de l'historique.

## Conséquences

**Positives**
- Un cadre partagé et cohérent qui guide toutes les tranches suivantes (voir
  [../ROADMAP.md](../ROADMAP.md)).
- Une réduction du risque de construire la mauvaise chose ou d'inventer des décisions
  métier.
- Une base explicite pour la compatibilité marque blanche et la faible charge
  opérationnelle.
- Une traçabilité des décisions via les ADR.

**Négatives / coûts**
- Un délai avant le premier code fonctionnel.
- Un effort de maintenance : les documents devront être tenus à jour à mesure que les
  décisions se prennent.

**Suivis nécessaires**
- Ouvrir un ADR par orientation d'architecture avant sa mise en œuvre.
- Réviser [../OPEN-QUESTIONS.md](../OPEN-QUESTIONS.md) à chaque décision tranchée.

## Alternatives envisagées

- **Démarrer directement le développement d'un MVP** : rejeté — risque élevé de
  construire sans cadre pédagogique clair et d'inventer des décisions métier.
- **Documentation minimale (README seul)** : rejeté — insuffisant pour couvrir la
  pédagogie, le produit, l'architecture et les questions ouvertes de façon cohérente.
- **Figer la stack immédiatement** : rejeté — les choix techniques doivent être
  argumentés par ADR, en préservant la compatibilité marque blanche.
