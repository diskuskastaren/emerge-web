# emerge-web

The website for emerge, served at myemerge.app.

- `privacy/index.html` is generated from the app's string catalog and is never edited by hand:
  in the app repository, run
  `scripts/make-privacy-page.py emerge/Resources/Localizable.xcstrings <this folder>/privacy/index.html "<date>"`.
