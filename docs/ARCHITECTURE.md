# ARCHITECTURE — Proposition (non implémentée)

> Document fondateur. **Aucune infrastructure n'est configurée pendant la phase de
> fondation** (ni Supabase, ni Vercel, ni Bunny, ni Stripe, aucune base de données).
> Ce document décrit une architecture **proposée**. Voir aussi :
> [PRODUCT-SPEC.md](PRODUCT-SPEC.md) · [ROADMAP.md](ROADMAP.md) ·
> [adr/README.md](adr/README.md) · [OPEN-QUESTIONS.md](OPEN-QUESTIONS.md)

## Statut des décisions

Ce document distingue clairement :

- ✅ **Décision actée** : validée, engage la suite (peu nombreuses à ce stade).
- 🟡 **Orientation à valider** : proposée, à confirmer par un ADR avant implémentation.

À ce stade, la stack complète est une **orientation** : les choix définitifs devront
être **argumentés dans un ADR** ([adr/](adr/README.md)) avant leur implémentation.

## Décisions actées à ce jour

- ✅ **Documentation avant développement** : les fondations pédagogiques et produit
  sont créées et validées avant tout code (voir
  [ADR 0001](adr/0001-documentation-before-development.md)).
- ✅ **Aucune infrastructure ni secret** committé pendant la fondation.
- ✅ **TypeScript strict** exigé lorsque le code démarrera (voir [CLAUDE.md](../CLAUDE.md)).
- ✅ **Compatibilité marque blanche** : l'identité de marque (thème, textes, certains
  contenus) doit être paramétrable sans refonte structurelle.

## Vue d'ensemble proposée

```
Participante / Admin (navigateur, mobile d'abord)
        │
        ▼
Frontend  (Next.js + TypeScript strict + Tailwind CSS)   🟡
        │
        ▼
Backend / API  (routes serveur Next.js)                  🟡
        │
        ├── Auth            (Supabase Auth)               🟡
        ├── Base de données (Supabase PostgreSQL)         🟡
        ├── Stockage        (Supabase Storage)            🟡
        ├── Vidéos          (Bunny Stream)                🟡
        ├── Emails          (Resend)                      🟡
        ├── Communauté      (Discord)                     🟡
        ├── Paiements       (Stripe — tranche ultérieure) 🟡
        └── IA              (API d'IA — copilote encadré) 🟡
        │
        ▼
Hébergement / déploiement  (Vercel)                       🟡
```

## Composants

### Frontend 🟡
- **Next.js** (App Router envisagé), **TypeScript strict**, **Tailwind CSS**.
- Contraintes de conception dès le départ : **accessibilité** (contrastes, clavier,
  ARIA), **responsive mobile d'abord**, sobriété visuelle, thématisation marque
  blanche.
- **Format d'auteur ≠ format affiché** : la participante lit un **cours riche rendu en
  HTML**, mais le contenu est **rédigé et versionné au format d'auteur** (Markdown/MDX
  ou données structurées **dans Git**, orientation V1), **pas** en HTML brut. Rendu sûr
  (assainissement) à prévoir. Voir [CONTENT-MODEL.md](CONTENT-MODEL.md).

### Backend / API 🟡
- Logique côté serveur via les **routes serveur de Next.js** (orientation), à
  confronter à une API dédiée si le besoin grandit.
- Séparation nette entre logique métier, accès données et présentation.

### Authentification 🟡
- **Supabase Auth** envisagé (email + mot de passe au minimum, options ultérieures à
  décider).
- Gestion des rôles : participante, administrateur/équipe, intervenant.
- Sécurité : sessions, protection des routes admin, moindre privilège.

### Base de données 🟡
- **PostgreSQL via Supabase** pour l'**état de la participante** (progression, réponses,
  livrables, corrections). **Aucune base créée pendant la fondation.**
- Le **contenu éditorial** (cours, missions) vit **hors base**, versionné dans Git
  (format d'auteur) ; la base porte l'**état**, pas le contenu source.
- Le modèle de données devra refléter [CONTENT-MODEL.md](CONTENT-MODEL.md).
- **Règle permanente** : ne jamais modifier une migration déjà appliquée ; toute
  évolution passe par une nouvelle migration (voir [CLAUDE.md](../CLAUDE.md)).

### Stockage 🟡
- **Stockage privé** (Supabase Storage envisagé) pour les **médias et fichiers de
  livrables**.
- Contrôle d'accès par rôle ; **pas d'exposition publique par défaut**.

### Vidéos 🟡
- **Bunny Stream** envisagé pour l'hébergement et la lecture des vidéos courtes
  intégrées aux missions.
- Intégration via lecteur embarqué ; contrôle d'accès à définir (voir
  [OPEN-QUESTIONS.md](OPEN-QUESTIONS.md)).

### Emails 🟡
- **Resend** envisagé pour les emails transactionnels (compte, notifications de
  correction, rappels).

### Communauté 🟡
- **Discord** envisagé pour la communauté et l'entraide (étape « demander à la
  communauté » du protocole d'autonomie).

### Paiements (futurs) 🟡
- **Stripe** envisagé, mais **hors** de la première tranche applicative (voir
  [ROADMAP.md](ROADMAP.md)). Aucune configuration pendant la fondation.

### IA 🟡
- **API d'IA** pour l'assistant pédagogique et la correction assistée.
- Posture **copilote** : encadrement des prompts, vérification par la participante,
  jamais de substitution au jugement (voir [PEDAGOGY.md](PEDAGOGY.md)).
- Clés d'API en variables d'environnement uniquement ; jamais committées.

### Administration 🟡
- Interface d'édition de contenu, de suivi des livrables et de correction encadrée.
- Conçue pour **limiter la charge opérationnelle** de la fondatrice et de l'équipe
  (automatisations, correction assistée, contenus réutilisables).

## Exigences transversales

### Sécurité 🟡
- Moindre privilège, protection des routes admin, validation des entrées.
- **Aucun secret** dans le dépôt ; usage exclusif de variables d'environnement.
- Assainissement du HTML éditorial rendu.

### Observabilité 🟡
- Journalisation applicative et suivi d'erreurs (outil à décider).
- Indicateurs produit sobres (progression, complétion) sans surveillance intrusive.

### Sauvegardes 🟡
- Sauvegardes régulières de la base et du stockage (stratégie à définir avec le
  fournisseur retenu).

### Environnements 🟡
- **local** : développement sur poste, données de test uniquement.
- **preview** : environnement de prévisualisation par branche (déploiements de PR).
- **production** : environnement stable, secrets isolés, sauvegardes actives.
- Aucune donnée réelle sensible en local ou en preview.

## Principe directeur : faible charge opérationnelle

L'architecture doit servir un objectif produit : **limiter la dépendance à
l'intervention quotidienne de l'équipe** (voir [VISION.md](VISION.md)). Cela oriente
vers : contenus réutilisables et versionnés, correction assistée par IA en première
ligne, automatisations d'emails et de progression, et administration efficace.

## Compatibilité marque blanche 🟡

La compatibilité marque blanche est **préparée**, pas **construite** en V1.

**Prévu en V1** :
- **design tokens** (couleurs, typographie, logo) ;
- **textes de marque configurables** ;
- **séparation** nette entre « contenu générique réutilisable » et « personnalisation
  de marque » ;
- le cœur générique n'emploie pas de langage religieux (voir [VISION.md](VISION.md)).

### Direction artistique et design tokens 🟡

- La **palette et la typographie officielles** (Sora / Inter / Caveat, tokens
  `--ss-*`) sont définies dans [PRODUCT-SPEC.md](PRODUCT-SPEC.md) (§16 bis) et doivent
  être **centralisées dans les design tokens** ; c'est la **seule** source de vérité.
  Aucune nouvelle couleur structurante sans justification ; variations d'opacité
  autorisées.
- **Source d'inspiration** : la référence visuelle officielle (page opt-in
  `optin_sio_responsive.html`) est une **référence de design, pas une base technique à
  copier**. Ne **jamais** réutiliser : script/formulaire Systeme.io, popup opt-in, URLs
  juridiques de la page, hacks CSS propres à Systeme.io, logo en base64, structure
  no-scroll de landing, textes commerciaux non validés.
- **Effets** (halos mauves, badges pilule, CTA dégradé, bordures translucides)
  implémentés comme **utilitaires thématisables**, **plus discrets** dans les espaces de
  travail (voir [PRODUCT-SPEC.md](PRODUCT-SPEC.md)).
- **Accessibilité (contrainte forte)** : **contraste WCAG AA** pour le texte
  (attention aux tons `muted` / `muted-2` sur fond sombre, réservés au secondaire) ;
  navigation clavier et ARIA ; **respect de `prefers-reduced-motion`** pour toutes les
  animations ; aucun effet décoratif qui nuit à la lisibilité des cours longs.
- Ces éléments sont une **spécification** : rien n'est implémenté pendant la phase de
  fondation (mise en œuvre en tranche **T2**, voir [ROADMAP.md](ROADMAP.md)).

**Explicitement hors V1** :
- **pas de multitenancy complet** ;
- **pas de portail multi-marques** ;
- **aucune complexité technique anticipée** sans **client marque blanche réel**.

> Chaque orientation 🟡 ci-dessus devra faire l'objet d'un ADR argumenté avant
> implémentation.
