# 🚀 Portfolio de Ludovic Trichereau

![Site statique](https://img.shields.io/badge/Site-statique-blue)
![Langues](https://img.shields.io/badge/Langues-FR%20%7C%20EN-green)
![Audit qualitatif](https://img.shields.io/badge/Audit%20qualitatif-17.6%2F20-brightgreen)
![Lighthouse](https://img.shields.io/badge/Lighthouse-100%25-brightgreen)
![Grade estimé du site](https://img.shields.io/badge/Grade%20estim%C3%A9-B%2B-blue)

Portfolio bilingue de **Ludovic Trichereau**, développeur web Full Stack. Le site présente son profil, ses compétences et ses réalisations dans une interface responsive avec des démonstrations vidéo.

**🎯 Audit qualitatif (revue assisté par l'IA)** : 01/01/2027 — score global **17,6/20**

*Le grade B+ est une estimation indicative. Le score qualitatif est distinct des résultats Lighthouse.*

**✅ Contenu du site** :

- Présentation, compétences et réalisations
- Versions française et anglaise
- Formulaire de contact traité par Formspree
- Mentions légales, politique de confidentialité et page 404
- Politique CSP déclarée sur les quatre pages HTML
- Site statique publié avec GitHub Pages

---

## 🔄 Évolution depuis la V1

La V2 reprend la structure précédente avec des styles mieux organisés, des traductions JSON, une identité visuelle plus cohérente, des cartes interactives et des scripts de validation. Le thème clair/sombre suit désormais les préférences système.

---

## ⭐ Résultats de l'audit qualitatif (01/01/2027)

| Axe | Résultat |
| ----- | ---------- |
| Accessibilité | 18/20 |
| Expérience et responsive | 18/20 |
| Performance | 19/20 |
| SEO et découvrabilité | 18/20 |
| Contenu et bilinguisme | 18/20 |
| Confidentialité et pages légales | 17/20 |
| Maintenance et qualité | 16/20 |
| Fiabilité et compatibilité | 17/20 |
| **Score global qualitatif** | **17,6/20** |

## 🔦 Résultats Lighthouse du 01/01/2027

Les quatre rapports Lighthouse **13.6.0** ont été exécutés sur le site publié : <https://trichereauludovic.github.io/>. Leur URL demandée et leur URL finale sont toutes deux l’URL publique, pas une adresse localhost.

*Ces scores automatisés sont distincts des notes qualitatives ci-dessus.*

| Indicateur | Bureau ☀️ | Bureau 🌙 | Mobile ☀️ | Mobile 🌙 |
|---|---:|---:|---:|---:|
| Performance | 100 | 100 | 100 | 100 |
| Accessibilité | 100 | 100 | 100 | 100 |
| Bonnes pratiques | 100 | 100 | 100 | 100 |
| SEO | 100 | 100 | 100 | 100 |
| Navigation agentique | 100 | 100 | 100 | 100 |

**Métriques de laboratoire observées** :

| Métrique | Bureau ☀️ | Bureau 🌙 | Mobile ☀️ | Mobile 🌙 |
|---|---:|---:|---:|---:|
| First Contentful Paint (FCP) | 0,3 s | 0,3 s | 1,1 s | 1,0 s |
| Largest Contentful Paint (LCP) | 0,3 s | 0,3 s | 1,1 s | 1,0 s |
| Total Blocking Time (TBT) | 0 ms | 0 ms | 70 ms | 30 ms |
| Cumulative Layout Shift (CLS) | 0,034 | 0,017 | 0,019 | 0,019 |

**Diagnostics à suivre** :

- Les audits signalent environ **147–153 Kio d’économies potentielles** sur la livraison des images, surtout des images d’aperçu de projets.
- Le cache des images est annoncé pour **10 minutes** ; Lighthouse estime **219–228 Kio** d’économies potentielles en améliorant cette durée. Les en-têtes de cache de GitHub Pages ne se règlent pas depuis les fichiers du dépôt.
- Les feuilles CSS locales sont signalées comme bloquant le rendu, mais les quatre catégories de score restent à 100 et le FCP/LCP sont de 0,3 s sur bureau et d’au plus 1,1 s sur mobile.
- L’audit « JavaScript inutilisé » estime 71 Kio, mais les seules ressources listées proviennent de `chrome-extension://` (extension du navigateur), pas du site ; ce résultat n’indique donc pas du JavaScript inutilisé livré par le portfolio.
- Un ajustement forcé de mise en page est signalé dans le rapport bureau sombre, sans dégradation du score Performance (100).

📊 **Métriques du site actuel** :

| Type | Fichiers | Détails |
| ------ | ---------- | --------- |
| Pages HTML | 4 | Accueil, pages légales et page 404 |
| Styles CSS | 6 | Styles partagés et styles de page |
| Scripts JavaScript | 5 | Interactions, langues et initialisation |
| Scripts Python | 2 | Synchronisation des statistiques et validation |
| Traductions | 2 | Français et anglais |

✅ **Validation** :

- `validate-site.py` contrôle les traductions, les clés utilisées, les identifiants, les références locales (y compris les chemins depuis la racine du site) et le sitemap.
- `sync-stat-boxes.py` synchronise les statistiques affichées dans le HTML.
- Les deux contrôles passent actuellement.
- Il n'y a pas de suite de tests automatisés de l'interface.

---

## 🧩 Problèmes rencontrés et solutions

> [!WARNING]
> **Samsung Internet — mode sombre forcé**
> L’option *« Forcer mode sombre pour contenu Web »* recolorait le site.
> Sur la page 404, le gris de l’illustration disparaissait et un flash blanc apparaissait au début de l’animation.
>
> **✔️ Solution / état actuel**
> L’illustration est désormais servie comme **WebP animée transparente** dans `404.html` plutôt que comme SVG affiché directement.
> Le visiteur peut aussi désactiver le forçage dans Samsung Internet ; `color-scheme` seul ne l’empêche pas.

---

## 🛠️ Stack technique

- **Interface** : HTML5, CSS3 et JavaScript sans framework; images WebP/SVG et vidéos MP4.
- **Langues** : français et anglais via JSON; la préférence est mémorisée dans le `localStorage`.
- **Publication et contact** : GitHub Pages et Formspree.
- **Outils** : Python 3 pour la validation et la synchronisation; aucune dépendance npm n’est requise pour le site.
- Les technologies comme **Node.js**, **Express**, **PostgreSQL** et **JWT** concernent les réalisations présentées, pas la publication du portfolio.

---

## 🖼️ Illustrations

- 📂 Arborescence du projet

```text
TRICHEREAUludovic.github.io/
├── Public/
│   ├── css/                         # Feuilles de style
│   ├── img/                         # Images et illustrations
│   ├── js/                          # Scripts du site
│   ├── locales/                     # Traductions FR/EN
│   └── video/                       # Démonstrations des projets
├── scripts/                         # Outils de validation Python
├── 404.html                         # Page d'erreur 404
├── index.html                       # Page d'accueil
├── mentions-legales.html            # Mentions légales
├── politique-confidentialite.html   # Politique de confidentialité
├── robots.txt                       # Directives pour les robots
└── sitemap.xml                      # Sitemap du site
```

## ✅ Accueil

<div align="center">
  <img src="Public/img/site-v2.webp" alt="Aperçu de la page d'accueil du portfolio" width="500">
</div>

---

## 🚀 Commandes disponibles

Python 3 est requis pour lancer les scripts. Depuis la racine du dépôt :

```bash
# Vérifier les traductions, références locales et le sitemap
python3 scripts/validate-site.py

# Vérifier que les compteurs affichés sont à jour
python3 scripts/sync-stat-boxes.py --check

# Mettre à jour les compteurs si nécessaire
python3 scripts/sync-stat-boxes.py
```

---

## ▶️ Voir mon portfolio

<https://trichereauludovic.github.io/>

---

## 👥 Contributeur(s)

👨 **Ludovic Trichereau** — Développeur Web Full Stack

## ⚖️ Licence

© 2026 Trichereau Ludovic. Tous droits réservés.  
*Aucune partie de ce projet ne peut être copiée, modifiée ou redistribuée sans autorisation explicite.*
