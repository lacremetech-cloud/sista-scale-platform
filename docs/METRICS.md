# INDICATEURS — Pédagogie, produit et opérations

> Document fondateur. Voir aussi : [PEDAGOGY.md](PEDAGOGY.md) ·
> [PRODUCT-SPEC.md](PRODUCT-SPEC.md) · [LEARNING-OUTCOMES.md](LEARNING-OUTCOMES.md)

Ce document définit des **indicateurs sobres**. Ils servent à **comprendre et aider**,
pas à surveiller de façon anxiogène. Principe majeur :

> Les **résultats terrain** ne doivent **jamais** être confondus avec les **preuves de
> compétence** (voir [PEDAGOGY.md](PEDAGOGY.md) §15) : on les mesure et on les affiche
> **séparément**.

## Activation

- compte créé ;
- diagnostic terminé ;
- première mission commencée ;
- premier livrable produit.

## Passage à l'action

- délai avant le choix de niche ;
- délai avant la première liste ;
- délai avant le premier message ou appel ;
- nombre de relances ;
- régularité de la prospection.

## Compétence

- validations **par critère** ;
- nombre de révisions ;
- **type de blocage** (émotionnel, stratégique, technique, volume) ;
- autonomie **déclarée** et **observée** ;
- réussite du **système test de bout en bout**.

## Résultats terrain

> Jalons et indicateurs de célébration — **jamais** des conditions de déblocage.

- réponses ;
- rendez-vous ;
- propositions ;
- signatures ;
- campagnes lancées ;
- leads générés.

## Santé opérationnelle

- temps moyen de **correction humaine** ;
- pourcentage de **retours IA escaladés** ;
- questions récurrentes ;
- **demandes d'équipe évitables** ;
- abandons et reprises ;
- **coût IA par participante**.

## Événements de domaine (T3)

La tranche T3 introduit un **modèle d'événements de domaine** (dans le code, sans outil
d'analytics externe : aucune donnée n'est envoyée à un tiers). Ces événements nomment
les moments-clés de la boucle participante et servent de socle **stable** aux futurs
indicateurs ci-dessus. Ils sont définis dans `lib/domain/events.ts` :

| Événement | Moment |
|-----------|--------|
| `account_created` | Compte créé. |
| `diagnostic_completed` | Diagnostic d'entrée terminé. |
| `mission_started` | Première ouverture d'une mission. |
| `quiz_attempted` | Tentative de quiz enregistrée. |
| `quiz_passed` | Quiz réussi (seuil ≥ 80 %). |
| `submission_saved` | Brouillon de livrable enregistré. |
| `submission_submitted` | Livrable soumis. |
| `competency_validated` | Compétence validée. |
| `mission_completed` | Mission terminée. |

> En T3, ces événements décrivent le **modèle** ; aucune collecte analytique externe
> n'est mise en place. Toute instrumentation ultérieure respectera les « Règles d'usage »
> ci-dessous et la protection des données.

## Règles d'usage

- Mesurer **peu**, mais utile : chaque indicateur doit servir une décision (aider une
  participante, améliorer un contenu, protéger la charge opérationnelle).
- **Séparer** clairement compétence et résultat terrain dans toute vue.
- Respecter la **protection des données** (voir [OPEN-QUESTIONS.md](OPEN-QUESTIONS.md)
  pour la politique de conservation et d'anonymisation).
- Ne pas transformer les indicateurs en **surveillance** ni en **classement** anxiogène
  entre participantes.
