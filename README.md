# Boussole 2027 — Comparateur citoyen des programmes présidentiels

> **Initiative citoyenne indépendante** — Ce projet n'est affilié ni au Gouvernement français ni au Ministère de l'Intérieur.
> État des programmes au **13 décembre 2026**. La liste officielle des candidats à l'élection présidentielle ne sera arrêtée par le Conseil constitutionnel qu'en **mars 2027** (au plus tard le 26 mars 2027).

Application web statique (React, TypeScript, Vite) inspirée de la sobriété et de l'accessibilité du design institutionnel (sans aucun bloc-marque ni logo officiel de l'État), permettant de comparer ses positions à **12 candidatures structurées** sur **6 thèmes × 4 questions clivantes = 24 questions**, avec traçabilité complète des sources.

## Fonctionnalités

- **Questionnaire équilibré** : 6 thèmes × 4 questions sur une échelle à 5 niveaux (`-2` à `+2`) + possibilité de passer une question.
- **Pondération utilisateur** : choix des thèmes prioritaires (`×2`) modifiable avant ou en direct sur les résultats.
- **Calcul transparent** : distance de Manhattan normalisée entre `0 %` et `100 %`, exclusion sans biais des positions `null` du numérateur et du dénominateur avec affichage explicite (`basé sur X/Y mesures`).
- **Traçabilité des sources** : 100 % des résumés et URLs proviennent du document de référence [`docs/programmes-2027.md`](docs/programmes-2027.md) (vérifié automatiquement par la suite de tests).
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
