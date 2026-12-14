# Gouvernance éditoriale, sources et droit de rectification — Boussole 2027

**Boussole 2027** est une initiative citoyenne indépendante et non partisane. Elle ne relève ni du Gouvernement français, ni du Ministère de l'Intérieur, ni du Conseil constitutionnel.

Ce document fixe de manière publique et vérifiable les règles d'admissibilité des sources, le protocole de codage et la **procédure contradictoire de rectification** ouverte aux équipes de campagne, aux candidats, aux élus et aux citoyens.

---

## 1. Canaux de signalement (sans compte GitHub requis)

### Voie principale — E-mail éditorial non nominatif

Pour signaler une erreur factuelle, une évolution de programme ou exercer un droit de rectification, **aucun compte GitHub n'est requis**. Écrivez directement à l'adresse éditoriale configurée via `VITE_LEGAL_EDITORIAL_EMAIL` (également affichée dans la modale *Mentions légales & Confidentialité* et la vue *Méthodologie & Sources* de l'application ; valeur de repli générique : `contact-editorial@boussole2027.example`).

### Voie secondaire — Dépôt source (transparence technique)

Le code source, le corpus JSON et la documentation de référence sont librement consultables sur le dépôt public :
- <https://github.com/shotoly/boussole-presidentielle-2027>

*(Avertissement : la consultation du dépôt GitHub redirige vers un service tiers susceptible de journaliser votre visite ou de déposer des traceurs selon ses propres conditions.)*

---

## 2. Procédure publique contradictoire de droit de rectification

La procédure est ouverte à toute **équipe de campagne**, tout **candidat**, tout **mandataire** et tout **citoyen**.

### 2.1 Éléments obligatoires à joindre à la demande

Afin que l'arbitrage soit objectif et traçable, toute demande de création, de modification ou de retrait de position doit préciser :

1. **La candidature et la question concernées** : nom du candidat (`candidateId`) et numéro ou identifiant de la proposition (`questionId`, de `1` à `100`).
2. **Une source recevable datée à partir de janvier 2022 (`>= 2022-01`)** : URL publique directe ou référence parlementaire officielle vérifiable (pas de capture d'écran isolée sans lien vérifiable).
3. **La citation exacte (*verbatim*)** : extrait textuel fidèle issu de la source fournie permettant d'établir sans ambiguïté la position du candidat ou de sa formation politique.
4. **Le codage proposé et sa justification** : score souhaité sur l'échelle (`-2`, `-1`, `0`, `+1`, `+2`, ou `null` en cas d'absence de prise de position documentée), type de position (`standard`, `conditional_or_local` ou `radical_supersede`) et courte argumentation au regard du barème (`codingRubric`) de la question.

### 2.2 Délai d'examen et traitement contradictoire

- **Accusé de réception et examen** : toute demande complète reçue via l'e-mail éditorial est examinée sous **5 jours ouvrés** (délai ramené à **48 heures** durant la campagne officielle à partir de mars 2027).
- **Vérification contradictoire** :
  - Si la demande émane d'une **équipe de campagne ou d'un candidat** et s'appuie sur une source publique officielle datée `>= 2022-01` (démenti explicite, programme actualisé, vote ou déclaration officielle), la mise à jour est intégrée avec mention de la source la plus récente.
  - En cas de **position divergente** entre une déclaration récente et un vote ou programme antérieur non rétracté, la rectification retient la position officiellement réaffirmée la plus récente tout en conservant une note factuelle datée dans `codingRationale`.
  - Si une demande ne satisfait pas aux critères de recevabilité (source antérieure à `2022-01`, fédération locale, pétition isolée, comparateur tiers), un refus motivé est renvoyé au demandeur en précisant les pièces manquantes.

### 2.3 Traçabilité publique dans `docs/`

Chaque arbitrage accepté ou rectifié donne lieu à :
1. La mise à jour synchronisée de la source et de l'extrait verbatim dans `docs/programmes-2027-primaires.md` (et, le cas échéant, la consignation de la décision méthodologique dans `docs/protocole-methodologique.md`).
2. La mise à jour de `src/data/positions.json` (`score`, `positionType`, `summary`, `verbatimQuote`, `codingRationale`, `sourceLabel`, `sourceUrl`, `sourceDate`, `sourceTier`).
3. Un historique consultable publiquement dans les commits du dépôt et dans les notes de version / documentation du dossier `docs/`.

---

## 3. Hiérarchie et critères d'admissibilité des sources (`SourceTier`)

Toutes les positions documentées (`score !== null`) doivent respecter des critères uniformes appliqués **symétriquement aux 12 candidatures**.

### 3.1 Les 5 niveaux de preuve (`SourceTier`)

Par ordre décroissant de priorité documentaire :

| Niveau (`SourceTier`) | Périmètre et exemples |
| :--- | :--- |
| `primary_campaign_2027` | Programme officiel publié pour la présidentielle 2027, site officiel de campagne 2027, accord de coalition officiel ou livret thématique officiel 2025–2026 |
| `primary_official_speech_or_bill` | Discours officiel daté, tribune signée, proposition de loi ou amendement déposé par le candidat ou son groupe parlementaire (2025–2026) |
| `party_platform_or_history` | Programme national de référence du parti du candidat (ex. programme législatif 2024 ou congrès 2025–2026 non démenti par la candidature 2027) |
| `historical_2022_2024` | Programme présidentiel 2022, législatives 2022 ou européennes 2024, ou vote parlementaire `2022-01` à `2024-12` non démenti depuis |
| `secondary_parliamentary_media` | Compte rendu parlementaire officiel ou média parlementaire institutionnel (Public Sénat, LCP, Assemblée nationale, Sénat) rapportant fidèlement une déclaration ou un vote daté `>= 2025-01` |

### 3.2 Plancher temporel dur (`>= 2022-01`) et règle symétrique `2022–2024`

- **Plancher dur `2022-01`** : aucune position ne peut être codée à partir d'une source antérieure à janvier 2022 (les prises de position de 2007, 2009, 2012, 2017 ou 2019 non réaffirmées depuis janvier 2022 sont obligatoirement codées `score: null`).
- **Règle symétrique `historical_2022_2024`** :
  - Toute source datée entre `2022-01` et `2024-12` porte obligatoirement `sourceTier: "historical_2022_2024"`.
  - Cette règle de repli s'applique de manière identique aux 12 candidatures, avec badge explicite dans l'interface et option utilisateur permettant d'exclure du calcul les positions antérieures à 2025 non réactualisées.

### 3.3 Sources strictement interdites

Sont automatiquement rejetées (y compris par la suite de tests automatisés) :
- **Fédérations et sections locales** : tout domaine ou sous-domaine de fédération départementale ou locale (motif `fedeXX.*`, ex. `fede32.*`, `fede83.*`, etc.), qui n'engage pas le programme national d'une candidature présidentielle.
- **Pétitions militantes isolées** : pages `/petition/` ou pétitions en ligne non reprises dans le programme national officiel ou une proposition parlementaire du candidat.
- **Comparateurs et quiz électoraux tiers** : interdiction absolue de recopier ou citer des boussoles, comparateurs ou agrégateurs tiers (`swipetonvote.fr`, `votons-2027.fr`, `monvote2027.fr`, `quizz-du-berger.com`, `boussolepolitique.fr`, `ifrap.org`, `carriva.fr`, `barometre-2027.fr`, `civiqo.fr`, `poligraph.fr`, `candidator.fr`, `repere2027.fr`, `objectif2027.fr`, `polradar.fr`, `komunemedia.fr`, `noussommesvivants.co`, `trajectoiresfrance.com`, `presidentielle-france.fr`).

---

## 4. Auditabilité technique et validation obligatoire avant intégration

Aucune modification de score, de libellé de question ou de source n'est acceptée sans synchronisation complète et validation automatisée :

1. **Citation strictement vérifiable** : chaque `verbatimQuote` non nul dans `src/data/positions.json` doit apparaître textuellement (après normalisation typographique) dans `docs/programmes-2027-primaires.md` ou `docs/programmes-2027.md`, et chaque `sourceUrl` active ainsi que chaque `help.contextSources[].url` doit figurer verbatim dans `docs/programmes-2027-primaires.md`.
2. **Absence de paraphrase inventée** : lorsqu'aucune source conforme n'existe pour un couple `(candidat, question)`, la position **doit** rester codée `score: null` avec tous ses champs de source à `null`.
3. **Suite de tests et build au vert** : toute contribution doit passer sans erreur :
   ```bash
   npm test       # Exécute src/engine/scoring.test.ts et src/engine/corpus.test.ts
   npm run build  # Exécute tsc --noEmit && vite build
   ```
