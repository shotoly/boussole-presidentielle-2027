<div align="center">

<img src="public/favicon.svg" alt="Logo Boussole 2027" width="76" height="76" />

# Boussole 2027

**Comparateur citoyen indépendant des programmes pour l'élection présidentielle française de 2027**

[![En ligne](https://img.shields.io/badge/En%20ligne-boussole2027.robinjallade.com-000091?style=for-the-badge&logo=googlechrome&logoColor=white)](https://boussole2027.robinjallade.com)
[![Statut](https://img.shields.io/badge/Initiative-Non%20officielle-E1000F?style=for-the-badge)](#avertissement-et-indépendance)
[![Corpus](https://img.shields.io/badge/Corpus%20v%C3%A9rifiable-13%20d%C3%A9c.%202026-18753C?style=for-the-badge)](#panel-des-12-candidatures--hiérarchie-des-sources)

![Propositions](https://img.shields.io/badge/Questionnaire-100%20propositions%20%C2%B7%2010%20axes-000091?style=flat-square)
![Mode Express](https://img.shields.io/badge/Mode%20Express-30%20questions-18753C?style=flat-square)
![Candidatures](https://img.shields.io/badge/Candidatures-12%20suivies-4A4A4A?style=flat-square)
![Confidentialité](https://img.shields.io/badge/Vie%20priv%C3%A9e-100%25%20priv%C3%A9%20%C2%B7%200%20traceur-0063CB?style=flat-square)
![Accessibilité](https://img.shields.io/badge/Accessibilit%C3%A9-RGAA%20AA%2B-000091?style=flat-square)

[Accéder au comparateur](https://boussole2027.robinjallade.com) · [Méthodologie de calcul](#méthodologie-de-calcul) · [10 axes & 100 propositions](#structure-du-questionnaire-10-axes--100-propositions) · [Sources & hiérarchie de preuve](#panel-des-12-candidatures--hiérarchie-des-sources) · [Gouvernance & rectification](CONTRIBUTING.md)

</div>

---

> [!IMPORTANT]
> **Avertissement et indépendance** — **Initiative citoyenne indépendante** : ce projet n'est affilié ni au Gouvernement français, ni au Ministère de l'Intérieur, ni au Conseil constitutionnel. Il s'inspire de la sobriété et de l'accessibilité du design institutionnel sans utiliser aucun bloc-marque, police Marianne ni symbole officiel de l'État.
>
> Les positions s'appuient sur des **sources officielles et parlementaires vérifiables, classées par niveau de preuve**, arrêtées au **13 décembre 2026** (avec un plancher temporel dur à janvier 2022). La liste officielle des candidats à l'élection présidentielle ne sera arrêtée par le Conseil constitutionnel qu'en **mars 2027** (après clôture du recueil des 500 parrainages).

---

## Sommaire

1. [Chiffres clés du corpus](#chiffres-clés-du-corpus)
2. [Parcours utilisateur & dispositifs anti-biais](#parcours-utilisateur--dispositifs-anti-biais)
3. [Méthodologie de calcul](#méthodologie-de-calcul)
   - [Échelle ordinale, `positionType` et désambiguïsation du `0`](#1-échelle-ordinale-positiontype-et-désambiguïsation-du-0)
   - [Matrice d'accord 5×5 & métriques parallèles de sensibilité](#2-matrice-daccord-55--métriques-parallèles-de-sensibilité)
   - [Estimateur prudent `adjustedProximity`, fourchette `[min, max]` & anti-null-shielding](#3-estimateur-prudent-adjustedproximity-fourchette-min-max--anti-null-shielding)
   - [Équipondération des 10 axes, priorités (`×2`) et tri 3 strates des Lignes rouges](#4-équipondération-des-10-axes-priorités-2-et-tri-3-strates-des-lignes-rouges)
   - [Paliers d'ex-æquo ancrés (`±5 pts`) & seuil de précision (`< 15` réponses)](#5-paliers-dex-æquo-ancrés-5-pts--seuil-de-précision--15-réponses)
4. [Structure du questionnaire (10 axes · 100 propositions)](#structure-du-questionnaire-10-axes--100-propositions)
5. [Panel des 12 candidatures & hiérarchie des sources](#panel-des-12-candidatures--hiérarchie-des-sources)
6. [Confidentialité, cadre légal & gouvernance](#confidentialité-cadre-légal--gouvernance)

---

## Chiffres clés du corpus

| Indicateur | Valeur | Détail |
| :--- | :---: | :--- |
| **Propositions atomiques** | **100** | Réparties équitablement sur **10 axes thématiques** (`10 × 10`), parité stricte des polarités (`43` / `43` / `14`) |
| **Mode Express** | **30** | **3 propositions par axe** (`13` / `13` / `4`), documentées chez au moins `8/12` candidats et couvrant `>= 60 %` (`18/30` à `30/30`) de chaque candidat |
| **Candidatures analysées** | **12** | Panel établi au **13 décembre 2026** selon un critère objectif public (bascule Conseil constitutionnel prévue en mars 2027) |
| **Matrice des positions** | **701 / 1 200** | **701 positions documentées** (**58,4 %**) et **499 positions non documentées** |
| **Plancher temporel** | **`>= 2022-01`** | Zéro source antérieure à janvier 2022 ; distinction explicite des archives `2022–2024` avec option d'exclusion `< 2025` |
| **Fiches pédagogiques neutres** | **100 / 100** | Contexte factuel visible + sources contextuelles datées + arguments *Pour* / *Contre* symétriques (`<= 15 %` d'écart) |
| **Données personnelles collectées** | **0** | Vos réponses restent privées sur votre appareil, disparaissent à la fermeture de la page, sans compte ni suivi |

---

## Parcours utilisateur & dispositifs anti-biais

- **Deux modes sans perte de réponses** :
  - **Mode Express (30 questions — ~5 min)** : 3 mesures représentatives par axe, documentées sur une large majorité du panel.
  - **Mode Approfondi (100 questions — ~15–20 min)** : couverture intégrale des 10 axes.
  - **Prolongation Express → 100 sans perte** : en fin de Mode Express ou depuis les résultats, vous pouvez affiner votre profil en enchaînant avec les **70 questions complémentaires** tout en conservant l'intégralité de vos réponses et pondérations existantes.
- **Dispositifs anti-biais dans le questionnaire** :
  - **Ordre aléatoire des questions** à chaque session afin d'éviter tout biais d'ordre thématique ou d'ancrage.
  - **Jalons de respiration** toutes les **25 questions** en mode 100 (`25/100`, `50/100`, `75/100`) avec accès immédiat aux résultats partiels.
  - **Contexte factuel directement visible** sous chaque énoncé avec références officielles datées.
  - **Alternance aléatoire de l'ordre des arguments *Pour* / *Contre*** sur chaque proposition.
- **Édition directe & filtres dans les priorités** :
  - Modification immédiate sur place de n'importe quelle réponse (`-2` à `+2` ou *Passer / Sans avis*) et de son importance (*Standard ×1*, *Prioritaire ×2*, *Ligne rouge*), avec filtres par axe, par statut et recherche rapide.
- **Comparateur transparent dans les résultats** :
  - Présentation par **paliers de concordance** (sans podium exclusif sur 1 ou 2 points), affichage du **profil comparatif sur les 10 axes**, filtre visuel des candidats (sans altérer les scores du panel), et affichage complet dans la matrice des extraits verbatim, justifications du codage, niveaux de preuve, dates et badges `< 2025`.

---

## Méthodologie de calcul

Le moteur de calcul ([`src/engine/scoring.ts`](src/engine/scoring.ts)) repose sur un modèle transparent conçu pour neutraliser les biais classiques des boussoles électorales (prime au silence ou *null-shielding*, ambiguïté des positions médianes dilatoires, écrasement des thèmes minoritaires).

### 1. Échelle ordinale, `positionType` et désambiguïsation du `0`

Chaque proposition est évaluée sur une échelle à **5 modalités** (`-2`, `-1`, `0`, `+1`, `+2`) plus l'exclusion explicite `null` (*Passer / Sans avis* ou position non documentée chez un candidat).

Chaque position documentée côté candidat porte en outre un attribut `positionType` :
- **`standard`** : position programmatique ou vote explicite sur l'échelle `-2`..`+2`.
- **`conditional_or_local`** : position dilatoire, conditionnée ou renvoyée à une expérimentation locale (`score: 0`).
- **`radical_supersede`** : approbation directionnelle dépassée par une exigence plus radicale (obligatoirement codée au pôle directionnel `±2` afin de préserver la monotonie), ou rejet hors-système des **deux** pôles (`score: 0`).

**Plafonnement du `0` ambigu** : lorsqu'un utilisateur répond `0` face à un candidat codé `0` avec `positionType === 'conditional_or_local'` ou `'radical_supersede'`, l'accord est plafonné à **`0.50`** au lieu de `1.00`, afin qu'une position dilatoire ou hors-système ne soit pas assimilée à un accord total avec un électeur modéré.

### 2. Matrice d'accord 5×5 & métriques parallèles de sensibilité

| Votre réponse \ Candidat | **`-2`** | **`-1`** | **`0`** | **`+1`** | **`+2`** |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **`-2`** *(Tout à fait opposé)* | **100 %** | 80 % | 40 % | 10 % | 0 % |
| **`-1`** *(Plutôt opposé)* | 80 % | **100 %** | 65 % | 20 % | 10 % |
| **`0`** *(Intermédiaire / Nuancé)* | 40 % | 65 % | **100 %*** | 65 % | 40 % |
| **`+1`** *(Plutôt favorable)* | 10 % | 20 % | 65 % | **100 %** | 80 % |
| **`+2`** *(Tout à fait favorable)* | 0 % | 10 % | 40 % | 80 % | **100 %** |

*\* Plafonné à **50 %** (`0.50`) si le `0` candidat est `conditional_or_local` ou `radical_supersede`.*

Pour détecter tout artefact lié au choix de la matrice 5×5, le moteur calcule simultanément deux métriques parallèles (`manhattanProximity` et `directionalProximity`) avec les mêmes pondérations et le même prior d'incertitude : si le candidat en tête ou la séquence du groupe de tête diverge entre ces trois métriques, un avertissement **`rankSensitivityWarning`** s'affiche automatiquement.

### 3. Estimateur prudent `adjustedProximity`, fourchette `[min, max]` & anti-*null-shielding*

Un candidat peu documenté (`s === null` sur de nombreuses propositions) ne doit pas bénéficier d'un taux brut flatteur (*null-shielding*). Pour tout ensemble de questions $S$, soient $A(S)$ les questions répondues par l'utilisateur et $Q_c(S) \subseteq A(S)$ les questions documentées chez le candidat $c$, avec $\text{missingWeight}(S) = \text{answeredWeight}(S) - \text{comparedWeight}(S)$ :

- **Indice brut (`rawProximity`)** : moyenne pondérée sur les seules positions documentées $Q_c(S)$.
- **Indice prudent bayésien (`adjustedProximity`)** : applique un amortissement partiel **`MISSING_WEIGHT_PENALTY_FACTOR = 0.25`** du poids manquant $W_{\text{eff}} = 0{,}25 \times \text{missingWeight}(S)$ vers le prior **`PRIOR_UNDOCUMENTED = 0.35`** (`35 %`), plafonné à `rawProximity` (et borné par `proximityBand`, avec `c = weightedDynamicCoverageRate` et $W_{\text{eff}} = 0{,}25 \times (1 - c)$ sous pondération `theme-equal`) :

$$\text{adjustedProximity}(S) = \min\!\left(\text{rawProximity}(S),\; 100 \times \frac{\text{comparedWeight}(S) \cdot \frac{\text{rawProximity}(S)}{100} + 0{,}35 \times W_{\text{eff}}}{\text{comparedWeight}(S) + W_{\text{eff}}}\right)$$

- **Fourchette exacte (`proximityBand = [min %, max %]`)** : bornes exactes obtenues en supposant un accord de `0.0` (pire cas) ou `1.0` (meilleur cas) sur chaque position non documentée.
- **Seuils de couverture pondérée (`weightedDynamicCoverageRate`)** :
  - **`< 50 %`** de couverture dynamique pondérée (sauf si `≥ 25` mesures communes **et** `≥ 30 %` de couverture dynamique pondérée en parcours étendu, toujours soumis au prior `0.35`) **OU `< 5` mesures communes** → candidat isolé dans *« Données insuffisantes »*.
  - **`< 75 %`** de couverture dynamique pondérée ou de couverture du corpus → avertissement visuel **`Couverture < 75 %`**.

### 4. Équipondération des 10 axes, priorités (`×2`) et tri 3 strates des Lignes rouges

- **Agrégation par défaut (`theme-equal`)** : moyenne arithmétique sur tous les axes actifs (contenant au moins 1 réponse utilisateur). Un axe actif sans aucune position documentée chez un candidat y contribue à `35 %` (`100 × PRIOR_UNDOCUMENTED`, fourchette `[0 %, 100 %]`). Une bascule permet d'opter pour la moyenne directe par question (`question-weighted`).
- **Pondération par question** : `Standard` (`×1`), `Prioritaire` (`×2`), `Ligne rouge` (`×2`).
- **Tri en 3 strates des Lignes rouges** (`redlineStrictMode`) :
  - **Mode `'strict'` (défaut)** : Strate `0` (aucune violation et toutes lignes rouges documentées) → Strate `1` (aucune violation connue mais au moins une ligne rouge non documentée : *« Ligne rouge non garantie — silence du candidat »*) → Strate `2` (au moins une violation explicite : $u \cdot s < 0$ ou $|u| = 2 \land s = 0$).
  - **Mode `'documented-only'`** : seules les violations documentées relèguent le candidat.
  - **Mode `'off'`** : désactive la relégation tout en conservant le poids `×2` et l'alerte visuelle.

### 5. Paliers d'ex-æquo ancrés (`±5 pts`) & seuil de précision (`< 15` réponses)

- Les candidats classables sont regroupés en **paliers d'ex-æquo ancrés** (`TIE_BAND_POINTS = 5` points d'écart maximal par rapport au leader du palier, sans chaînage glissant), strictement partitionnés par strate de ligne rouge.
- En deçà de **15 questions répondues**, un bandeau non masquable avertit l'utilisateur de la faible précision statistique de l'échantillon.

---

## Structure du questionnaire (10 axes · 100 propositions)

Chaque proposition est **atomique** (un seul levier opérationnel par question) et comporte un barème de codage explicite, un contexte factuel sourcé et deux arguments symétriques.

| # | Axe thématique | Total | Mode Express | Périmètre couvert |
| :---: | :--- | :---: | :---: | :--- |
| **1** | **Salaires, travail & emploi** | 10 | 3 | SMIC, cotisations salariales, temps de travail, assurance chômage, partage de la valeur, gouvernance d'entreprise |
| **2** | **Fiscalité, budget & entreprises** | 10 | 3 | Impôt sur la fortune / très hauts patrimoines, dépense publique, fonctionnaires, impôts de production, droits de succession |
| **3** | **Retraites & solidarités** | 10 | 3 | Âge de départ, réforme 2023, capitalisation, minimum vieillesse, contreparties du RSA, autonomie des jeunes |
| **4** | **Santé, bioéthique & droits sociétaux** | 10 | 3 | Déserts médicaux, hôpital public & T2A, aide active à mourir, bioéthique, égalité F/H, cannabis, protection des mineurs |
| **5** | **École, enseignement supérieur & recherche** | 10 | 3 | Revalorisation/recrutement enseignants, tenue unique, carte scolaire, chèque-éducation, privé sous contrat, Parcoursup, recherche |
| **6** | **Énergie, climat & agriculture** | 10 | 3 | EPR2/SMR, ENR, marché européen de l'électricité, pesticides/néonicotinoïdes, conditionnalité PAC, ZFE, souveraineté alimentaire |
| **7** | **Logement, transports & aménagement / Outre-mer** | 10 | 3 | Quotas SRU, encadrement des loyers, ZAN, DPE/rénovation, ferroviaire, autoroutes, Outre-mer |
| **8** | **Immigration, nationalité & laïcité** | 10 | 3 | Droit du sol, régularisation métiers en tension, délai de carence, priorité nationale, AME, regroupement familial, loi de 1905 |
| **9** | **Justice, sécurité & institutions démocratiques** | 10 | 3 | Peines planchers, justice des mineurs, places de prison, contrôle indépendant IGPN/IGGN, LBD, RIC, proportionnelle, institutions, IA |
| **10** | **Union européenne, défense & diplomatie internationale** | 10 | 3 | Fédéralisme UE, emprunt commun, défense européenne, OTAN, Ukraine, budget défense, Proche-Orient, traités commerciaux |

---

## Panel des 12 candidatures & hiérarchie des sources

Les positions proviennent exclusivement de **sources officielles et parlementaires vérifiables, classées par niveau de preuve** :

1. **Programme campagne 2027** — Programme officiel publié pour la présidentielle 2027, site officiel de campagne, accord de coalition ou livret thématique 2025–2026.
2. **Discours officiel / texte parlementaire** — Discours officiel daté, tribune signée, proposition de loi ou amendement déposé (2025–2026).
3. **Plateforme du parti** — Programme national de référence du parti du candidat non démenti par la candidature 2027.
4. **Archive 2022–2024** — Programme ou vote parlementaire `2022-01` à `2024-12` non démenti depuis (signalé par un badge daté et excluable d'un clic dans les résultats).
5. **Source parlementaire / média de référence** — Compte rendu ou média parlementaire institutionnel (Public Sénat, LCP, Assemblée nationale, Sénat) daté `>= 2025-01`.

Sont **strictement exclues** : toute source antérieure à janvier 2022, toute fédération locale, toute pétition militante isolée et tout quiz ou comparateur électoral tiers.

| Candidat(e) | Mouvement / Parti | Famille | Couverture (100) | Express (30) | Source principale |
| :--- | :--- | :--- | :---: | :---: | :--- |
| **Nathalie Arthaud** | Lutte ouvrière (LO) | Extrême gauche | `63/100` (63 %) ⚠️ | `25/30` | [Brochure de campagne Lutte ouvrière (mai 2026)](https://www.lutte-ouvriere.org/medias/document/fichiers/2026/06/brochure-ete-2026.pdf) |
| **Jean-Luc Mélenchon** | La France insoumise (coalition Les Écologistes) | Gauche radicale & écologiste | `81/100` (81 %) | `29/30` | [Programme officiel Mélenchon 2027 — Accords de coalition](https://melenchon2027.fr/programme/les-accords-de-coalition/) |
| **Fabien Roussel** | Parti communiste français (PCF) | Gauche communiste | `61/100` (61 %) ⚠️ | `26/30` | [Site officiel Fabien Roussel 2027 — Nos propositions](https://www.fabienroussel2027.fr/pages/1rwsiNi7SAI0XvTGq0MO4N/nos-propositions) |
| **Raphaël Glucksmann** | Place publique (Primaire social-démocrate) | Gauche sociale-démocrate | `54/100` (54 %) ⚠️ | `21/30` | [Projet Place publique — Acte 1 (PDF)](https://place-publique.eu/document/6J8wjk3EW8dBCLwKxa7J96/projet-placepublique-acte1.pdf) |
| **Dominique de Villepin** | La France humaniste | Centre humaniste | `43/100` (43 %) ⚠️ | `22/30` | [La France humaniste — Réussir à nouveau](https://lafrancehumaniste.fr/programme/reussir-a-nouveau/) |
| **Gabriel Attal** | Renaissance | Centre libéral | `52/100` (52 %) ⚠️ | `21/30` | [Programme officiel Gabriel Attal 2027](https://attalpresident.fr/programme/publics) |
| **Édouard Philippe** | Horizons | Centre droit | `58/100` (58 %) ⚠️ | `28/30` | [Avec Édouard 2027 — Le programme](https://www.edouardphilippe.fr/programme) |
| **David Lisnard** | Nouvelle Énergie | Droite libérale | `70/100` (70 %) ⚠️ | `28/30` | [Nouvelle Énergie — Le programme pour 2027](https://www.unenouvelleenergie.fr/notre-programme/) |
| **Bruno Retailleau** | Les Républicains (LR) | Droite républicaine | `71/100` (71 %) ⚠️ | `30/30` | [Site officiel Les Républicains — Bruno Retailleau](https://republicains.fr/actualites/2026/05/31/ma-candidature-ira-jusquau-bout/) |
| **Nicolas Dupont-Aignan** | Debout la France (DLF) | Droite souverainiste | `53/100` (53 %) ⚠️ | `23/30` | [Projet officiel Debout la France — Économie et Travail](https://www.debout-la-france.fr/projet/economie-travail/) |
| **Marine Le Pen** | Rassemblement national (RN) | Droite nationale | `55/100` (55 %) ⚠️ | `21/30` | [Rassemblement National — Livret Entreprise](https://rassemblementnational.fr/documents/WEB-GRN-LIVRET-ENTREPRISE.pdf) |
| **Éric Zemmour** | Reconquête (REC) | Droite identitaire | `40/100` (40 %) ⚠️ | `18/30` | [Site officiel Reconquête](https://www.parti-reconquete.fr/) |

> ⚠️ Toute candidature dont la couverture pondérée ou la couverture du corpus actif est inférieure à `75 %` affiche automatiquement un avertissement **`Couverture < 75 %`** dans l'interface.
> Les 12 portraits sont sous licences libres Wikimedia Commons, avec mention de l'auteur et de l'année de prise de vue dans la vue *Méthodologie & Sources*.

---

## Confidentialité, cadre légal & gouvernance

- **Confidentialité par défaut (RGPD art. 9 & loi Informatique et Libertés)** :
  - Vos opinions politiques étant des données sensibles, **aucune réponse n'est envoyée sur un serveur** et **aucune donnée n'est enregistrée** de manière durable sur votre appareil par défaut : tout disparaît à la fermeture de la page, sans cookie ni outil de suivi.
  - Une option volontaire (décochée par défaut) permet, sur un appareil personnel, de conserver temporairement votre session pendant **24 heures maximum**.
  - Un bouton permanent **« Effacer mes réponses maintenant »** dans l'en-tête supprime immédiatement vos réponses.
- **Mentions légales (LCEN)** : une fenêtre dédiée *Mentions légales & Confidentialité* est accessible depuis le pied de page.
- **Signalement & droit de rectification ([`CONTRIBUTING.md`](CONTRIBUTING.md))** : toute erreur de codage ou source plus récente peut être signalée par e-mail (sans compte GitHub requis) selon une procédure contradictoire publique et transparente.
