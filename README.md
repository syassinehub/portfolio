# Portfolio — Dr. Wafa Malik

Site 100 % statique (HTML/CSS/JS, aucun build, aucune base de données). Tout le contenu est dans `js/content.js`.

```
index.html          accueil (présentation, recherche, accès aux sections) — site public en anglais
publications.html   publications (recherche plein texte)
collaborators.html  globe interactif + liste filtrable (recherche, pays, lieu)
teaching.html       enseignement & formation
outreach.html       médiation scientifique (vidéos, podcasts)
css/style.css       design system + polices auto-hébergées
js/content.js       LE CONTENU : publications, collaborateurs, enseignement, médiation
js/main.js          rendu du site (une fonction par page, via <body data-page>) + helpers de sécurité (esc, safeUrl, toEmbedUrl)
js/globe.js         globe des collaborations (globe.gl chargé à la demande)
js/nature.js        fond animé : écoulement d'eau/azote dans un bassin versant (canvas, bruit de Perlin)
js/landscape.js     paysage génératif : collines, arbres fractals et herbe dans le vent, feuilles portées
js/motion.js        animations GSAP + ScrollTrigger + SplitText, défilement Lenis, rideau de transition
js/motion-flag.js   active les animations (sauf « réduire les animations ») avant le rendu
js/vendor/          GSAP 3.15, Lenis 1.3, globe.gl 2.46 (copies locales, voir README.txt)
assets/             photos, icônes, texture du globe, polices (assets/fonts), photos de collaborateurs
```

## Lancer en local

```bash
python3 -m http.server 8000   # ou : npx serve — puis http://localhost:8000
```

## Modifier le contenu

Éditer `js/content.js`, puis publier (commit + push). L'ordre dans chaque liste est l'ordre d'affichage.

- **Publications** : le nom de Wafa Malik est mis en gras automatiquement dans les auteurs.
- **Collaborateurs** : filtrables par recherche, pays ou lieu. Position sur le globe : `lat`/`lng` si fournis,
  sinon institution connue (`INSTITUTION_COORDS` dans `js/globe.js`), sinon centre du pays (`COUNTRY_COORDS`).
  Les points proches sont regroupés ; un clic sur un point affiche les collaborateurs du lieu.
  Photo : de préférence un fichier local dans `assets/collaborators/`.
- **Médiation** : un lien YouTube ou Vimeo devient un lecteur intégré (chargé au clic, domaine `youtube-nocookie`).

## Sécurité

- Aucun serveur, aucune base, aucune page d'administration : rien à pirater côté site.
- Content-Security-Policy stricte sur chaque page : scripts, styles, polices et connexions limités au site lui-même.
  Seules exceptions : images `https:` (photos des collaborateurs hébergées ailleurs) et lecteurs YouTube / Vimeo.
- `collaborators.html` autorise en plus, par empreinte SHA-256, les 3 petites feuilles de style que globe.gl injecte.
  En cas de mise à jour de `js/vendor/globe.gl.min.js`, recalculer ces empreintes (sinon l'info-bulle du globe perd sa mise en forme).
- Tout texte inséré dans la page passe par `esc()`, tout lien par `safeUrl()` (seuls http(s) et chemins locaux).
- Aucune ressource tierce (CDN, Google Fonts) : rien n'est chargé ailleurs que sur le site, sauf les images et vidéos citées.
