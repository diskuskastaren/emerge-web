# emerge-web

The website for emerge, served at myemerge.app. Plain HTML, CSS and JavaScript, with no build step.

- `index.html`, `about/`, `features/`, `support/` and `download/` are the five pages, each with its own address. The app and the terms page link to the older `/#support`, so `index.html` sends such addresses on to the right page. Keep that script.
- `blog/` holds the list and one folder per post. `sitemap.xml` lists every page.
- `site/` holds the styles, scripts and images. `site/live.js` draws the moving numbers on top of the app screens, and `site/facts.js` holds the questions and answers.
- `site/img/s/` holds the app screenshots, 900 x 1956 WebP. Put in uncorrected screenshots: `site/style.css` lifts the colours (`.ph-s{filter:...}`), and that rule stays when the images are updated. Every screen shown on the site, in the blog too, must be one that `tools/web-screens/publish.py` in the app repository keeps up to date, so add a new screen there first.
- `terms/index.html` uses `home.css` and `assets/`.
- `privacy/index.html` is generated from the app's string catalog and is never edited by hand:
  in the app repository, run
  `scripts/make-privacy-page.py emerge/Resources/Localizable.xcstrings <this folder>/privacy/index.html "<date>"`.

`site/rays.js` is adapted from React Bits (MIT + Commons Clause) and `site/motion.js` is Motion (MIT). The font is Satoshi, see `assets/Satoshi-FFL.txt`.
