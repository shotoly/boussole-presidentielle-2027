<div align="center">

<img src="public/favicon.svg" alt="Logo Boussole 2027" width="76" height="76" />

# Boussole 2027

**Comparateur citoyen indépendant des programmes pour l'élection présidentielle française de 2027**

[![En ligne](https://img.shields.io/badge/En%20ligne-boussole2027.robinjallade.com-000091?style=for-the-badge&logo=googlechrome&logoColor=white)](https://boussole2027.robinjallade.com)
[![Statut](https://img.shields.io/badge/Initiative-Non%20officielle-E1000F?style=for-the-badge)](#avertissement-et-indépendance)
[![Données](https://img.shields.io/badge/Sources%20primaires-13%20d%C3%A9c.%202026-18753C?style=for-the-badge)](#panel-des-12-candidatures--sources-primaires)

![React 19](https://img.shields.io/badge/React-19-149ECA?style=flat-square&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=flat-square&logo=vite&logoColor=white)
![Vitest](https://img.shields.io/badge/Tests-13%2F13%20Vitest-6E9F18?style=flat-square&logo=vitest&logoColor=white)
![Confidentialité](https://img.shields.io/badge/Vie%20priv%C3%A9e-100%25%20local%20%C2%B7%200%20traceur-0063CB?style=flat-square)
![Accessibilité](https://img.shields.io/badge/Accessibilit%C3%A9-RGAA%20AA%2B-000091?style=flat-square)
![Docker](https://img.shields.io/badge/Docker-ARM64%20%2F%20x86__64-2496ED?style=flat-square&logo=docker&logoColor=white)

[Accéder à l'application](https://boussole2027.robinjallade.com) · [Méthodologie complète](#méthodologie-de-calcul) · [Les 24 propositions](#structure-du-questionnaire-8-axes--24-propositions) · [Sources primaires](#panel-des-12-candidatures--sources-primaires) · [Signaler une erreur](https://github.com/shotoly/boussole-presidentielle-2027/issues)

</div>

---

> [!IMPORTANT]
> **Avertissement et indépendance** — **Initiative citoyenne indépendante** : ce projet n'est affilié ni au Gouvernement français ni au Ministère de l'Intérieur. Il s'inspire de la sobriété et de l'accessibilité du design institutionnel sans utiliser aucun bloc-marque, police Marianne ni symbole officiel de l'État.
>
> Les positions reflètent exclusivement des **sources primaires arrêtées au 13 décembre 2026**. La liste officielle des candidats à l'élection présidentielle ne sera arrêtée par le Conseil constitutionnel qu'en **mars 2027** (au plus tard le 26 mars 2027, après clôture du recueil des 500 parrainages le 12 mars 2027).

---

## Sommaire

1. [Aperçu visuel (Desktop & Mobile)](#aperçu-visuel-desktop--mobile)
2. [Chiffres clés](#chiffres-clés)
3. [Méthodologie de calcul](#méthodologie-de-calcul)
   - [Échelle ordinale et distinction `0` vs `null`](#1-échelle-ordinale-et-distinction-stricte-0-vs-null)
   - [Matrice d'accord symétrique 5×5](#2-matrice-daccord-symétrique-55)
   - [Formule de score pondéré](#3-formule-de-score-pondéré)
   - [Pondération individuelle et Veto Ligne rouge](#4-pondération-individuelle-2-et-veto-ligne-rouge)
   - [Couverture dynamique & protection contre le *null-shielding*](#5-couverture-dynamique--protection-contre-le-null-shielding)
   - [Pipeline de calcul](#6-pipeline-de-calcul)
4. [Structure du questionnaire (8 axes · 24 propositions)](#structure-du-questionnaire-8-axes--24-propositions)
5. [Panel des 12 candidatures & sources primaires](#panel-des-12-candidatures--sources-primaires)
6. [Intégrité documentaire, limites & vie privée](#intégrité-documentaire-limites--vie-privée)
7. [Architecture, tests & déploiement](#architecture-tests--déploiement)

---

## Aperçu visuel (Desktop & Mobile)

### Interface Desktop (`1280×800`)

| Accueil & chiffres clés | Classement & scores pondérés |
| :---: | :---: |
| ![Accueil Desktop Boussole 2027](docs/screenshots/desktop-accueil.png) | ![Résultats Desktop Boussole 2027](docs/screenshots/desktop-resultats.png) |

### Interface Mobile minimaliste (`360×800` avec menu burger)

| Menu burger | Questionnaire | Priorités & Lignes rouges | Résultats & détail par axe |
| :---: | :---: | :---: | :---: |
| ![Menu burger mobile](docs/screenshots/mobile-menu.png) | ![Questionnaire mobile](docs/screenshots/mobile-questionnaire.png) | ![Priorités et lignes rouges mobile](docs/screenshots/mobile-priorites.png) | ![Résultats mobile](docs/screenshots/mobile-resultats.png) |

---

## Chiffres clés

| Indicateur | Valeur | Détail |
| :--- | :---: | :--- |
| **Propositions atomiques** | **24** | Réparties sur **8 axes thématiques** distincts (Logement séparé d'Immigration) |
| **Candidatures analysées** | **12** | Principales candidatures déclarées au **13 décembre 2026**, classées de gauche à droite |
| **Positions primaires sourcées** | **253 / 288** | **87,8 %** de la matrice documentée ; **35** positions absentes codées `null` (exclues) |
| **Fiches pédagogiques neutres** | **24 / 24** | Contexte factuel + arguments *Pour* / *Contre* symétriques (±15 % de longueur) |
| **Données personnelles collectées** | **0** | Application 100 % statique, calcul local dans le navigateur (`localStorage`), zéro traceur |
| **Tests automatisés** | **13 / 13** | Vérification mathématique (matrice 5×5, vétos, couverture) et intégrité des 253 URLs |

---

## Méthodologie de calcul

Le moteur de calcul ([`src/engine/scoring.ts`](src/engine/scoring.ts)) a été conçu pour corriger les biais psychométriques classiques des boussoles électorales naïves (plancher artificiel des réponses neutres, absence de pénalité de franchissement de clivage, biais d'omission ou *null-shielding*).

### 1. Échelle ordinale et distinction stricte `0` vs `null`

Chaque proposition est évaluée sur une échelle ordinale à **5 modalités** + une option d'exclusion explicite :

| Code | Intitulé | Traitement dans le calcul |
| :---: | :--- | :--- |
| **`-2`** | Tout à fait opposé(e) | Inclus dans la matrice 5×5 |
| **`-1`** | Plutôt opposé(e) | Inclus dans la matrice 5×5 |
| **`0`** | Position intermédiaire / Nuancée | **Inclus** dans la matrice 5×5 (`100 %` d'accord avec `0`, `65 %` avec `±1`, `40 %` avec `±2`) |
| **`+1`** | Plutôt favorable | Inclus dans la matrice 5×5 |
| **`+2`** | Tout à fait favorable | Inclus dans la matrice 5×5 |
| **`null`** | **Passer / Sans avis** *(ou mesure non documentée chez un candidat)* | **Exclu** du numérateur et du dénominateur (sans biais) |

### 2. Matrice d'accord symétrique 5×5

Plutôt qu'une distance de Manhattan linéaire qui traite à égalité une nuance dans le même camp (`+1` vs `+2`) et un désaccord modéré, le moteur applique une **table de correspondance symétrique `AGREEMENT_MATRIX[u][s]`** qui pénalise franchement le franchissement de clivage (`u × s < 0`) tout en valorisant la proximité nuancée :

| Votre réponse \ Candidat | **`-2`** | **`-1`** | **`0`** | **`+1`** | **`+2`** |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **`-2`** *(Tout à fait opposé)* | **100 %** | 80 % | 40 % | 10 % | 0 % |
| **`-1`** *(Plutôt opposé)* | 80 % | **100 %** | 65 % | 20 % | 10 % |
| **`0`** *(Intermédiaire / Nuancé)* | 40 % | 65 % | **100 %** | 65 % | 40 % |
| **`+1`** *(Plutôt favorable)* | 10 % | 20 % | 65 % | **100 %** | 80 % |
| **`+2`** *(Tout à fait favorable)* | 0 % | 10 % | 40 % | 80 % | **100 %** |

**Propriétés clés de cette matrice :**
- **Accord exact** (`u = s`, y compris `0` vs `0`) → **`100 %`** (`1.00`)
- **Même camp à 1 cran** (`+2` vs `+1`, `-2` vs `-1`) → **`80 %`** (`0.80`)
- **Modéré vs intermédiaire** (`±1` vs `0` ou `0` vs `±1`) → **`65 %`** (`0.65`) — évite une falaise artificielle contre les positions nuancées
- **Tranché vs intermédiaire** (`±2` vs `0` ou `0` vs `±2`) → **`40 %`** (`0.40`)
- **Franchissement de clivage léger** (`+1` vs `-1`) → **`20 %`** (`0.20`) — nettement inférieur à une nuance dans le même camp (`80 %`)
- **Franchissement de clivage fort** (`±2` vs `∓1`) → **`10 %`** (`0.10`)
- **Opposition frontale** (`+2` vs `-2`) → **`0 %`** (`0.00`)

### 3. Formule de score pondéré

Pour chaque candidat $c$, soit $Q_c = \{ q \mid u(q) \neq \text{null} \text{ et } s(c, q) \neq \text{null} \}$ l'ensemble des propositions effectivement comparables :

$$\text{Score}(c) = 100 \times \frac{\sum_{q \in Q_c} w(q) \cdot \text{AGREEMENT\_MATRIX}[u(q)][s(c, q)]}{\sum_{q \in Q_c} w(q)}$$

Où $w(q) \in \{1, 2\}$ est le poids choisi individuellement par l'utilisateur pour la proposition $q$. Le résultat est borné dans $[0\,\%, 100\,\%]$ et affiché arrondi à l'entier le plus proche.

### 4. Pondération individuelle (`×2`) et Veto Ligne rouge

L'utilisateur peut attribuer à chaque proposition un niveau d'importance indépendant :

| Niveau | Poids `w(q)` | Comportement sur les résultats |
| :--- | :---: | :--- |
| **Standard** | `×1` | Pondération unitaire par défaut |
| **Prioritaire** | `×2` | Double le poids de la mesure dans la moyenne pondérée |
| **Ligne rouge** | `×2` | Déclenche une **alerte explicite** et (par défaut) **relègue le candidat** en bas du classement principal si une violation est détectée |

**Règles exactes du Veto Ligne rouge :**
- **Violation déclenchée** si `u × s < 0` *(signes strictement opposés)* **OU** si `|u| === 2 && s === 0` *(conviction tranchée face à une position médiane)*.
- **Position non documentée (`s === null`)** sur une ligne rouge : aucune pénalité inventée ; un badge neutre **`Ligne rouge non documentée`** informe explicitement l'utilisateur.
- **Interrupteur réversible** : sur l'écran Résultats, une case à cocher activée par défaut (*« Reléguer les candidats enfreignant une ligne rouge »*) permet de basculer instantanément entre le classement avec veto et le classement brut par score.

### 5. Couverture dynamique & protection contre le *null-shielding*

Pour empêcher qu'un candidat peu documenté obtienne un classement flatteur sur un échantillon trop restreint (*null-shielding*), deux taux sont calculés et affichés côte à côte :
1. **Couverture dynamique** : $\frac{|Q_c|}{|\{q \mid u(q) \neq \text{null}\}|}$ *(mesures communes sur les questions effectivement répondues par l'utilisateur)*.
2. **Couverture du corpus primaire** : $\frac{\text{mesures documentées}(c)}{24}$.

**Seuils de transparence :**
- **Exclusion du podium (`Données insuffisantes`)** : si la couverture dynamique est **`< 50 %`** **OU** si le nombre de mesures communes est **`< 5`**, le candidat est isolé dans une section séparée hors du classement principal.
- **Avertissement visuel (`Couverture < 75 %`)** : affiché dès que la couverture dynamique ou la couverture sur le corpus primaire est inférieure à **`75 %`** (ex. Raphaël Glucksmann et Gabriel Attal à `16/24` au 13/12/2026).

### 6. Pipeline de calcul

```mermaid
flowchart LR
    A["24 Propositions<br/>u(q) ∈ {-2,-1,0,+1,+2,null}"] --> B["Filtre comparabilité<br/>u(q) ≠ null et s(c,q) ≠ null"]
    W["Importance par mesure<br/>Standard ×1 · Priorité ×2 · Ligne rouge"] --> C
    B --> C["Matrice 5×5 pondérée<br/>AGREEMENT_MATRIX[u][s] × w(q)"]
    C --> D{"Couverture dynamique<br/>≥ 50 % et ≥ 5 mesures ?"}
    D -- "Non" --> E["Section séparée :<br/>Données insuffisantes"]
    D -- "Oui" --> F{"Ligne rouge violée ?<br/>(u·s < 0 ou |u|=2 & s=0)"}
    F -- "Oui (relégation ON)" --> G["Alerte + Relégation<br/>en bas du classement"]
    F -- "Non" --> H["Classement principal<br/>+ Comparatif sourcé"]
```

---

## Structure du questionnaire (8 axes · 24 propositions)

Chaque proposition est **atomique** (un seul levier d'action clair par question) et accompagnée d'un accordéon natif **`Comprendre cette mesure`** (fermé par défaut) contenant :
- un **contexte factuel** sur l'état du droit en France fin 2026 ;
- un argument **Pour** et un argument **Contre**, rédigés sur un ton neutre (*« Ses partisans estiment… »* / *« Ses opposants soulignent… »*) avec une **longueur symétrique (±15 %)**.

| # | Axe thématique | Mesures | Thèmes couverts |
| :---: | :--- | :---: | :--- |
| **1** | **Salaires, fiscalité et finances publiques** | 4 | SMIC à 1 600 € nets, impôt sur les très hauts patrimoines, baisse de 100 Md€ de dépense publique / fonctionnaires, impôts de production (CVAE/C3S/CFE) |
| **2** | **Retraites, solidarités et système de santé** | 5 | Abrogation réforme retraites 2023, pilier de capitalisation, contreparties du RSA, régulation de l'installation des médecins, hôpital public & fin de la T2A |
| **3** | **École et politiques éducatives** | 2 | Uniforme obligatoire dans le public, suppression de la carte scolaire / chèque-éducation |
| **4** | **Énergie, agriculture et transition écologique** | 4 | Nouveaux réacteurs nucléaires (EPR2/SMR), soutien public aux énergies renouvelables (éolien/solaire), interdiction pesticides & conditionnalité aides, suppression des ZFE |
| **5** | **Logement** | 1 | Quotas de logements sociaux (loi SRU) et encadrement des loyers en zones tendues |
| **6** | **Nationalité et politiques migratoires** | 3 | Droit du sol automatique, régularisation des travailleurs en métiers en tension, délai de carence / aides sociales non contributives |
| **7** | **Justice pénale, police et institutions démocratiques** | 3 | Peines planchers automatiques, remplacement IGPN/IGGN & interdiction des LBD, Référendum d'Initiative Citoyenne (RIC) |
| **8** | **Intégration européenne, OTAN et guerre en Ukraine** | 2 | Approfondissement de l'intégration européenne, maintien dans le commandement intégré de l'OTAN & soutien militaire à l'Ukraine |

<details>
<summary><strong>Afficher la liste complète des 24 propositions</strong></summary>

1. Porter le SMIC à au moins 1 600 € nets par mois.
2. Instaurer un impôt sur les très hauts patrimoines (type ISF ou taxe > 100 M€) — hors droits de succession.
3. Réduire la dépense publique d'au moins 100 milliards d'euros sur le quinquennat en baissant le nombre de fonctionnaires.
4. Supprimer ou réduire massivement les impôts de production des entreprises (CVAE, C3S, CFE).
5. Abroger la réforme des retraites de 2023 pour revenir à un départ à 60 ou 62 ans.
6. Introduire un pilier obligatoire ou incitatif de retraite par capitalisation.
7. Conditionner le versement du RSA à des heures d'activité obligatoire.
8. Réguler l'installation des médecins pour lutter contre les déserts médicaux.
9. Augmenter massivement les moyens de l'hôpital public et sortir de la tarification à l'activité (T2A).
10. Rendre l'uniforme obligatoire dans les écoles et collèges publics.
11. Supprimer la carte scolaire ou instaurer un chèque-éducation.
12. Construire de nouveaux réacteurs nucléaires (EPR2 / SMR) pour assurer l'avenir énergétique.
13. Poursuivre le développement et le soutien public aux énergies renouvelables (éolien et solaire).
14. Interdire immédiatement les pesticides les plus dangereux (glyphosate, néonicotinoïdes) et conditionner les aides agricoles à la transition écologique.
15. Supprimer les Zones à Faibles Émissions (ZFE) dans les agglomérations.
16. Imposer un quota de logements sociaux (loi SRU) et encadrer les loyers dans les zones tendues.
17. Supprimer le droit du sol automatique pour l'acquisition de la nationalité française.
18. Régulariser les travailleurs sans papiers exerçant dans les métiers en tension.
19. Réserver les aides sociales non contributives aux Français ou imposer un délai de carence de 5 ans aux étrangers.
20. Rétablir des peines planchers automatiques pour les délits et crimes.
21. Remplacer l'IGPN/IGGN par une autorité indépendante et interdire les LBD en maintien de l'ordre.
22. Instauration du Référendum d'Initiative Citoyenne (RIC) en toutes matières (législative ou constituante).
23. Approfondir l'intégration européenne (fédéralisme, emprunt commun européen ou défense européenne intégrée).
24. Maintenir la France dans le commandement intégré de l'OTAN et poursuivre le soutien militaire à l'Ukraine.

</details>

---

## Panel des 12 candidatures & sources primaires

Toutes les positions, synthèses et URLs sont issues exclusivement du corpus primaire de référence [`docs/programmes-2027-primaires.md`](docs/programmes-2027-primaires.md) (programmes officiels de campagne, livrets PDF des partis et comptes rendus parlementaires Public Sénat / LCP), **sans aucun recours à des quiz ou comparateurs électoraux tiers**.

| Candidat(e) | Mouvement / Parti | Couverture primaire | Source primaire principale |
| :--- | :--- | :---: | :--- |
| **Nathalie Arthaud** | Lutte ouvrière (LO) | `24/24` (100 %) | [Brochure de campagne Lutte ouvrière (mai 2026)](https://www.lutte-ouvriere.org/medias/document/fichiers/2026/06/brochure-ete-2026.pdf) |
| **Jean-Luc Mélenchon** | La France insoumise (coalition Les Écologistes) | `24/24` (100 %) | [Programme officiel Mélenchon 2027 — Accords de coalition](https://melenchon2027.fr/programme/les-accords-de-coalition/) |
| **Fabien Roussel** | Parti communiste français (PCF) | `22/24` (92 %) | [Site officiel Fabien Roussel 2027 — Nos propositions](https://www.fabienroussel2027.fr/pages/1rwsiNi7SAI0XvTGq0MO4N/nos-propositions) |
| **Raphaël Glucksmann** | Place publique (Primaire social-démocrate) | `16/24` (67 %) ⚠️ | [Projet Place publique — Acte 1 (PDF)](https://place-publique.eu/document/6J8wjk3EW8dBCLwKxa7J96/projet-placepublique-acte1.pdf) |
| **Dominique de Villepin** | La France humaniste | `18/24` (75 %) | [La France humaniste — Réussir à nouveau](https://lafrancehumaniste.fr/programme/reussir-a-nouveau/) |
| **Gabriel Attal** | Renaissance | `16/24` (67 %) ⚠️ | [Programme officiel Gabriel Attal 2027](https://attalpresident.fr/programme/publics) |
| **Édouard Philippe** | Horizons | `22/24` (92 %) | [Avec Édouard 2027 — Le programme](https://www.edouardphilippe.fr/programme) |
| **David Lisnard** | Nouvelle Énergie | `22/24` (92 %) | [Nouvelle Énergie — Le programme pour 2027](https://www.unenouvelleenergie.fr/notre-programme/) |
| **Bruno Retailleau** | Les Républicains (LR) | `23/24` (96 %) | [Site officiel Les Républicains — Bruno Retailleau](https://republicains.fr/actualites/2026/05/31/ma-candidature-ira-jusquau-bout/) |
| **Nicolas Dupont-Aignan** | Debout la France (DLF) | `24/24` (100 %) | [Projet officiel Debout la France — Économie et Travail](https://www.debout-la-france.fr/projet/economie-travail/) |
| **Marine Le Pen** | Rassemblement national (RN) | `20/24` (83 %) | [Rassemblement National — Livret Entreprise](https://rassemblementnational.fr/documents/WEB-GRN-LIVRET-ENTREPRISE.pdf) |
| **Éric Zemmour** | Reconquête (REC) | `22/24` (92 %) | [Site officiel Reconquête](https://www.parti-reconquete.fr/) |

> ⚠️ Les candidatures sous le seuil de `75 %` de couverture primaire affichent automatiquement un badge **`Couverture < 75 %`** dans l'interface.
> Les portraits des 12 candidats sont hébergés localement dans [`public/candidates/`](public/candidates/) (zéro appel réseau tiers) sous licences libres Wikimedia Commons ; les crédits détaillés et liens vers chaque fiche sont listés dans [`src/data/candidates.json`](src/data/candidates.json) et dans la vue *Méthodologie & Sources*.

---

## Intégrité documentaire, limites & vie privée

- **Limites d'un codage citoyen indépendant** : ce protocole s'inspire des approches académiques (CEVIPOF, Smartvote), mais le codage est réalisé de manière **indépendante** et **n'a pas été validé par les équipes de campagne**. Synthétiser une mesure sur une échelle à 5 niveaux implique un arbitrage documentaire (justifié par un extrait factuel et un lien cliquable sur chaque carte), et les programmes publiés fin 2026 peuvent évoluer d'ici mars 2027.
- **Vérification automatisée des sources** : la suite de tests ([`src/engine/scoring.test.ts`](src/engine/scoring.test.ts)) vérifie à chaque build que **100 % des 253 `sourceUrl`** existent verbatim dans [`docs/programmes-2027-primaires.md`](docs/programmes-2027-primaires.md) et qu'**aucune URL** n'appartient à un comparateur ou quiz électoral tiers interdit.
- **Vie privée & sobriété** : application 100 % statique, zéro base de données utilisateur, zéro cookie tiers, zéro outil d'analytics. Vos réponses, priorités et lignes rouges restent exclusivement dans le `localStorage` de votre navigateur et s'effacent en un clic.
- **Signaler une erreur ou une mise à jour de programme** : [ouvrir une issue sur GitHub](https://github.com/shotoly/boussole-presidentielle-2027/issues) en joignant la source primaire correspondante.

---

## Architecture, tests & déploiement

### Arborescence principale

```text
├── docs/
│   ├── programmes-2027-primaires.md   # Source unique de vérité politique (au 13/12/2026)
│   └── screenshots/                   # Captures Desktop & Mobile (V2.3)
├── public/
│   ├── favicon.svg                    # Icône boussole (sans symbole officiel de l'État)
│   └── candidates/                    # 12 portraits Wikimedia Commons hébergés localement
├── src/
│   ├── data/                          # themes.json, questions.json, candidates.json, positions.json
│   ├── engine/
│   │   ├── scoring.ts                 # Matrice 5×5, couverture dynamique, veto ligne rouge
│   │   └── scoring.test.ts            # 13 tests unitaires (mathématiques + intégrité documentaire)
│   ├── components/                    # Header (burger mobile), Home, Questionnaire, Priorities, Results, Matrix, Methodology
│   └── styles/                        # tokens.css & app.css (CSS natif, zéro framework CSS)
├── Dockerfile                         # Build multi-stage ARM64/x86_64 (node:22-alpine → nginx:alpine)
└── nginx.conf                         # Fallback SPA + endpoint de santé /healthz
```

### Développement local & tests

```bash
# Installer les dépendances
npm install

# Lancer les 13 tests unitaires (scoring 5×5, lignes rouges, couverture, 100 % des URLs primaires)
npm test

# Vérifier TypeScript et générer le build de production
npm run build

# Prévisualiser le build en local
npm run preview
```

### Déploiement Docker / Coolify

Le dépôt fournit un [`Dockerfile`](Dockerfile) multi-stage (`node:22-alpine` → `nginx:alpine`) compatible **ARM64** et **x86_64**, prêt pour Coolify ou tout orchestrateur Docker :
- Expose le port `80` avec fallback SPA (`try_files $uri $uri/ /index.html`).
- Expose le healthcheck HTTP `GET /healthz` (`200 OK`).
- Aucun secret ni variable d'environnement requis au runtime.
