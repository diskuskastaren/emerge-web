# emerge-web

The website for emerge, served at myemerge.app. Plain HTML, CSS and JavaScript, with no build step.

- `index.html`, `about/`, `features/`, `support/` and `download/` are the five pages, each with its own address. The app links to the older `/#support`, so `index.html` sends such addresses on to the right page. Keep that script.
- `blog/` holds the list and one folder per post. `sitemap.xml` lists every page.
- `site/` holds the styles, scripts and images. `site/live.js` draws the moving numbers on top of the app screens, and `site/facts.js` holds the questions and answers. The first screen of every phone and the download links are also written in the HTML, so they load early and can be read without JavaScript. Change them there too when a screen changes.
- `site/img/s/` holds the app screenshots, 900 x 1956 WebP. Put in uncorrected screenshots: `site/style.css` lifts the colours (`.ph-s{filter:...}`), and that rule stays when the images are updated. Every screen shown on the site, in the blog too, must be one that `tools/web-screens/publish.py` in the app repository keeps up to date, so add a new screen there first.
- `favicon.ico`, `apple-touch-icon.png` and `site/img/icon-192.png` are made from `site/img/icon.webp`. Make them again if the icon changes. The first and the last have rounded corners. `apple-touch-icon.png` is square, since iOS rounds it.
- Every page ends its head with the two scripts for Vercel Web Analytics. The first one cuts the address of the page and of the website the visitor came from, so nothing after `?` or `#` is sent. Copy both to new pages, once each. The Privacy Policy says what is recorded, so change it there first if you add events or more data.
- `tools/launch.py` is run once, when emerge is on the App Store. See below.
- `terms/index.html` uses `home.css` and `assets/`.
- `privacy/index.html` is generated from the app's string catalog and is never edited by hand:
  in the app repository, run
  `scripts/make-privacy-page.py emerge/Resources/Localizable.xcstrings <this folder>/privacy/index.html "<date>"`.

`site/rays.js` is adapted from React Bits (MIT + Commons Clause) and `site/motion.js` is Motion (MIT). The font is Satoshi, see `assets/Satoshi-FFL.txt`.

## At launch

1. Run `python3 tools/launch.py <App Store link>`. It gives every App Store button the link, turns off the waiting list for iPhone and changes "The launch is planned for 2027" in the blog posts. It stops without changing anything if it doesn't recognise a text. New posts should use the same sentence: "emerge isn't on the App Store yet. The launch is planned for 2027."
2. Look through the changes and publish them.
3. Write to the addresses in `iphone_waitlist` and then delete them, as the Privacy Policy says.
