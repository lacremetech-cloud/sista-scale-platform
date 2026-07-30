# SPÉCIFICATION PRODUIT — Sista Scale V1

> Document fondateur. Voir aussi : [VISION.md](VISION.md) · [PEDAGOGY.md](PEDAGOGY.md) ·
> [CURRICULUM-30-DAYS.md](CURRICULUM-30-DAYS.md) · [CONTENT-MODEL.md](CONTENT-MODEL.md) ·
> [ARCHITECTURE.md](ARCHITECTURE.md) · [ROADMAP.md](ROADMAP.md)

Ce document décrit le **comportement produit** attendu. Il ne décrit pas
l'implémentation (voir [ARCHITECTURE.md](ARCHITECTURE.md)). Aucun code n'est produit
pendant la phase de fondation.

## 1. Rôles utilisateur

- **Participante** : suit le parcours, réalise les missions, dépose des livrables,
  progresse.
- **Administrateur / Équipe pédagogique** : gère le contenu, corrige les livrables
  (correction encadrée collective), anime lives et communauté.
- **Intervenant** (ex. Teysir, Rachid) : contribue à des contenus spécialisés
  (scraping, cold call, setting), dans le cadre des rôles ci-dessus.
- **Assistant pédagogique IA** : copilote intégré, jamais un rôle décisionnaire.

> La V1 ne prévoit **pas** d'accompagnement individuel personnel de la fondatrice
> (offre premium distincte).

## 2. Parcours participante (vertical slice cible)

À terme, une participante doit pouvoir :

1. créer son compte ;
2. se connecter ;
3. découvrir le manifeste ;
4. compléter son diagnostic ;
5. accéder à son tableau de bord ;
6. ouvrir une mission ;
7. lire un cours HTML ;
8. regarder une vidéo intégrée ;
9. répondre à un quiz ;
10. réaliser une action ;
11. déposer un livrable ;
12. recevoir un premier retour ;
13. visualiser sa progression ;
14. valider la mission ;
15. débloquer la suivante.

Cette liste est la **tranche verticale de référence** du produit.

## 3. Parcours administrateur

- Créer, éditer et versionner cours et missions (voir
  [CONTENT-MODEL.md](CONTENT-MODEL.md)).
- Gérer le statut éditorial des contenus (brouillon, en revue, publié).
- Consulter les livrables déposés et apporter une **correction encadrée**.
- Suivre la progression agrégée (sans transformer la plateforme en outil de
  surveillance anxiogène).
- Gérer les événements et les lives collectifs.

## 4. Missions

- Une mission suit le **format pédagogique standard** (voir §format ci-dessous et
  [CONTENT-MODEL.md](CONTENT-MODEL.md)).
- Une mission a un **état** par participante : verrouillée, disponible, en cours,
  en attente de correction, validée.
- La validation d'une mission **débloque** la suivante selon les règles de
  progression.

### Format standard d'une mission

Chaque mission peut comprendre :

1. un objectif concret ;
2. le résultat attendu ;
3. un cours écrit en HTML ;
4. une vidéo courte ;
5. un schéma, une illustration ou une mind map (si utile) ;
6. au moins trois exemples ;
7. une ressource, un modèle ou un assistant IA ;
8. une action immédiate ;
9. un livrable ;
10. des critères de validation ;
11. un soutien mindset contextuel ;
12. une citation pertinente (si elle apporte réellement quelque chose) ;
13. le déblocage de la suite.

## 5. Quiz

- Vérifient la compréhension avant l'action, feedback **immédiat**.
- Correction **automatique** (réponses déterministes).
- Non bloquants par culpabilité : on peut réessayer ; l'objectif est d'apprendre, pas
  de sanctionner.

## 6. Livrables

- Support attendu : texte, fichier, lien, ou combinaison (voir
  [OPEN-QUESTIONS.md](OPEN-QUESTIONS.md) pour les formats/stockage exacts).
- Chaque livrable est rattaché à des **critères de validation** explicites.
- États : brouillon → déposé → en correction → validé / à retravailler.

## 7. Corrections

Trois modes (voir [PEDAGOGY.md](PEDAGOGY.md) §12) :

- **automatique** (quiz) ;
- **assistée par IA** (premier retour structuré : forces, à corriger, prochaine
  action) ;
- **humaine encadrée** (équipe, sur livrables clés, dans un cadre collectif).

Le mode applicable est défini par mission.

## 8. Progression

- La progression est **visible** en permanence (tableau de bord, avancement par niveau
  et par mission).
- La reprise après interruption ramène la participante à la **prochaine action**.
- Gamification **sobre** : jalons, déblocages, célébration des livrables ; pas de
  mécanique addictive.

## 9. Déblocage

- Une mission se débloque quand ses prérequis sont validés.
- Les contenus **Tutoriels**, **Aller plus loin** et **Ressources** restent
  accessibles librement, hors chemin critique.

## 10. Citations

- Affichées avec leur **type** : citation authentifiée, traduction, reformulation,
  maxime populaire, ou phrase originale Sista Scale.
- Aucune citation inventée ou faussement attribuée (règle stricte, voir
  [PEDAGOGY.md](PEDAGOGY.md)).

## 11. Rappels mindset

- Bloc mindset **contextuel** dans les missions, structuré en : « Ce que tu risques de
  ressentir » / « Ce que cela signifie réellement » / « Ce que tu dois faire
  maintenant ».
- Déclenché aux moments sensibles (première prospection, rejet, avant un appel de
  vente, avant de lancer une campagne, retour après absence).

## 12. Bouton « Je suis bloquée »

- Présent dans le contexte d'une mission.
- Déroule le **protocole d'autonomie** : chercher → cours/ressources → outils → IA →
  communauté → équipe.
- Le ton n'est jamais « débrouille-toi » ; il rappelle que la participante n'est
  jamais seule face au problème.

## 13. Espace Tutoriels

- « Comment faire » techniques et outils (scraping, Systeme.io, Business Manager,
  pixel, etc.), consultables au besoin, hors parcours principal.

## 14. Espace Ressources

- Modèles, trames, checklists, bibliothèques (messages, emails, scripts, KPI),
  approfondissements « Aller plus loin ».

## 15. Événements et lives

- **Lives collectifs** et événements planifiés, avec accès pendant un an à l'offre
  (programme, mises à jour, lives, communauté, ressources, tutoriels, corrections
  encadrées).
- Rattachés à l'assistance **collective**, pas à un accompagnement individuel.

## 16. Limites de la V1

- Pas de configuration Supabase / Vercel / Bunny / Stripe pendant la fondation.
- Pas d'accompagnement individuel personnel de la fondatrice.
- Pas de paiement en ligne dans la première tranche applicative (voir
  [ROADMAP.md](ROADMAP.md), le paiement est une tranche ultérieure).
- La V1 pédagogique initiale couvre **principalement les niveaux 0 à 2**.

## 17. Critères d'acceptation de la première tranche verticale

La première tranche verticale (une fois le développement autorisé) est acceptée si une
participante peut, sur au moins **une mission réelle du niveau 0-2**, enchaîner
**toutes** les étapes du parcours de la §2 :

- créer un compte et se connecter (authentification fonctionnelle) ;
- découvrir le manifeste ;
- compléter le diagnostic ;
- accéder au tableau de bord ;
- ouvrir une mission, lire le cours HTML, regarder la vidéo intégrée ;
- répondre à un quiz avec feedback ;
- réaliser une action et déposer un livrable ;
- recevoir un premier retour (au minimum assisté) ;
- visualiser sa progression, valider la mission et débloquer la suivante.

**Non-fonctionnels attendus** : accessibilité de base, responsive mobile d'abord,
sécurité des accès, aucun secret exposé, contenus versionnés.
