# Tempo website

Static pages for the Tempo app, served by GitHub Pages at https://celix-apps.github.io/tempo/

- `index.html`, `home.css`, `texts.js`: home page in 24 languages. `texts.js` is generated from the App Store texts and the app's own translations.
- `privacy/`: privacy policy (English). Section 17 is Tempo for Android.
- `support/`: help page (English and Turkish). The iPhone / Android switch shows `.ios` or `.and` text; `?p=android` opens the Android answers.
- `terms/`: terms of use for the Android app (English). On Apple devices, Apple's standard license agreement applies.
- `style.css`: shared by `privacy/`, `support/` and `terms/`.
- `img/<language>`: app screenshots in that language, with widgets, Live Activity and watch in `w/`. Rebuild with `scripts/store_screenshots` (`compose.py --site`).

When the app is live on the App Store: set `LIVE` to `true` and remove the `noindex` line in `index.html`.
