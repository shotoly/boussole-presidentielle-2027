# Protocole méthodologique — Boussole 2027

**Date de référence du corpus** : 13 décembre 2026 (gel de corpus **V3.1.1** — 10 thèmes × 10 questions atomiques, 12 personnalités, 1 200 paires dont **927 positions documentées** (77,3 %) et **273 positions non documentées (`null`)**).

Ce document formalise les règles éditoriales, documentaires, statistiques et mathématiques régissant la constitution du corpus, le codage des positions et le calcul des proximités politiques dans **Boussole 2027**. Il constitue la référence publique destinée aux utilisateurs, observateurs, équipes de campagne et contributeurs souhaitant vérifier ou contester un codage (voir également `CONTRIBUTING.md`).

---

## 1. Critères objectifs d'inclusion des personnalités politiques

### 1.1 Périmètre arrêté au 13 décembre 2026 (phase pré-officielle)

À la date d'arrêté du 13 décembre 2026 — soit avant l'ouverture du recueil officiel des parrainages — la liste des 12 personnalités intégrées dans le comparateur repose sur des critères objectifs et publics vérifiables :

1. **Candidature déclarée ou investiture partisane structurante** : personnalité ayant officiellement annoncé sa candidature à l'élection présidentielle de 2027, remporté une primaire nationale ou été investie par un parti ou une coalition nationale disposant d'une représentation parlementaire ou d'une implantation nationale établie.
2. **Représentation du spectre politique pluraliste** : couverture équilibrée de l'ensemble des grandes nuances du spectre politique français selon les catégories officielles du Ministère de l'Intérieur et du Conseil d'État (`Extrême gauche`, `Gauche`, `Centre`, `Droite`, `Extrême droite`), complétées par le rattachement parlementaire factuel (`parliamentaryGroup`), sans sélection ni qualification ad hoc discrétionnaire.
3. **Seuil minimal de corpus documenté** : disponibilité d'un socle public de déclarations ou de documents programmatiques vérifiables permettant de documenter au moins 15 des 30 questions du parcours Express (≥ 50 % de couverture Express).

Les situations judiciaires en cours, les procédures d'appel ou les controverses politiques individuelles ne constituent **jamais** un motif d'exclusion ou de commentaire asymétrique tant que l'inéligibilité définitive n'est pas prononcée en droit électoral applicable.

### 1.2 Nomenclature officielle symétrique des 12 candidatures (`family`, `parliamentaryGroup`, portraits)

Afin d'éviter toute labellisation éditoriale asymétrique (notamment l'usage d'étiquettes sur mesure opposant « souverainiste / nationale / identitaire » d'un côté et des nuances plus fines de l'autre), `src/data/candidates.json` applique **strictement et symétriquement** les **5 nuances officielles retenues par le Ministère de l'Intérieur et le Conseil d'État** (`Extrême gauche`, `Gauche`, `Centre`, `Droite`, `Extrême droite`), complétées factuellement par le groupe parlementaire d'appartenance (`parliamentaryGroup`) et l'année exacte du portrait archivé (`photoYear`, fichiers locaux sous `public/candidates/<id>.jpg`) :

| Candidat | Parti / Mouvement | Nuance officielle (`family`) | Rattachement parlementaire (`parliamentaryGroup`) | `photoYear` |
|---|---|---|---|---|
| Nathalie Arthaud | Lutte ouvrière (LO) | Extrême gauche | Aucun groupe parlementaire (hors Parlement) | 2024 |
| Jean-Luc Mélenchon | La France insoumise (coalition Les Écologistes) | Gauche | La France insoumise – Nouveau Front Populaire (AN) / La Gauche (PE) | 2026 |
| Fabien Roussel | Parti communiste français (PCF) | Gauche | Gauche Démocrate et Républicaine (AN) | 2018 |
| Raphaël Glucksmann | Place publique (Primaire social-démocrate) | Gauche | Socialistes et Démocrates — S&D (PE) | 2024 |
| Dominique de Villepin | La France humaniste | Centre | Aucun groupe parlementaire propre | 2010 |
| Gabriel Attal | Renaissance | Centre | Ensemble pour la République (AN) | 2025 |
| Édouard Philippe | Horizons | Centre | Horizons & Indépendants (AN) | 2024 |
| David Lisnard | Nouvelle Énergie | Droite | Aucun groupe parlementaire propre | 2026 |
| Bruno Retailleau | Les Républicains (LR) | Droite | Droite Républicaine (AN) / Les Républicains (Sénat) | 2025 |
| Nicolas Dupont-Aignan | Debout la France (DLF) | Droite | Aucun groupe parlementaire (hors Parlement) | 2019 |
| Marine Le Pen | Rassemblement national (RN) | Extrême droite | Rassemblement National (AN) / Patriotes pour l'Europe (PE) | 2025 |
| Éric Zemmour | Reconquête (REC) | Extrême droite | Aucun groupe parlementaire national / Europe des Nations Souveraines (PE) | 2022 |

*(Note : les valeurs exactes de `photoYear` dans `src/data/candidates.json` sont `2024, 2026, 2018, 2024, 2010, 2025, 2024, 2026, 2025, 2019, 2025, 2022`.)*

### 1.3 Règle de bascule officielle de mars 2027 (Conseil constitutionnel)

Dès la publication au *Journal officiel* en mars 2027 de la liste des candidats officiellement habilités à se présenter par le **Conseil constitutionnel** (validation d'au moins 500 parrainages d'élus), le corpus bascule mécaniquement sur cette liste légale :
- Toute personnalité figurant dans la liste pré-officielle qui ne recueillerait pas les parrainages requis ou se retirerait est archivée hors comparateur principal.
- Toute candidature qualifiée par le Conseil constitutionnel qui n'était pas encore présente dans le périmètre de décembre 2026 est intégrée avec la même grille de codage et les mêmes règles de sourcing.

---

## 2. Structure du questionnaire : 10 thèmes × 10 questions atomiques

### 2.1 Découpage thématique et mode Express

Le questionnaire comprend exactement **100 questions atomiques** réparties à parité sur **10 thèmes** (10 questions par thème) couvrant l'ensemble des politiques publiques françaises :

1. `salaires-travail-emploi` — Salaires, travail & emploi
2. `fiscalite-budget-entreprises` — Fiscalité, budget & entreprises
3. `retraites-solidarites` — Retraites & solidarités
4. `sante-bioethique-societal` — Santé, bioéthique & droits sociétaux
5. `ecole-superieur-recherche` — École, enseignement supérieur & recherche
6. `energie-climat-agriculture` — Énergie, climat & agriculture
7. `logement-transports-amenagement` — Logement, transports & aménagement / Outre-mer
8. `immigration-nationalite-laicite` — Immigration, nationalité & laïcité
9. `justice-securite-institutions` — Justice, sécurité & institutions démocratiques
10. `europe-defense-diplomatie` — Union européenne, défense & diplomatie internationale

Dans chaque thème, exactement **3 questions** sont marquées `inExpressMode: true`, formant un parcours rapide de **30 questions** garantissant :
- une documentation effective d'au moins **10 candidats sur 12** sur chacune des 30 questions Express (`>= 10/12`), et d'au moins **6 candidats sur 12** sur chacune des 100 questions du parcours Complet (`>= 6/12`) ;
- une densité globale du corpus de **77,3 %** (**927 positions documentées sur 1 200**) tout en préservant un codage `null` honnête sur les leviers où un candidat est authentiquement silencieux ou sans source directe propre (ex. Éric Zemmour à `45/100`, Dominique de Villepin à `58/100`, Raphaël Glucksmann à `63/100`, Nathalie Arthaud à `71/100`, David Lisnard à `73/100`, Nicolas Dupont-Aignan à `74/100`).

### 2.2 Règles d'atomicité, de neutralité et de calibrage empirique

- **Atomicité stricte** : chaque question porte sur un levier politique unique et homogène ; aucune question ne combine deux propositions autonomes ou deux seuils distincts, et aucune ne contient de formulation comparative biaisée (« plutôt qu'… » ou « afin de… »).
- **Neutralité rédactionnelle** : suppression des subordonnées justificatives (« afin de… », « car… ») et des adverbes non quantifiés (« fortement », « massivement », « immédiatement », etc.).
- **Encadrement factuel et pluraliste (`help`)** :
  - `help.context` présente le cadre juridique ou statistique neutre sans cadrage alarmiste, adossé à au moins une source institutionnelle datée (`help.contextSources`), avec une **diversification pluraliste stricte** (`< 40 %` de domaines `*.gouv.fr` et `< 40 %` de `vie-publique.fr` au profit d'instituts statistiques, juridictions financières et autorités indépendantes : **INSEE**, **Cour des comptes**, **COR**, **IPP**, **OFCE**, **Défenseur des droits**, **CNCDH**, **Haut Conseil pour le climat**, **ADEME**, **Eurostat**, **Légifrance**, **Assemblées parlementaires**). Chaque URL citée dans `help.contextSources` figure dans `docs/programmes-2027-primaires.md`.
  - `help.pro` et `help.con` commencent uniformément par « Ses/Les partisans… » et « Ses/Les opposants… » et exposent les arguments avec un déséquilibre de longueur strictement contenu (`|len(pro) - len(con)| / max(len(pro), len(con)) ≤ 15 %`, minimum 40 caractères chacun).
- **Grille de codage et ancrage lexical (`codingRubric`, `topicKeywords`)** : chaque question définit précisément les cinq ancres de l'échelle (`scaleMinus2`, `scaleMinus1`, `scale0`, `scalePlus1`, `scalePlus2`) ainsi que 3 à 6 radicaux lexicaux spécifiques (`topicKeywords`) contrôlés automatiquement contre chaque citation `verbatimQuote`.
- **Parité de polarité stricte et neutralité à l'acquiescement pur** :
  - **Dans chacun des 10 thèmes individuellement**, la parité intra-thème est **exacte** (`count(progressive_interventionist) === count(conservative_liberal)`).
  - En mode Express (30 questions) comme en mode Complet (100 questions), la parité globale est exacte (`progressive_interventionist === conservative_liberal`).
  - Sous acquiescement pur (réponses uniformes `+1` partout ou `+2` partout), l'écart entre le score moyen `rawProximity` des candidats de gauche (`arthaud`, `melenchon`, `roussel`, `glucksmann`) et des candidats de droite (`lisnard`, `retailleau`, `dupont-aignan`, `le-pen`, `zemmour`) reste strictement inférieur à **6 points** en Express comme en Complet, sous pondération thématique égale et pondération par question.

---

## 3. Hiérarchie des sources, borne temporelle et traçabilité

### 3.1 Niveaux de sources (`SourceTier`)

Le corpus ne revendique **pas** une composition « 100 % sources primaires », mais distingue explicitement les cinq niveaux hiérarchisés (`SourceTier`) suivants afin d'assurer la transparence (sur les **927 positions documentées** de la version V3.1.1) :

1. `primary_campaign_2027` (**555** positions) : programmes officiels 2027, livrets thématiques 2025–2026, sites officiels de campagne, discours publiés.
2. `primary_official_speech_or_bill` (**154** positions) : propositions de loi, amendements, questions parlementaires, scrutins publics nominatifs 2025–2026 (Assemblée nationale, Sénat, Parlement européen) ou discours officiels datés.
3. `historical_2022_2024` (**119** positions) : positions documentées entre `2022-01` et `2024-12` (programmes présidentiels 2022, législatives 2024 ou votes parlementaires 2022–2024) en l'absence d'actualisation 2025–2026 contraire.
4. `party_platform_or_history` (**66** positions) : plateformes doctrinales nationales, résolutions de congrès ou communiqués nationaux publiés en 2025–2026.
5. `secondary_parliamentary_media` (**33** positions) : articles de presse parlementaire ou institutionnelle de référence (*Public Sénat*, *LCP – Assemblée nationale*) datés `>= 2025-01` rapportant précisément les déclarations ou votes d'un candidat.

### 3.2 Borne temporelle `2022-01`, règle symétrique `2022–2024` et exclusions strictes

- **Borne temporelle dure `2022-01`** : toute source antérieure à janvier 2022 (`2007`, `2009`, `2012`, `2017`, `2019`, etc.) non réaffirmée depuis janvier 2022 est exclue ; à défaut d'engagement récent, la paire est codée `score: null`.
- **Cohérence calendrier / `sourceTier`** : toute position documentée comporte une date ISO (`YYYY-MM` ou `YYYY-MM-DD`, comprise entre `2022-01` et `2026-12-13`). Une source antérieure à `2025-01` est obligatoirement taguée `historical_2022_2024` et aucune URL comportant `/2022/`, `/2023/` ou `/2024/` ne peut recevoir le tag `primary_campaign_2027`.
- **Symétrie d'application** : la règle de repli `historical_2022_2024` est appliquée à l'identique aux 12 candidats. Dans l'interface, l'utilisateur peut activer l'option `excludeHistoricalPre2025` pour ne retenir que les engagements `≥ 2025-01`.
- **Exclusions formelles** : sont systématiquement rejetées :
  - les pages locales de fédérations départementales (`fedeXX.*`) ;
  - les URL de pétitions militantes isolées (`/petition/`) ;
  - les comparateurs ou quiz politiques tiers.
- **Extraits factuels vérifiables (`verbatimQuote`) et cohérence thématique** : chaque position documentée (`score !== null`) comporte un extrait réel vérifiable dans `docs/programmes-2027-primaires.md` ou `docs/programmes-2027.md`, contenant au moins un mot-clé `topicKeywords` de la question cible, et ne pouvant être réutilisé sur plus de **2 questions** pour un même candidat. Toute URL active figure dans `docs/programmes-2027-primaires.md` et aucun couple `(verbatimQuote, sourceUrl)` n'est imputé à un candidat à partir de propos d'un tiers sans document officiel du candidat ou de son parti national.

---

## 4. Règles de codage et modèle mathématique de scoring

### 4.1 Types de positions (`positionType`) et règle de monotonie

Chaque position documentée précise son statut via `positionType` :
- `standard` : prise de position directe sur l'échelle `-2..+2`.
- `conditional_or_local` : mesure conditionnée, différée ou renvoyée à l'échelon local (ex. renvoi aux maires codé `0` sur l'encadrement des loyers).
- `radical_supersede` : position anticapitaliste ou hors-système jugeant la mesure posée insuffisante ou interne au système. En V3.1, la **règle de monotonie stricte** est appliquée sans exception : toute position codée `radical_supersede` porte obligatoirement un score extrême (`|score| === 2`, **zéro** position `radical_supersede` à `0`) lorsqu'elle dépasse la proposition dans sa direction (ex. dépassement anticapitaliste d'une taxe sur les hauts patrimoines codé `+2`) ; les arbitrages technologiques ou rejets non directionnels (ex. rejet des deux pôles sur le nucléaire ou les renouvelables) relèvent de `'conditional_or_local'` ou `'standard'` à `0`.

### 4.2 Matrice d'accord et traitement des positions non documentées

- **Matrice d'accord (`AGREEMENT_MATRIX`)** : l'accord sur une question documentée varie de `0,00` (opposition maximale `+2` vs `-2`) à `1,00` (accord exact : `±2 vs ±2 = 1,00` ; `±2 vs ±1 = 0,80` ; `±1 vs 0 = 0,55` ; `±2 vs 0 = 0,30` ; `+1 vs -1 = 0,20` ; `±2 vs ∓1 = 0,10`). Pour une position de type `'standard'`, l'accord `0 vs 0` vaut **`1,00`** (`100 %`) ; en revanche, lorsque le codage du candidat relève de `'conditional_or_local'` ou de `'radical_supersede'`, l'accord `0 vs 0` est plafonné à **`0,75`** (`NON_STANDARD_ZERO_AGREEMENT = 0,75`, soit `75 %`) afin d'éviter qu'un renvoi local ou un rejet hors-système ne produise un accord artificiellement maximal.
- **Prior conservateur et amortissement bayésien (`PRIOR_UNDOCUMENTED = 0,25`, `MISSING_WEIGHT_PENALTY_FACTOR = 1,0`)** : une position non documentée (`score: null`) n'est ni supprimée ni créditée d'un accord neutre à 50 % ; l'intégralité du poids manquant (`missingWeight`, pondéré par le facteur configurable `priorPenaltyFactor`, fixé à **`1,0`** par défaut et réglable entre `1,0`, `0,25` et `0,0`) est tirée vers le prior conservateur $p_{\text{eff}} = \min(\text{rawProximity}/100,\; 0{,}25)$ et plafonnée à `rawProximity`, garantissant l'invariant `minPossible <= adjustedProximity <= rawProximity <= maxPossible` sur une fourchette exacte `[minScore, maxScore]` évaluant les bornes hypothétiques `[0,00 ; 1,00]` sur l'intégralité des items manquants.
- **Seuils d'échantillon minimal (`insufficientData`)** : un candidat est isolé dans *« Données insuffisantes »* s'il compte moins de `5` mesures communes ou moins de `50 %` de couverture dynamique pondérée, sauf en parcours étendu lorsqu'il réunit au moins `25` mesures communes **et** au moins `30 %` de couverture dynamique pondérée (toujours soumis au prior `0,25` et au signalement `< 75 %`).

### 4.3 Pondération thématique, lignes rouges et robustesse

- **Pondération par défaut (`theme-equal`)** : chaque thème actif (contenant au moins 1 réponse utilisateur) contribue à hauteur de $u_t = \min(1,\; n_{\text{répondues}, t} / 3)$. `rawProximity` est calculé avec ces mêmes poids $u_t$ sur les thèmes actifs où $W_{t,\text{comp}} > 0$ ; tout thème actif 100 % `null` ($W_{t,\text{comp}} === 0$) reste inclus en étant imputé à $p_{\text{eff}} = \min(\text{rawProximity} / 100,\; 0{,}25)$ (`0,25` uniquement si `rawProximity === null`, fourchette `[0 %, 100 %]`), ce qui garantit l'invariant exact `minBand <= adjustedProximity <= rawProximity <= maxBand` dans **tous** les modes de pondération. Le mode `question-weighted` permet alternativement de pondérer directement par le poids de chaque question. Pondération par question : `Standard ×1`, `Prioritaire ×2`, `Ligne rouge ×2 + veto` (poids identique à Prioritaire garantissant `score(C, redline) === score(C, priority)` sans paradoxe sur `s = 0`).
- **Préordre monotone des lignes rouges (`redlines`) en 4 strates strictes (`getRedlineStratum`)**, chaque strate étant triée en interne par `adjustedProximity` décroissant (sur les lignes rouges actives `u !== null && u !== 0`) :
  - **Strate `0`** : `0` violation (`u * s < 0`), `0` silence (`s === null`), `0` nuance (`s === 0`) → accord de camp explicite sur toutes les lignes rouges.
  - **Strate `1`** : `0` violation, `0` silence, `>= 1` nuance (`s === 0`) → alimente l'indicateur `redlineNuanced`.
  - **Strate `2`** : `0` violation, `>= 1` silence (`s === null`) → écarté en mode `'strict'` (défaut) ; classé strictement après les strates `0` et `1` en mode `'documented-only'` (un `null` ne surclasse jamais un accord ni une nuance).
  - **Strate `3`** : `>= 1` violation explicite (`u * s < 0`) → dernière strate en modes `'strict'` et `'documented-only'`.
  - Mode `'off'` : tous les candidats sont en Strate `0`, triés par `adjustedProximity` décroissant en conservant le poids `×2` et les alertes visuelles.
- **Paliers d'ex-æquo dynamiques (*complete-linkage*, `assignDisplayTieBands`) et analyse de sensibilité** : les candidats d'une même strate sont regroupés par seuil dynamique de `±4` à `±12` points autour du leader du palier selon $\max(4, \min(12, \text{round}(25 / \sqrt{\max(5, n_{\text{comp}})} + 0{,}15 \cdot \Delta_{\text{palier}})))$, et la robustesse du classement est mesurée parallèlement selon une métrique de Manhattan et une métrique directionnelle pure.

---

## 5. Protocole de gel du corpus (*Corpus Snapshot Freeze*) et maintenance

À compter du **13 décembre 2026**, le corpus est soumis à un **protocole de gel daté (*Corpus Snapshot Freeze*)** :

1. **Photographie datée** : l'interface et la documentation affichent explicitement la date de gel du corpus (*« Corpus gelé au 13 décembre 2026 (V3.1.1) — aucune actualisation postérieure à cette date sans publication d'un nouveau gel daté »*), garantissant qu'aucune mise à jour asymétrique ad hoc n'altère l'équité entre candidatures en cours de campagne.
2. **Canal unique par Pull Request tracée (fin de l'intégration ad hoc par e-mail)** : toute correction factuelle ou proposition d'actualisation passe exclusivement par le dépôt public (`CONTRIBUTING.md`, *Pull Request* ou *Issue* publique datée), accompagnée d'au moins **deux sources primaires ou parlementaires indépendantes vérifiables** et de la mise à jour symétrique des **12 candidatures** lors de la publication d'une nouvelle version gelée (`V3.2`, puis bascule officielle du **Conseil constitutionnel** en mars 2027).
3. **Porte d'intégration automatisée (`src/engine/corpus.test.ts`)** : aucune modification du corpus n'est intégrable sans validation intégrale des tests automatisés vérifiant les 100 questions, les 1 200 paires, les extraits `verbatimQuote`, les mots-clés `topicKeywords`, la parité de polarité intra-thème et l'écart d'acquiescement `< 6` points.
4. **Journal du gel** : l'ensemble des réécritures, remplacements, reclassifications `radical_supersede` et rejets effectués lors du gel V3.1 est consigné dans `docs/CHANGELOG-CORPUS.md`.
