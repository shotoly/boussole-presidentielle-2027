# Journal de gel et de remédiation du corpus — Boussole 2027 (`V3.1`)

**Date de référence du gel (*Corpus Snapshot Freeze*)** : **13 décembre 2026**  
**Couverture validée** : **958 / 1 200 positions documentées (`79,8 %`)** · **242 positions `null`** · **100 questions atomiques (`10 × 10`)** · **30 questions Express (`>= 10/12` sur chacune)** · **100 % des questions Complètes à `>= 7/12`**.

Ce document trace l'ensemble des remédiations structurelles, réécritures atomiques, arbitrages documentaires et rejets effectués lors du passage au gel **V3.1** afin d'éliminer les asymétries méthodologiques et documentaires du corpus V3 initial.

---

## 1. Refonte unidimensionnelle et parité des 100 questions (`src/data/questions.json`)

### 1.1 Réécritures atomiques (suppression des questions composées et comparatives)
- **Zéro formulation « plutôt qu'… »** : scission des items à double levier ou à arbitrage relatif (`Q2`, `Q7`, `Q24`, `Q30`, `Q32`, `Q34`, `Q57`, `Q60`, `Q66`, `Q84`, `Q100`, et audit intégral des 100 énoncés) en leviers politiques uniques, unidimensionnels et formulés sans subordonnée justificative (`afin de`, `car`) ni adverbe non quantifié (`fortement`, `massivement`, etc.).
- **Parité intra-thème exacte** : dans **chacun des 10 thèmes individuellement**, le nombre de questions de polarité `progressive_interventionist` égale exactement le nombre de questions `conservative_liberal` (globalement `43` / `43` / `14` en parcours Complet ; `13` / `13` / `4` en mode Express). L'écart d'acquiescement pur entre pôles gauche et droite demeure strictement inférieur à `6` points sous les deux modes de pondération (`theme-equal` et `question-weighted`).
- **Correction des fiches `help.pro` / `help.con` inversées** : réécriture et normalisation de `Q28`, `Q38`, `Q80` et contrôle des 100 questions (`help.pro` débutant par « Ses/Les partisans… », `help.con` par « Ses/Les opposants… », écart de longueur `<= 15 %`).
- **Ancrage lexical (`topicKeywords`)** : ajout sur l'ensemble des 100 questions de `3` à `6` radicaux spécifiques vérifiés automatiquement contre chaque `verbatimQuote`.

### 1.2 Remplacement de 8 questions sous-documentées et rééquilibrage Express
Huit questions initialement inférieures à `7/12` ou insuffisamment sourcées en 2022–2026 ont été remplacées dans leur thème exact par des leviers centraux du débat public 2025–2026 documentés à `>= 7/12` :
- `Q8` (`salaires-travail-emploi`) → `revalorisation-point-indice-fonctionnaires` (`7/12`)
- `Q10` (`salaires-travail-emploi`) → `garantie-emploi-chomeurs-longue-duree` (`10/12`)
- `Q30` (`retraites-solidarites`) → `gel-prestations-sociales-annee-blanche` (`7/12`)
- `Q37` (`sante-bioethique-societal`) → `pole-public-production-medicaments` (`7/12`)
- `Q43` (`ecole-superieur-recherche`) → `groupes-niveau-fin-college-unique` (`11/12`, basculée en `inExpressMode: true`)
- `Q68` (`logement-transports-amenagement`) → `developpement-fret-lignes-ferroviaires` (`7/12`)
- `Q82` (`justice-securite-institutions`) → `regulation-carcerale-contraignante` (`8/12`)
- `Q86` (`justice-securite-institutions`) → `recrutement-magistrats-greffiers-delais` (`8/12`)

Échanges de drapeau `inExpressMode` pour garantir `>= 10/12` sur les 30 questions Express tout en conservant l'exacte parité intra-thème et globale (`13` / `13` / `4`) : `Q10 → Q6`, `Q12 → Q13`, `Q27 → Q26`, `Q41 → Q43`, `Q42 → Q45`, `Q66 → Q64`, `Q73 → Q75`, `Q84 → Q83`.

### 1.3 Diversification pluraliste des `contextSources`
Sur **135 sources contextuelles** référencées dans `questions.json` (toutes consignées dans `docs/programmes-2027-primaires.md`), seules **5 relèvent de `*.gouv.fr` (`3,7 %`)** et **20 de `vie-publique.fr` (`14,8 %`)**, la majorité (**81,5 %**) émanant d'instituts statistiques, de juridictions financières et d'autorités publiques indépendantes (**INSEE**, **Cour des comptes**, **COR**, **IPP**, **OFCE**, **Défenseur des droits**, **CNCDH**, **Haut Conseil pour le climat**, **ADEME**, **Eurostat**, **Légifrance**, **Assemblée nationale**, **Sénat**), avec neutralisation des formulations alarmistes dans `help.context`.

---

## 2. Audit des 1 200 positions, rejets et monotonie `radical_supersede` (`src/data/positions.json`)

### 2.1 Éléments rejetés, corrigés ou ramenés à `null`
- **Imputations à des tiers sans mandat national** : suppression ou ré-ancrage des citations issues de tiers non mandatés par la candidature nationale (ex. propos de Sarah Knafo pour Éric Zemmour, Pierre Ouzoulias pour Fabien Roussel, Jordan Bardella non repris par le programme RN, ou François Bayrou pour Gabriel Attal/Édouard Philippe).
- **Sources hors fenêtre ou interdites** : maintien à zéro de toute source antérieure à `2022-01` (y compris dans les chemins d'URL), de tout domaine de fédération locale (`fedeXX.*`), de toute pétition isolée (`/petition/`) et de tout comparateur ou quiz électoral tiers.
- **Reclassification de citations vagues, hors sujet ou postérieures au gel** : chaque `verbatimQuote` actif a été contrôlé mot à mot (normalisé) dans `docs/programmes-2027-primaires.md` ou `docs/programmes-2027.md` et vérifié contre des `topicKeywords` stricts (`>= 3` caractères, sans chiffres isolés, identifiants de scrutin ni noms de partis). Ont été retirés ou remplacés les extraits génériques sans rattachement à l'instrument exact, les doublons au-delà de `2` questions pour un même candidat, et toute source postérieure au `13 décembre 2026`.
- **Reclassification intégrale des niveaux de preuve (`sourceTier`)** : suppression du tier non mappé `parliamentary_vote` (`13` entrées + alignement des scrutins Assemblée nationale/Sénat sur `primary_official_speech_or_bill`, des articles LCP/Public Sénat `>= 2025-01` sur `secondary_parliamentary_media` et des sources `< 2025-01` sur `historical_2022_2024`).
- **Atomicité finale (`Q7`, `Q24`, `Q49`, `Q66`, `Q100`) & correction de `docs/programmes-2027-primaires.md`** : recentrage de `Q7` sur la primauté des accords d'entreprise / allègement du Code du travail, de `Q24` sans double seuil chiffré, de `Q49` sur le repas CROUS à 1 €, de `Q66` sur le statut fiscal du bailleur privé (sans clause finale « pour »), de `Q100` sur les clauses miroirs obligatoires, et correction de la note méthodologique de `docs/programmes-2027-primaires.md` sur le codage `+2` (`radical_supersede`) de Nathalie Arthaud sur l'ISF/taxe Zucman.

### 2.2 Règle de monotonie stricte sur `radical_supersede`
- **Zéro `radical_supersede` à `score: 0`** : l'ensemble des arbitrages technologiques ou rejets non directionnels (ex. rejet des deux pôles sur le nucléaire ou les renouvelables) a été reclassé en `'conditional_or_local'` ou `'standard'`.
- Les **8 positions** conservant `positionType: 'radical_supersede'` (toutes portées par Nathalie Arthaud / Lutte ouvrière en dépassement anticapitaliste d'une mesure directionnelle, ex. `retablissement-isf`, `taxe-hauts-patrimoines-100m`, `federalisme-europeen-fin-veto`) portent toutes un score extrême **`|score| === 2`** (`+2` ou `-2`).

### 2.3 Répartition par niveau de preuve (`SourceTier`) et couverture par candidat

| Niveau (`SourceTier`) | Nombre de positions | Part des `958` documentées |
| :--- | :---: | :---: |
| `primary_campaign_2027` | 554 | 57,8 % |
| `primary_official_speech_or_bill` | 167 | 17,4 % |
| `historical_2022_2024` | 128 | 13,4 % |
| `party_platform_or_history` | 68 | 7,1 % |
| `secondary_parliamentary_media` | 41 | 4,3 % |

**Silences programmatiques authentiques documentés (positions maintenues à `null`)** :

| Candidat | Nuance officielle (`family`) | Couverture Complet (`/100`) | Couverture Express (`/30`) | Statut des `null` résiduels |
| :--- | :--- | :---: | :---: | :--- |
| **Jean-Luc Mélenchon** | Gauche | 97 / 100 | 30 / 30 | Silences ponctuels vérifiés (ex. gel prestations) |
| **Gabriel Attal** | Centre | 95 / 100 | 29 / 30 | Silences ponctuels (ex. préférence nationale aides sociales) |
| **Bruno Retailleau** | Droite | 93 / 100 | 29 / 30 | Silences ponctuels |
| **Édouard Philippe** | Centre | 88 / 100 | 30 / 30 | Silences ponctuels |
| **Fabien Roussel** | Gauche | 85 / 100 | 30 / 30 | Silences ponctuels |
| **Raphaël Glucksmann** | Gauche | 85 / 100 | 28 / 30 | Silences sur certains leviers techniques |
| **Marine Le Pen** | Extrême droite | 84 / 100 | 29 / 30 | Silences assumés ou absence de position vérifiée |
| **David Lisnard** | Droite | 77 / 100 | 30 / 30 | Silences sur certains scrutins parlementaires |
| **Nicolas Dupont-Aignan** | Droite | 74 / 100 | 28 / 30 | Silence authentique sur `26` leviers bioéthiques, fiscaux ou techniques |
| **Nathalie Arthaud** | Extrême gauche | 73 / 100 | 28 / 30 | Silence authentique sur `27` réglages fiscaux ou institutionnels réformistes |
| **Dominique de Villepin** | Centre | 62 / 100 | 25 / 30 | Programme centré sur le régalien/social-macro ; `38` leviers micro à `null` |
| **Éric Zemmour** | Extrême droite | 45 / 100 | 20 / 30 | Silence authentique sur `55` leviers techniques/micro-fiscaux ; aucune extrapolation tierce |

---

## 3. Nomenclature officielle symétrique (`src/data/candidates.json`) & Gouvernance

- Remplacement des 12 libellés éditoriaux hétérogènes par les **5 nuances officielles du Ministère de l'Intérieur et du Conseil d'État** (`Extrême gauche`, `Gauche`, `Centre`, `Droite`, `Extrême droite`), complétées par le champ factuel `parliamentaryGroup`.
- Suppression de toute annotation asymétrique (mentions judiciaires individuelles ou comptages internes disparates) dans `candidates.json`.
- Entrée en vigueur du **protocole de gel daté (*Corpus Snapshot Freeze*)** dans `CONTRIBUTING.md`, `docs/protocole-methodologique.md` et la suite automatisée `src/engine/corpus.test.ts`.
