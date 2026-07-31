# STANDARDS ÉDITORIAUX — Sista Scale

> Règles de rédaction pour tous les contenus visibles par la participante (cours, quiz,
> exercices, feedback, tableau de bord, e-mails futurs). Elles appliquent, côté contenu,
> les principes de [CLAUDE.md](../CLAUDE.md), [PEDAGOGY.md](PEDAGOGY.md) et
> [VISION.md](VISION.md).
>
> Dernière révision : 2026-07-31.

## 1. Principes

1. **Vérité avant tout.** Aucune promesse de gain, aucun chiffre inventé, aucune
   citation faussement attribuée. On distingue **citation / traduction / reformulation /
   maxime / phrase originale** ([PEDAGOGY.md](PEDAGOGY.md)).
2. **Simplicité pédagogique.** Le chemin critique ne garde que le nécessaire pour agir
   ([CLAUDE.md](../CLAUDE.md) §3). Le contenu avancé va dans Tutoriels / Aller plus loin /
   Ressources.
3. **Débutante d'abord.** **Chaque terme technique est défini à sa première apparition**
   (composant `GlossaryTerm`). On n'emploie pas de jargon non expliqué ; on **évite les
   sigles opaques** (p. ex. on n'écrit pas « SMMA »).
4. **Non confessionnel dans le générique.** Aucun langage religieux dans le cœur produit
   ([CLAUDE.md](../CLAUDE.md) §11). Le mindset est présenté en termes universels
   (autonomie, régularité, honnêteté).
5. **Sobriété.** Pas d'urgence artificielle, pas de survente, pas de superlatifs creux.
6. **Autonomie.** Le contenu apprend à **vérifier, corriger, décider** — l'IA est un
   **copilote** à venir, jamais un substitut ([CLAUDE.md](../CLAUDE.md) §12).

## 2. Voix et ton

- **Tutoiement**, chaleureux mais professionnel.
- Phrases courtes, verbes d'action, exemples concrets (les **4 cas obligatoires** :
  panneaux solaires, centre esthétique, centre de formation, salle de sport).
- On explique **pourquoi** avant **comment**, puis on fait **agir**.
- On nomme les émotions d'entrée (doute, manque de temps) sans dramatiser.

## 3. Terminologie

- Définir **lead**, **CRM**, **delivery** (et tout terme métier) à la première
  occurrence, avec une formulation accessible ([CONTENT-MODEL.md](CONTENT-MODEL.md)).
- Préférer des termes clairs : « activité de services », « prospection », « livrable »,
  « mission », « compétence validée ».
- Éviter : sigles non expliqués, anglicismes non nécessaires, promesses (« liberté
  financière », « revenus passifs garantis »).

## 4. Feedback et validation

- Le feedback automatique est **honnête** : il vérifie que la participante a **compris le
  mécanisme** et **complété** tous les éléments, **sans juger** la viabilité commerciale
  de la niche ou de l'offre. Le **disclaimer de validation** est affiché tel quel
  ([lib/domain/validation.ts](../lib/domain/validation.ts), [PRODUCT-SPEC.md](PRODUCT-SPEC.md)).
- Sur erreur de quiz : un retour **par erreur**, **réessayable**, sans culpabilisation.
- On ne félicite pas à l'excès : une validation **sobre** (pas de points, pas de
  classement, pas de « streak », pas de pourcentage cosmétique).

## 5. Accessibilité rédactionnelle

- Titres hiérarchisés, listes courtes, gras utile (pas décoratif).
- Libellés de formulaire explicites, messages d'erreur actionnables.
- Pas de sens porté par la seule couleur ; contrastes conformes WCAG AA.

## 6. Statuts d'information

- Toute affirmation d'audience/message porte un statut ([AUDIENCE-AND-MESSAGE.md](AUDIENCE-AND-MESSAGE.md)) :
  **[VALIDÉ PAR LA FONDATRICE]**, **[OBSERVÉ DANS LES SUPPORTS]**,
  **[HYPOTHÈSE À TESTER]**, **[À METTRE À JOUR]**.
- Une information manquante va dans [OPEN-QUESTIONS.md](OPEN-QUESTIONS.md), jamais
  présentée comme un fait.

## 7. Interdits

- Inventer une décision métier, une donnée pédagogique ou une citation.
- Employer un langage religieux dans le cœur générique.
- Collecter ou évoquer des données sensibles (religion, origine, voile, santé, revenus,
  détails familiaux).
- Survendre, chiffrer un résultat, créer une fausse urgence.
