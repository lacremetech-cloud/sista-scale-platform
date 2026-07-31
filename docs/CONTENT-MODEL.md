# MODÈLE DE CONTENU — Cours et missions

> Document fondateur. Voir aussi : [PEDAGOGY.md](PEDAGOGY.md) ·
> [PRODUCT-SPEC.md](PRODUCT-SPEC.md) · [CURRICULUM-30-DAYS.md](CURRICULUM-30-DAYS.md)

Ce document définit le **modèle éditorial** d'un cours et d'une mission. Il sert de
référence commune aux auteurs de contenu et à la future modélisation de données (voir
[ARCHITECTURE.md](ARCHITECTURE.md)). Il ne préjuge pas du schéma technique.

## Principes

- Un contenu du parcours principal ne garde que ce qui sert à **agir** et obtenir un
  **premier résultat** ; l'avancé va dans Tutoriels / Aller plus loin / Ressources.
- Chaque champ ci-dessous est **optionnel ou obligatoire** selon indiqué, pour éviter
  le remplissage générique.

## Modèle d'une **mission**

Une mission est l'unité d'action. Champs :

| Champ | Obligatoire | Description |
|-------|:-----------:|-------------|
| `titre` | ✅ | Intitulé court et orienté action. |
| `objectif` | ✅ | Objectif concret de la mission. |
| `resultat_attendu` | ✅ | Ce que la participante obtient à la fin. |
| `duree_indicative` | ✅ | Estimation de temps (indicative, non contractuelle). |
| `rail` | ⬜ | `commercial` / `delivery` / `transverse` (voir [CURRICULUM-30-DAYS.md](CURRICULUM-30-DAYS.md)). |
| `prerequis_competences` | ⬜ | Compétences requises (par compétence, **pas** par ordre numérique). |
| `modes` | ⬜ | `terrain` et/ou `laboratoire` (missions de delivery ; défaut : les deux). |
| `texte` | ✅ | Cours riche **rédigé au format d'auteur** (Markdown/MDX ou données structurées) et **rendu en HTML** (assaini). Voir « Format d'auteur vs format affiché ». |
| `video` | ⬜ | Vidéo courte intégrée (Bunny Stream envisagé). |
| `schema` | ⬜ | Schéma, illustration ou mind map si utile. |
| `exemples` | ⬜ | Exemples **proportionnés** : ≥ 3 niches sur un concept stratégique important ; 1 cas guidé possible sur un tutoriel strictement technique ; jamais d'exemple « de remplissage » (voir [PEDAGOGY.md](PEDAGOGY.md) §7). |
| `action` | ✅ | Action immédiate à réaliser. |
| `livrable` | ✅ | Livrable produit par l'action (Terrain ou Laboratoire). |
| `preuve_competence` | ✅ | Éléments **contrôlables** validant la compétence (débloque la suite). |
| `resultat_terrain` | ⬜ | Résultats influencés par le marché (jalon/indicateur, **jamais** condition de déblocage). |
| `criteres` | ✅ | Critères de validation de la **preuve de compétence**. |
| `quiz` | ⬜ | Quiz de vérification (correction automatique). |
| `soutien_mindset` | ⬜ | Bloc mindset contextuel (voir ci-dessous). |
| `citation` | ⬜ | Citation typée (voir ci-dessous), si elle apporte vraiment. |
| `ressources` | ⬜ | Modèles, trames, checklists associés. |
| `tutoriels_associes` | ⬜ | Liens vers les tutoriels utiles. |
| `approfondissements` | ⬜ | Liens « Aller plus loin ». |
| `mode_correction` | ✅ | `automatique` / `assistée` / `humaine` (un ou plusieurs ; voir matrice [PEDAGOGY.md](PEDAGOGY.md) §12). |
| `deblocage` | ✅ | Ce que la validation débloque (par compétence). |
| `version` | ✅ | Version éditoriale du contenu. |
| `statut_editorial` | ✅ | `brouillon` / `en_revue` / `publie` / `archive`. |

## Modèle d'un **cours**

Un cours regroupe et ordonne des missions au sein d'une **étape**. Champs :

| Champ | Obligatoire | Description |
|-------|:-----------:|-------------|
| `titre` | ✅ | Titre du cours. |
| `objectif` | ✅ | Résultat visé du cours (aligné sur l'étape). |
| `duree_indicative` | ✅ | Estimation globale indicative. |
| `prerequis` | ⬜ | Cours/étapes préalables. |
| `etape` | ✅ | Étape 0 à 8 (voir [CURRICULUM-30-DAYS.md](CURRICULUM-30-DAYS.md)). |
| `parcours` | ⬜ | `local` / `infopreneur` (segment de marché ; défaut : `local` en V1). |
| `missions` | ✅ | Missions ordonnées. |
| `livrable_d_etape` | ✅ | Livrable clé de l'étape. |
| `ressources` | ⬜ | Ressources transverses du cours. |
| `version` | ✅ | Version éditoriale. |
| `statut_editorial` | ✅ | `brouillon` / `en_revue` / `publie` / `archive`. |

> **Vocabulaire** : `etape` désigne la progression pédagogique (Étapes 0 à 8) ;
> `parcours` désigne le segment de marché (**Parcours Local** / **Parcours
> Infopreneur**). Le terme « Niveaux de progression » est réservé à une éventuelle
> gamification et n'apparaît pas dans le modèle de contenu.

## Bloc **soutien mindset** (structure)

Quand présent, il suit trois temps :

1. **Ce que tu risques de ressentir** ;
2. **Ce que cela signifie réellement** ;
3. **Ce que tu dois faire maintenant**.

Il est **contextuel** : placé au moment du blocage émotionnel attendu (voir
[PEDAGOGY.md](PEDAGOGY.md)).

## Objet **citation** (structure)

| Champ | Obligatoire | Description |
|-------|:-----------:|-------------|
| `texte` | ✅ | Le texte de la citation. |
| `type` | ✅ | `authentifiee` / `traduction` / `reformulation` / `maxime_populaire` / `originale_sista_scale`. |
| `auteur` | ⬜ | Requis si `type = authentifiee` ou `traduction`. |
| `source` | ⬜ | Référence vérifiable si disponible. |

**Règle stricte** : aucune citation inventée ou faussement attribuée. En cas de doute
sur l'auteur, utiliser `maxime_populaire` ou `reformulation`, ou ne pas l'inclure.

## Objet **quiz** (structure)

| Champ | Obligatoire | Description |
|-------|:-----------:|-------------|
| `questions` | ✅ | Liste de questions. |
| `type_question` | ✅ | Déterministe (choix unique/multiple, vrai-faux). |
| `feedback` | ✅ | Feedback immédiat par question. |
| `reessai` | ✅ | Réessai autorisé, non punitif. |

## Statuts éditoriaux

- `brouillon` → en cours de rédaction, non visible des participantes ;
- `en_revue` → en relecture/validation ;
- `publie` → visible dans le parcours ;
- `archive` → retiré du parcours, conservé pour historique.

## Versionnage

- Chaque cours et mission porte une **version** éditoriale.
- Les mises à jour de contenu font partie de l'offre (accès un an aux mises à jour) ;
  le versionnage permet de tracer les évolutions sans casser la progression.

## Format d'auteur vs format affiché

Le **format affiché** (ce que lit la participante) ne dicte pas le **format d'auteur**
(comment le contenu est écrit et stocké). La participante lit un **véritable cours
agréable** sur la plateforme ; cela **n'impose pas** de stocker du HTML brut.

| Aspect | Choix (orientation V1) |
|--------|------------------------|
| **Format affiché** | pages de cours **riches rendues en HTML**. |
| **Format d'auteur (recommandé V1)** | **Markdown/MDX** ou **données structurées**, **versionnés dans Git**. |
| **État participante** (progression, réponses, livrables) | **Supabase** (acté [ADR 0003](adr/0003-supabase-auth-data-t3.md)). |
| **Vidéos** | **Bunny Stream**. |
| **Médias et fichiers de livrables** | **stockage privé** dédié. |

### Implémentation T3 (première mission)

La tranche T3 concrétise ce modèle sur **une** mission, `comprendre-le-modele` :

- **Contenu versionné dans le dépôt** (modules TypeScript typés sous `lib/missions/`) —
  pas de CMS ([ADR 0003](adr/0003-supabase-auth-data-t3.md)). Le cours, le quiz et les
  **4 cas obligatoires** (panneaux solaires, centre esthétique, centre de formation,
  salle de sport) y vivent.
- **État participante** persisté dans Postgres sous **RLS** : diagnostic, progression,
  tentatives de quiz, livrables, compétences validées.
- **Graphe de compétences déclaratif** (`lib/domain/missions.ts`), non codé en dur de
  façon linéaire : une mission se débloque quand ses **prérequis de compétences** sont
  validés. La compétence validée en T3 est `understand_service_model` (méthode
  `rule_based`). Deux missions suivantes (`explorer-les-niches`,
  `organiser-son-plan-action`) la requièrent et restent au statut « bientôt disponible ».
- **Quiz** : correction automatique, seuil 80 %, feedback par erreur, réessayable,
  chaque tentative enregistrée. Les bonnes réponses ne sont **pas** envoyées au client.
- **Feedback/validation** : honnête et minimal — vérifie la réussite du quiz et la
  complétude du livrable, **sans** juger la viabilité commerciale (disclaimer affiché).

Le contenu éditorial est ainsi **versionné dans le dépôt** (efficace avec Claude
Code), tandis que l'état de la participante vit dans la base. Le choix de source de
stockage / CMS reste une question ouverte (voir [OPEN-QUESTIONS.md](OPEN-QUESTIONS.md)
et [ARCHITECTURE.md](ARCHITECTURE.md)).

## Objet **cas-école** (dossier client — Mode Laboratoire)

Un cas-école alimente le **Mode Laboratoire** (voir [PEDAGOGY.md](PEDAGOGY.md) §2 bis).
Il devra ultérieurement fournir un **dossier client réaliste** :

| Champ | Description |
|-------|-------------|
| `presentation` | Présentation de l'entreprise. |
| `offre` | Offre du client. |
| `cible` | Cible visée. |
| `prix_economie` | Prix et économie de l'offre. |
| `elements_marque` | Éléments de marque (ton, visuels de référence). |
| `contraintes` | Contraintes du client. |
| `temoignages_fictifs` | Témoignages **fictifs, clairement identifiés comme tels**. |
| `donnees_marketing` | Données marketing exploitables. |
| `objections` | Objections types. |
| `objectifs` | Objectifs du client. |
| `budget_pub_fictif` | Budget publicitaire **fictif**. |
| `actifs` | Actifs nécessaires au travail pédagogique. |

Cas-écoles récurrents : **salle de sport**, **coach sport et nutrition**, **entreprise
de panneaux solaires**. Tout élément fictif (témoignages, budgets) est **explicitement
signalé** comme tel pour ne jamais tromper.

## Séparation des espaces

- **Parcours principal** : missions du chemin critique (Étapes 0 à 8).
- **Tutoriels** : « comment faire » techniques, reliés via `tutoriels_associes`.
- **Aller plus loin / Ressources** : approfondissements et modèles, reliés via
  `approfondissements` et `ressources`.

## Sources des contenus éditoriaux

Les contenus de Sista Scale pourront provenir :

- de l'**expérience opérationnelle de la fondatrice** ;
- des **anciens supports Sista Scale**, après **audit et actualisation** ;
- de **cas réels anonymisés** ;
- de **recherches de marché** ;
- de **ressources officielles et de documentation primaire** ;
- d'**interventions d'experts identifiés** (ex. Teysir, Rachid) ;
- de **benchmarks de formations concurrentes**, **uniquement** pour comprendre les
  standards du marché.

**Règles strictes** :

- **Aucun support concurrent** ne doit être copié, paraphrasé de trop près, ou
  présenté comme un contenu original de Sista Scale.
- Les citations respectent la typologie et l'interdiction d'invention/fausse
  attribution (voir l'objet **citation** ci-dessus et [PEDAGOGY.md](PEDAGOGY.md)).

### Contenus administratifs, juridiques et réglementaires

Ces contenus (ex. création de micro-entreprise, cadre France en V1) suivent des
règles supplémentaires :

- ils sont **datés** (date de dernière vérification) et **sourcés** (source officielle) ;
- ils sont **révisables** et versionnés indépendamment du cœur pédagogique ;
- ils sont **séparés du cœur générique** afin de préserver la **marque blanche** et de
  permettre une adaptation par pays ;
- ils **orientent vers les sources officielles** et ne constituent pas un conseil
  juridique (voir [OPEN-QUESTIONS.md](OPEN-QUESTIONS.md)).
