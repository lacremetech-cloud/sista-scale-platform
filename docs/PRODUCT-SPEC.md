# SPÉCIFICATION PRODUIT — Sista Scale V1

> Document fondateur. Voir aussi : [VISION.md](VISION.md) · [PEDAGOGY.md](PEDAGOGY.md) ·
> [CURRICULUM-30-DAYS.md](CURRICULUM-30-DAYS.md) · [CONTENT-MODEL.md](CONTENT-MODEL.md) ·
> [ARCHITECTURE.md](ARCHITECTURE.md) · [ROADMAP.md](ROADMAP.md)

Ce document décrit le **comportement produit** attendu. Il ne décrit pas
l'implémentation (voir [ARCHITECTURE.md](ARCHITECTURE.md)). La **page manifeste** et
l'**identité visuelle** sont **implémentées** (T2). La **première boucle participante**
(auth, diagnostic, tableau de bord, mission, cours, quiz, livrable, feedback, validation
de compétence, déblocage) est **implémentée en T3** sur une mission (voir §2 bis) ; les
corrections humaines, la vidéo, l'IA et le paiement arrivent aux tranches suivantes.

## 1. Rôles utilisateur

- **Participante** : suit le parcours, réalise les missions, dépose des livrables,
  progresse.
- **Administrateur / Équipe pédagogique** : gère le contenu, corrige les livrables
  (correction encadrée collective), anime lives et communauté.
- **Intervenant** : contribue à des contenus spécialisés, dans le cadre des rôles
  ci-dessus.
  - **Teysir** : scraping, constitution des listes, cold calling et suivi commercial.
  - **Rachid** : setting, qualification conversationnelle et prise de rendez-vous.
- **Assistant pédagogique IA** : copilote intégré, jamais un rôle décisionnaire.

> La V1 ne prévoit **pas** d'accompagnement individuel personnel de la fondatrice.
> L'offre collective est proposée au **prix de lancement envisagé de 1 990 €** (accès
> d'un an au programme, mises à jour, ressources, lives collectifs). Une offre premium
> distincte (autour de **5 000 €**) pourra inclure un accompagnement individuel, **hors
> périmètre de la V1** (voir [VISION.md](VISION.md) et [OPEN-QUESTIONS.md](OPEN-QUESTIONS.md)).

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
15. débloquer la ou les missions dont les compétences prérequises sont désormais
    validées.

Cette liste est la **tranche verticale de référence** du produit.

## 2 bis. Boucle T3 implémentée (première mission)

La tranche **T3** implémente cette boucle de bout en bout sur **une** mission,
`comprendre-le-modele` (Étape 0). Ce qui est livré :

- **Compte** (Supabase Auth, email/mot de passe) : `/inscription`, `/connexion`,
  confirmation via `/auth/callback`.
- **Diagnostic d'entrée** (`/onboarding`) : prénom, situation, expérience du digital,
  disponibilité hebdomadaire, objectif principal, principal obstacle, cas préféré
  (facultatif). **Aucune donnée sensible** (religion, origine, voile, santé, revenus,
  situation familiale détaillée) n'est demandée.
- **Tableau de bord** (`/dashboard`) : accueil personnalisé (prénom), **prochaine
  action**, progression générale et par rail (Fondations / Commercial / Delivery),
  missions accessibles / à venir / validées, compétences validées, **rappel
  d'autonomie**, déconnexion. Gamification **sobre** : ni points, ni classement, ni
  « streak », ni pourcentage cosmétique.
- **Mission** (`/missions/comprendre-le-modele`) : cours structuré (durée 7–12 min),
  **chaque terme technique défini à sa première apparition** (`lead`, `CRM`,
  `delivery`…), **4 cas obligatoires** (panneaux solaires, centre esthétique, centre de
  formation, salle de sport). Aucun sigle opaque (pas de « SMMA »).
- **Quiz** : 7 questions, seuil **80 %**, feedback **par erreur**, **réessayable**,
  chaque tentative enregistrée. Les bonnes réponses ne sont **jamais** envoyées au client.
- **Livrable texte** : choix d'un cas + 7 réponses, validation (Zod), **brouillon
  enregistrable**, persistance par participante.
- **Feedback / validation** honnête et automatique : réussite du quiz **et** complétude
  du livrable. Disclaimer affiché **tel quel** : « Cette première validation vérifie que
  tu as compris le mécanisme et complété tous les éléments. Elle ne juge pas encore la
  viabilité commerciale de la niche ou de l'offre. »
- **Validation de compétence** : `understand_service_model` (méthode `rule_based`).
- **Déblocage déclaratif** : les missions dont **tous les prérequis de compétences** sont
  validés deviennent accessibles. Deux missions suivantes (`explorer-les-niches`,
  `organiser-son-plan-action`) requièrent cette compétence et restent affichées
  « bientôt disponible » (pas de lien mort).

**Mindset transversal** : deux callouts calmes accompagnent la mission — un rappel de
**réassurance** (le doute est normal, on avance par petits pas) et un rappel
d'**autonomie** (l'objectif est d'apprendre à décider seule, pas de dépendre d'une
correction). **L'IA** reste présentée comme **copilote à venir** (sur la page manifeste) ;
**aucune fonctionnalité d'IA n'est livrée en T3** (pas d'API, pas de fournisseur).

**Sécurité produit** : chaque page protégée vérifie l'utilisateur côté serveur ; la base
est sous **RLS** (une participante ne peut ni lire ni modifier les données d'une autre) ;
la page publique reste fonctionnelle ; le build compile **sans secret**. Voir
[ADR 0003](adr/0003-supabase-auth-data-t3.md).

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
  progression (par **compétence**, voir §9).
- Une mission de delivery est réalisable en **Mode Terrain** (client réel signé) ou en
  **Mode Laboratoire** (cas-école fourni). Le produit propose un **sélecteur de mode**
  par mission ; après signature, la participante peut **convertir** un livrable
  Laboratoire en livrable Terrain (voir [PEDAGOGY.md](PEDAGOGY.md) §2 bis et
  [CURRICULUM-30-DAYS.md](CURRICULUM-30-DAYS.md)).
- La validation repose sur une **preuve de compétence** (contrôlable) ; les **résultats
  terrain** (rendez-vous, signature, leads…) sont des **jalons**, pas des conditions de
  déblocage (voir [PEDAGOGY.md](PEDAGOGY.md) §15).

### Format standard d'une mission

Chaque mission peut comprendre :

1. un objectif concret ;
2. le résultat attendu ;
3. un cours riche rendu en HTML (format d'auteur distinct, voir
   [ARCHITECTURE.md](ARCHITECTURE.md)) ;
4. une vidéo courte ;
5. un schéma, une illustration ou une mind map (si utile) ;
6. des exemples **proportionnés** : au moins trois niches sur un concept stratégique
   important, un seul cas guidé possible sur un tutoriel strictement technique (jamais
   d'exemple ajouté « pour remplir », voir [PEDAGOGY.md](PEDAGOGY.md) §7) ;
7. une ressource, un modèle ou un assistant IA ;
8. une action immédiate ;
9. un livrable (Terrain ou Laboratoire) ;
10. des critères de validation (preuve de compétence) ;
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

## 7. Corrections (matrice)

Trois paliers, du plus léger au plus encadrant (voir la matrice détaillée dans
[PEDAGOGY.md](PEDAGOGY.md) §12) :

- **automatique** : quiz déterministes, contrôles de complétude, vérifications
  techniques simples ;
- **assistée par IA** : première lecture sur **grille versionnée et auditable**
  (forces, critères manquants, prochaine action, proposition de révision) ; l'IA **ne
  valide jamais seule** un livrable critique en cas de **confiance faible** — elle
  escalade ;
- **humaine ciblée** : réservée aux **checkpoints critiques** (fiche Marché + Offre ;
  simulation/preuve commerciale ; étude marketing ; système final / plan de pilotage),
  aux cas incertains ou à un **échantillonnage qualité**. Assurée par l'**équipe
  pédagogique** ou en **hot seat collectif** — **pas nécessairement** par la fondatrice.

L'offre collective **ne crée pas** d'obligation de correction individuelle illimitée :
la correction humaine est **bornée**. Le palier applicable est défini par mission. Les
paramètres opérationnels (délais, volume, escalade, hot seats) sont à trancher avant la
bêta (voir [OPEN-QUESTIONS.md](OPEN-QUESTIONS.md)).

## 8. Progression

- La progression est **visible** en permanence : tableau de bord affichant **les deux
  rails** (commercial / delivery) et leurs **progressions distinctes**, avancement par
  **étape** (Étapes 0 à 8) et par mission.
- La reprise après interruption ramène la participante à la **prochaine action**.
- Gamification **sobre** : jalons, déblocages, célébration des livrables ; pas de
  mécanique addictive. Le terme **« Niveaux de progression »** est réservé à cette
  éventuelle gamification, jamais aux Étapes ni aux Parcours (Local / Infopreneur).

## 9. Déblocage

- Une mission se débloque quand les **compétences prérequises** sont validées — **pas**
  selon l'ordre numérique des Étapes. Après l'Étape 2, les rails commercial (Étapes
  3-4) et delivery (Étapes 5-8) sont **ouverts en parallèle** (voir
  [CURRICULUM-30-DAYS.md](CURRICULUM-30-DAYS.md)).
- Le déblocage repose sur une **preuve de compétence**, jamais sur un **résultat
  terrain** (rendez-vous, signature, campagne lancée).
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

## 11 bis. Prospection multicanale

- Le parcours commercial expose **deux moteurs complémentaires** : **cold call** et
  **cold outreach écrit** (LinkedIn, email, Instagram, autres canaux selon la niche),
  voir [CURRICULUM-30-DAYS.md](CURRICULUM-30-DAYS.md).
- La participante choisit **un canal principal et un canal complémentaire** ; le
  produit ne l'oblige jamais à activer tous les canaux en même temps.
- Le suivi se fait par un **CRM de prospection** et des **actions contrôlables**
  (recherches, messages, appels, relances) plutôt que par les seuls résultats.
- Un **diagnostic de prospection** pourra aider à situer le blocage (émotionnel,
  stratégique, technique, volume) et à ajuster un message sans changer toute la
  stratégie ; il doit **renforcer l'autonomie** et **ne pas créer de dépendance** à
  l'assistant (voir [PEDAGOGY.md](PEDAGOGY.md)).

## 12. Bouton « Je suis bloquée »

- Présent dans le contexte d'une mission.
- Déroule le **protocole d'autonomie** : chercher → cours/ressources → outils → IA →
  communauté → équipe.
- Le ton n'est jamais « débrouille-toi » ; il rappelle que la participante n'est
  jamais seule face au problème.

## 13. Espace Tutoriels

- « Comment faire » techniques et outils (scraping, Systeme.io, Business Manager,
  pixel, etc.), consultables au besoin, hors parcours principal.
- Tutoriel avancé prévu : **« Construire son copilote de prospection avec Claude
  Cowork »** (titre provisoire), dans **Tutoriels / Aller plus loin**. Le copilote
  analyse une entreprise ou un décideur, suggère un angle, génère des messages
  personnalisés, prépare des relances, propose des réponses aux objections, recommande
  la prochaine action et aide à mettre à jour le CRM.
  - Principe obligatoire : **« Claude prépare. La participante contrôle, adapte et
    envoie. »**
  - **Pas** d'automatisation massive de messages (notamment LinkedIn). L'usage d'un
    agent/navigateur ne dispense jamais de respecter les conditions d'utilisation des
    plateformes, les limites de volume, les règles de prospection, le droit
    d'opposition, la protection des données et la pertinence professionnelle de la
    sollicitation.
  - **Non bloquant** : il ne doit pas retarder les premières actions commerciales
    (voir [CURRICULUM-30-DAYS.md](CURRICULUM-30-DAYS.md)).

## 14. Espace Ressources

- Modèles, trames, checklists, bibliothèques (messages, emails, scripts, KPI),
  approfondissements « Aller plus loin ».

## 15. Événements et lives

- **Lives collectifs** et événements planifiés, avec accès pendant un an à l'offre
  (programme, mises à jour, lives, communauté, ressources, tutoriels, corrections
  encadrées).
- Rattachés à l'assistance **collective**, pas à un accompagnement individuel.

## 15 bis. Indicateurs

Le produit expose des **indicateurs sobres** (activation, passage à l'action,
compétence, résultats terrain, santé opérationnelle), décrits dans
[METRICS.md](METRICS.md). Les **résultats terrain** ne doivent **jamais** être
confondus avec les **preuves de compétence** : les afficher séparément.

## 16. Limites de la V1

- Pas de configuration Supabase / Vercel / Bunny / Stripe pendant la fondation.
- Pas d'accompagnement individuel personnel de la fondatrice ; correction humaine
  **bornée** (checkpoints + échantillonnage), pas d'obligation individuelle illimitée.
- Pas de paiement en ligne dans la première tranche applicative (voir
  [ROADMAP.md](ROADMAP.md), le paiement est une tranche ultérieure).
- **Pas de multitenancy complet ni de portail multi-marques** ; la compatibilité marque
  blanche se limite aux design tokens, textes configurables et séparation de contenu
  (voir [ARCHITECTURE.md](ARCHITECTURE.md)). Aucune complexité technique anticipée sans
  client marque blanche réel.
- La V1 pédagogique initiale couvre **principalement les Étapes 0 à 2**, sur le
  **Parcours Local**.

## 16 bis. Identité visuelle V1 (palette et typographie officielles)

> **Identité officielle — implémentée en T2.** Ces valeurs sont la palette et la
> typographie **officielles** de Sista Scale V1. Elles sont **centralisées dans les
> design tokens** (`app/globals.css` → Tailwind ; voir [ARCHITECTURE.md](ARCHITECTURE.md)),
> qui en sont l'implémentation. La page manifeste applique cette identité.

**Règles** :

- **Ne pas inventer** de nouvelle palette : réutiliser les codes officiels ci-dessous.
- Des **variations d'opacité** sont autorisées.
- **Aucune nouvelle couleur structurante** ne doit être ajoutée sans justification.

### Typographie officielle

| Police | Graisses | Usage |
|--------|----------|-------|
| **Sora** | 400, 600, 700, 800 | titres, boutons, badges |
| **Inter** | 400, 500, 600 | textes courants |
| **Caveat** | 500, 600 | annotations manuscrites ponctuelles (ex. « c'est offert 🎁 ») |

> **Note Sora** : l'axe Google Fonts / `next/font` de **Sora plafonne à 800**. Le poids
> **900** n'est donc pas chargé (pas de graisse synthétique) ; les titres utilisent
> **800** (`font-extrabold`).

### Palette officielle (design tokens)

| Token | Valeur |
|-------|--------|
| `--ss-black` | `#07040D` |
| `--ss-plum` | `#1A0E2B` |
| `--ss-mauve` | `#B86EE8` |
| `--ss-mauve-bright` | `#D89BF5` |
| `--ss-mauve-soft` | `#E3C4F2` |
| `--ss-mauve-glow` | `rgba(184, 110, 232, 0.45)` |
| `--ss-mint` | `#86EFAC` |
| `--ss-ink` | `#FFFFFF` |
| `--ss-muted` | `#9A86B0` |
| `--ss-muted-2` | `#6E5D85` |

### Référence visuelle

La direction artistique s'appuie sur la **référence visuelle officielle** fournie par la
fondatrice (page opt-in `optin_sio_responsive.html`). Elle sert de **source
d'inspiration**, **pas** de base technique à copier (voir [ARCHITECTURE.md](ARCHITECTURE.md)).

### Rôles des couleurs (règles d'usage)

- **Mauve** (`--ss-mauve` / `--ss-mauve-bright`) : **actions principales**, éléments
  **actifs**, **moments de marque** (CTA, accents de titre, halos).
- **Vert menthe** (`--ss-mint`) : réservé **principalement** aux **validations**, au
  **progrès** et aux **états positifs** (compétence validée, mission débloquée).
- **Noir / prune** (`--ss-black` / `--ss-plum`) : fonds.
- **Ink** : texte principal ; **muted / muted-2** : textes **secondaires** uniquement.

### Effets de marque (à reproduire via les design tokens)

- **Halos mauves** sur fond noir/prune : dégradés radiaux à **faible opacité**,
  animation lente de « respiration ». **Plus discrets** (voire statiques) dans les
  **espaces de travail** et **derrière les cours longs**.
- **Badges arrondis** (pilule) : bordure et fond **translucides** (`rgba` mauve),
  petite pastille mint.
- **CTA en dégradé** mauve, forme pilule, ombre douce, micro-interaction au survol.
- **Bordures translucides** (`rgba` mauve, opacité 0.12–0.5) pour cartes, séparateurs,
  modales.
- **Hiérarchie typographique** : badge → titre (mot d'accent en mauve-bright) →
  sous-titre → contenu → note manuscrite (Caveat) ponctuelle.

### Adaptation à une plateforme pédagogique

- **Lisibilité prioritaire** pour les cours longs : corps en **ink**, contraste
  suffisant, `muted` réservé au secondaire (vérifier le **contraste WCAG AA**, voir
  [ARCHITECTURE.md](ARCHITECTURE.md)).
- **Cartes de missions** structurées (bordures translucides, coins arrondis), lisibles
  et scannables.
- **Navigation très claire** ; les deux rails (commercial / delivery) restent visibles
  (voir §8).
- **Animations sobres** qui **n'entravent jamais l'apprentissage** ; respect de
  `prefers-reduced-motion`.
- **Aucun effet décoratif** s'il **nuit à la compréhension**.

### À ne pas réutiliser depuis la référence

La référence est une page opt-in Systeme.io. Sont **exclus** de la plateforme :

- le **script** et le **formulaire Systeme.io** ;
- la **popup opt-in** ;
- les **URLs juridiques** de la page ;
- les **hacks CSS propres à Systeme.io** (ex. marges négatives, structure no-scroll) ;
- le **logo encodé en base64** ;
- la **structure no-scroll** de landing page ;
- les **textes commerciaux** sans validation.

## 17. Critères d'acceptation de la première tranche verticale

La première tranche verticale (une fois le développement autorisé, **tranche T3** de la
[ROADMAP.md](ROADMAP.md)) est acceptée si une participante peut, sur au moins **une
mission complète des Étapes 0 à 2**, enchaîner les phases essentielles du parcours de
la §2 :

- créer un compte et se connecter (authentification fonctionnelle) ;
- découvrir le manifeste ;
- compléter le diagnostic ;
- accéder au tableau de bord ;
- ouvrir une mission et lire le cours (rendu) ;
- répondre à un quiz avec feedback ;
- réaliser une action et déposer un livrable (texte/lien) ;
- recevoir un **feedback minimal** (automatique simple, simulé ou humain selon le
  besoin) ;
- visualiser sa progression, valider la mission et débloquer la ou les missions dont
  les compétences prérequises sont désormais validées.

**Hors périmètre de T3** (fonctionnalités du produit livrées plus tard, **non** exigées
pour valider cette tranche) : la **vidéo intégrée** arrive en **T6**, la **correction
assistée par IA** en **T7** (voir [ROADMAP.md](ROADMAP.md)). Les vidéos restent une
fonctionnalité du produit, mais ne conditionnent pas la validation de T3.

**Non-fonctionnels attendus** : accessibilité de base, responsive mobile d'abord,
sécurité des accès, aucun secret exposé, contenus versionnés.
