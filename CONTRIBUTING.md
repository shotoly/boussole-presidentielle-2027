# Gouvernance éditoriale, sources et droit de rectification — Boussole 2027

**Boussole 2027** est une initiative citoyenne indépendante et non partisane. Elle ne relève ni du Gouvernement français, ni du Ministère de l'Intérieur, ni du Conseil constitutionnel.

Ce document fixe de manière publique et vérifiable les règles d'admissibilité des sources, le protocole de codage et la **procédure contradictoire de rectification** ouverte aux équipes de campagne, aux candidats, aux élus et aux citoyens.

---

## 1. Protocole de gel du corpus (*Corpus Snapshot Freeze*) et canaux de contribution

### 1.1 Gel daté du corpus (pas d'actualisation ad hoc au fil de l'eau)

Afin de garantir une parfaite équité entre les 12 candidatures, le corpus de **Boussole 2027** fonctionne par **instantanés datés et gelés** (*Corpus Snapshot Freeze*, gel actuel **V3.1 au 13 décembre 2026**). **Aucune modification isolée reçue par courrier électronique n'est intégrée à chaud** entre deux gels datés.

### 1.2 Voie unique d'évolution — Pull Request ou Issue publique tracée

Toute proposition de rectification factuelle, de nouveau gel daté ou de mise à jour documentaire passe exclusivement par le dépôt public :
- <https://github.com/shotoly/boussole-presidentielle-2027>

*(Le courrier électronique éditorial mentionné dans la modale *Mentions légales* reste exclusivement dédié aux obligations légales LCEN/RGPD et au signalement initial redirigeant vers une Issue/PR publique ; il ne déclenche aucune modification unilatérale du corpus hors revue publique.)*

*(Avertissement : la consultation du dépôt GitHub redirige vers un service tiers susceptible de journaliser votre visite ou de déposer des traceurs selon ses propres conditions.)*

---

## 2. Procédure publique contradictoire (règle des 2 sources et revue symétrique)

La procédure est ouverte via *Pull Request* ou *Issue* publique à toute **équipe de campagne**, tout **candidat**, tout **mandataire** et tout **citoyen**.

### 2.1 Éléments obligatoires à joindre à la demande

Afin que l'arbitrage soit objectif et traçable, toute *Pull Request* ou demande de création, de modification ou de retrait de position doit préciser :

1. **La candidature et la question concernées** : nom du candidat (`candidateId`) et numéro ou identifiant de la proposition (`questionId`, de `1` à `100`).
2. **Au moins deux (2) sources publiques indépendantes datées `>= 2022-01`** : URLs publiques directes ou références parlementaires officielles vérifiables (ex. programme national + compte rendu officiel / presse parlementaire de référence), à l'exclusion de toute capture d'écran isolée.
3. **La citation exacte (*verbatim*)** : extrait textuel fidèle issu des sources fournies, contenant au moins un mot-clé `topicKeywords` de la question et permettant d'établir sans ambiguïté la position du candidat ou de sa formation nationale.
4. **Le codage proposé et sa justification** : score souhaité sur l'échelle (`-2`, `-1`, `0`, `+1`, `+2`, ou `null` en cas d'absence de prise de position documentée), type de position (`standard`, `conditional_or_local` ou `radical_supersede` strictement monotone à `|score| === 2`) et courte argumentation au regard du barème (`codingRubric`) de la question.

### 2.2 Délai d'examen et intégration au prochain gel daté

- **Accusé de réception et examen** : toute *Issue* ou *Pull Request* complète est examinée sous **5 jours ouvrés** (délai ramené à **48 heures** durant la campagne officielle à partir de mars 2027).
- **Vérification contradictoire et symétrique** :
  - Toute rectification factuelle d'une erreur matérielle sur une source du **13 décembre 2026 ou antérieure** est corrigée dans un correctif daté de la version gelée après vérification contradictoire.
  - Les prises de position **postérieures à la date de gel** sont consignées en file d'attente publique et intégrées **simultanément pour l'ensemble des 12 candidatures** lors de la publication du gel suivant (et lors de la bascule légale sur la liste officielle du **Conseil constitutionnel** en mars 2027).
  - Si une demande ne satisfait pas aux critères de recevabilité (moins de deux sources indépendantes vérifiables, source antérieure à `2022-01`, imputation à un tiers sans mandat national, fédération locale, pétition isolée, comparateur tiers), un refus motivé est publié publiquement sur le fil concerné.

### 2.3 Traçabilité publique dans `docs/`

Chaque arbitrage accepté ou rectifié donne lieu à :
1. La mise à jour synchronisée de la source et de l'extrait verbatim dans `docs/programmes-2027-primaires.md` (et, le cas échéant, la consignation de la décision méthodologique dans `docs/protocole-methodologique.md`).
2. La mise à jour de `src/data/positions.json` (`score`, `positionType`, `summary`, `verbatimQuote`, `codingRationale`, `sourceLabel`, `sourceUrl`, `sourceDate`, `sourceTier`).
3. L'ajout d'une entrée datée dans `docs/CHANGELOG-CORPUS.md` et l'exécution complète de la porte automatisée `src/engine/corpus.test.ts`.

---

## 3. Hiérarchie et critères d'admissibilité des sources (`SourceTier`)

Toutes les positions documentées (`score !== null`) doivent respecter des critères uniformes appliqués **symétriquement aux 12 candidatures**.

### 3.1 Les 6 niveaux de preuve (`SourceTier`)

Par ordre décroissant de priorité documentaire :

| Niveau (`SourceTier`) | Périmètre et exemples |
| :--- | :--- |
| `primary_campaign_2027` | Programme officiel publié pour la présidentielle 2027, site officiel de campagne 2027, accord de coalition officiel ou livret thématique officiel 2025–2026 |
| `primary_official_speech_or_bill` | Discours officiel daté, tribune signée, proposition de loi ou amendement déposé par le candidat ou son groupe parlementaire (2025–2026) |
| `party_platform_or_history` | Programme national de référence du parti du candidat (ex. programme législatif 2024 ou congrès 2025–2026 non démenti par la candidature 2027) |
| `parliamentary_vote` | Vote nominatif ou scrutin public 2025–2026 à l'Assemblée nationale, au Sénat ou au Parlement européen |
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

1. **Citation strictement vérifiable et alignement lexical** : chaque `verbatimQuote` non nul dans `src/data/positions.json` doit apparaître textuellement (après normalisation typographique) dans `docs/programmes-2027-primaires.md` ou `docs/programmes-2027.md`, contenir au moins un `topicKeywords` de la question cible, ne pas être réutilisé sur plus de `2` questions par candidat, et chaque `sourceUrl` active ainsi que chaque `help.contextSources[].url` doit figurer verbatim dans `docs/programmes-2027-primaires.md`.
2. **Absence de paraphrase inventée** : lorsqu'aucune source conforme n'existe pour un couple `(candidat, question)`, la position **doit** rester codée `score: null` avec tous ses champs de source à `null`.
3. **Suite de tests et build au vert** : toute contribution doit passer sans erreur :
   ```bash
   npm test       # Exécute src/engine/scoring.test.ts et src/engine/corpus.test.ts
   npm run build  # Exécute tsc --noEmit && vite build
   ```
