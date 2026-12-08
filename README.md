# Black Lotus site

Static GitHub Pages site in Arabic and English. `index.html` is the game showcase, `news.html` reads `news.json`, and the old account and download addresses give the current access status. Neither address connects users to a release or signup while access is closed.

## Player release gate

1. On a real phone, install the exact candidate APK and verify sign-in to the intended public Black Lotus server. Record the APK SHA-256 and the phone check in the release record.
2. Before exposing the download on the site, retrieve that exact published asset and compare its SHA-256 against the recorded phone-tested digest. Pin the verified asset URL and digest explicitly in the site change. Never choose the latest release, a mutable tag alone, a cached download, or the release index as a fallback.
3. Keep signup closed until its separate end-to-end and account-isolation checks pass. A public server address alone is not a signup launch decision.
4. Check the deployed English and Arabic pages, including the legacy routes. If either verification fails, leave the respective route closed.

Run locally with `python3 -m http.server 8000`. No build step is required.
