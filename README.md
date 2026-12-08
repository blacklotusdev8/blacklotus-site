# Black Lotus - public site

The public website for the server: the client download, the news, and the way in to an account.
It is plain static files (HTML, CSS, JS, images, fonts). No server code, no build step, no secrets.

Published with GitHub Pages from `main` at <https://blacklotusdev8.github.io/blacklotus-site/>.

## Files

| Path | What it is |
| --- | --- |
| `index.html` | Home: hero, how to start, shots from the client, latest news |
| `news.html` | All news |
| `download.html` | The download, and the install steps |
| `account.html` | Where an account is made, and its current state |
| `game.css` | The stylesheet, taken from the server's own design (`rust/assets/game.css`) |
| `app.js` | Language switch (EN/AR), news rendering, download resolution, account state |
| `site-config.js` | The settings: wordmark, server address, releases repo, news file |
| `news.json` | The news entries |
| `assets/` | The client's art, the two fonts (Cinzel, Amiri), the favicon |

## Caching

The pages link `game.css`, `site-config.js` and `app.js` with a `?v=` number. GitHub Pages serves them
with a short cache lifetime, so bump that number in all four pages whenever one of those three files
changes, or a returning visitor keeps the old copy.

## Settings

`site-config.js` is the only file to edit when something moves.

- `name` - the wordmark in the header, the hero and the page titles.
- `serverBase` - the game server's public base URL, no trailing slash. While it is empty the account
  page says accounts are not open yet. Set it and the account page's buttons go to the server's own
  `/register` and `/login` pages, which is where accounts are really made: the server refuses a
  sign-up posted from another origin (CSRF double-submit cookie plus an Origin check), so the form
  has to live on the server's address, not here.
- `releasesRepo` - the repository whose releases hold the client builds.
- `preferredTag` - optional; pin one release tag instead of taking the newest APK.
- `newsUrl` - where the news entries are read from.

## News

Edit `news.json` and commit. Each entry:

```json
{
  "date": "2026-12-08",
  "tag": "Site",
  "title": "The site is live",
  "body": "One or two sentences.",
  "title_ar": "...",
  "body_ar": "...",
  "link": "https://...",
  "link_text": "Open",
  "link_text_ar": "..."
}
```

Only `date`, `title` and `body` are required. The Arabic fields fall back to the English ones.
Newest first. The home page shows the first three; `news.html` shows all.

## Download

The buttons resolve at page load: the newest release in `releasesRepo` that carries an `.apk` asset,
linked straight at that asset (`browser_download_url`), never a copy. The result is cached in the
browser for an hour. If the GitHub API cannot be read, the button falls back to the releases page.

## Language

English is the default. The switch in the header flips every string in `app.js`'s dictionary and sets
`dir="rtl"`; the stylesheet already carries the Arabic rules. The choice is kept in `localStorage`,
and `?lang=ar` / `?lang=en` forces one for a link.
