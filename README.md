# Tempo website

Static pages for the Tempo app, served by GitHub Pages at https://celix-apps.github.io/tempo/

- `index.html`, `home.css`, `texts.js`: home page in 24 languages. `texts.js` is generated from the App Store texts and the app's own translations.
- `privacy/`: privacy policy (English). Section 17 is Tempo for Android.
- `support/`: help page (English and Turkish). The iPhone / Android switch shows `.ios` or `.and` text; `?p=android` opens the Android answers.
- `terms/`: terms of use for the Android app (English). On Apple devices, Apple's standard license agreement applies.
- `get/`: share link. Sends iPhone and iPad to the App Store; other devices see the store buttons. `?m=<source>` is passed to Google Play as `utm_medium`. When the Android app is public, set `PLAY_LIVE` to `true`.
- `style.css`: shared by `privacy/`, `support/` and `terms/`.
- `img/<language>`: app screenshots in that language, with widgets, Live Activity and watch in `w/`. Rebuild with `scripts/store_screenshots` (`compose.py --site`).

Live on the App Store since 2026-12-31: https://apps.apple.com/app/id6839292775
