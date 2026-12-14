# Boussole 2027 — Comparateur citoyen des programmes présidentiels

> **Initiative citoyenne indépendante** — Ce projet n'est affilié ni au Gouvernement français ni au Ministère de l'Intérieur.
> État des sources primaires au **13 décembre 2026**. La liste officielle des candidats à l'élection présidentielle ne sera arrêtée par le Conseil constitutionnel qu'en **mars 2027** (au plus tard le 26 mars 2027).

Application web statique (React, TypeScript, Vite) inspirée de la sobriété et de l'accessibilité du design institutionnel (sans aucun bloc-marque ni logo officiel de l'État), permettant de comparer ses positions à **12 candidatures déclarées** sur **8 axes et 24 propositions atomiques**, à partir de **253 positions primaires sourcées** (sur 288 observations).

## Fonctionnalités (V2.1)

- **Questionnaire atomique & aide pédagogique neutre** : 24 propositions codées sur 5 modalités (`-2` à `+2`, où `0` = *Position intermédiaire / Nuancée* inclus dans le calcul) + bouton distinct *Passer / Sans avis* (`null` exclu), avec accordéon natif fermé par défaut « Comprendre cette mesure » (contexte factuel + arguments symétriques des partisans et opposants).
- **Matrice d'accord 5×5 explicite** :
  - `100 %` pour un accord exact (y compris `0` vs `0`), `80 %` à 1 cran dans le même camp, `65 %` entre modéré et intermédiaire (`±1` vs `0`), `40 %` entre tranché et intermédiaire (`±2` vs `0`), `20 %` en franchissement léger (`+1` vs `-1`), `10 %` en franchissement fort (`±2` vs `∓1`) et `0 %` en opposition frontale (`+2` vs `-2`).
  - **Couverture dynamique** : tout candidat en deçà de `50 %` des questions répondues par l'utilisateur ou de `5` mesures communes est isolé dans la section « Données insuffisantes pour un classement fiable » ; une alerte `Couverture partielle (< 75 %)` s'affiche sous `75 %`.
- **Pondération mesure par mesure & Veto Ligne rouge** : possibilité de marquer individuellement chaque proposition comme **Standard (`×1`)**, **Prioritaire (`×2`)** ou **Ligne rouge** (poids `×2`, alerte si `u × s < 0` ou `|u| = 2` face à `s = 0`, badge neutre si `s = null`, et relégation activée par défaut via interrupteur).
- **Traçabilité primaire exclusive** : 100 % des justifications et `sourceUrl` proviennent de [`docs/programmes-2027-primaires.md`](docs/programmes-2027-primaires.md) (sites de campagne, livrets PDF et comptes rendus parlementaires Public Sénat / LCP, zéro comparateur tiers).
- **Confidentialité totale** : 100 % statique, aucune collecte serveur, calcul local dans le navigateur.

## Développement local

```bash
npm install
npm test
npm run build
npm run preview
```

## Déploiement Docker / Coolify

Le dépôt inclut un `Dockerfile` multi-stage (`node:22-alpine` → `nginx:alpine`) compatible ARM64/x86_64 exposant le port `80` avec fallback SPA et endpoint de santé `/healthz`.
