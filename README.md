# Boussole 2027 — Comparateur citoyen des programmes présidentiels

> **Initiative citoyenne indépendante** — Ce projet n'est affilié ni au Gouvernement français ni au Ministère de l'Intérieur.
> État des sources primaires au **13 décembre 2026**. La liste officielle des candidats à l'élection présidentielle ne sera arrêtée par le Conseil constitutionnel qu'en **mars 2027** (au plus tard le 26 mars 2027).

Application web statique (React, TypeScript, Vite) inspirée de la sobriété et de l'accessibilité du design institutionnel (sans aucun bloc-marque ni logo officiel de l'État), permettant de comparer ses positions à **12 candidatures déclarées** sur **7 axes et 24 propositions atomiques**, à partir de **254 positions primaires sourcées** (sur 288 observations).

## Fonctionnalités (V2)

- **Questionnaire atomique & aide pédagogique neutre** : 24 propositions codées sur 5 modalités (`-2` à `+2`) avec accordéon natif fermé par défaut « Comprendre cette mesure » (contexte factuel + arguments symétriques des partisans et opposants).
- **Moteur d'accord directionnel** :
  - Exclusion des réponses neutres utilisateur (`0`) sans plancher artificiel.
  - Normalisation sur l'amplitude réelle de l'utilisateur (`|u| + 4`) et malus de franchissement de clivage (`u × s < 0`).
  - Neutralisation du *null-shielding* via l'affichage du taux de couverture et une alerte visuelle sous `75 %`.
- **Pondération mesure par mesure** : possibilité de marquer individuellement chaque proposition comme **Standard (`×1`)**, **Prioritaire (`×2`)** ou **Ligne rouge** (poids `×2` + alerte explicite sur tout candidat en opposition de signe).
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
