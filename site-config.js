/* Public site settings.
   client.url is the download switch: while it is empty the hero shows no download
   and the install section stays hidden. Set it only to a release asset that was
   fetched from a plain request and hashed, and record that digest in client.sha256
   so the page can print it.

   client.mode picks the install steps: "direct" when the build already knows its
   server address, "switcher" when the player sets it with the IP Switcher app.
   client.switcher is used only by "switcher". */
window.SITE = {
  name: "Black Lotus",
  newsUrl: "news.json",
  client: {
    mode: "direct",
    url: "", sha256: "", size: "355 MB", version: "1.1.2.3",
    switcher: { url: "", sha256: "", size: "" }
  }
};
