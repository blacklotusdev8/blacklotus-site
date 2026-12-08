/* Black Lotus site settings. This is the only file that needs editing to re-point the site. */
window.SITE = {
  /* The wordmark used in the header, the hero and the page titles. */
  name: "Black Lotus",

  /* The game server's public base URL, no trailing slash, for example
     "https://play.example.com". While it is empty the account page shows the
     pre-launch notice. Set it and the account page's buttons go to the server's
     own /register and /login pages, which is where accounts are actually made. */
  serverBase: "",

  /* Client builds: the download buttons resolve the newest release that carries
     an APK from this repository's releases at page load, so a new build appears
     here without touching the site. */
  releasesRepo: "blacklotusdev8/blacklotus_live_runner",

  /* Optional: pin one release tag (for example "client-mediafire") instead of
     taking the newest APK. Empty means newest. */
  preferredTag: "",

  /* Where the news entries are read from. */
  newsUrl: "news.json"
};
