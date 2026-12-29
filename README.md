# Tempo website

Static pages for the Tempo app, served by GitHub Pages at https://celix-apps.github.io/tempo/

- `index.html`, `home.css`, `texts.js`: home page in 24 languages. `texts.js` is generated from the App Store texts and the app's own translations.
- `privacy/`: privacy policy (English).
- `support/`: help page (English and Turkish).
- `style.css`: shared by `privacy/` and `support/`.
- `img/<language>`: app screenshots in that language, with widgets, Live Activity and watch in `w/`. Rebuild with `scripts/store_screenshots` (`compose.py --site`).

When the app is live on the App Store: set `LIVE` to `true` and remove the `noindex` line in `index.html`.
