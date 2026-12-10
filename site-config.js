/* Public site settings.
   client.url is the download switch: while it is empty the hero shows no download
   and the install section stays hidden. Set it only to a release asset that was
   fetched from a plain request and hashed, and record that digest in client.sha256
   so the page can print it. */
window.SITE = {
  name: "Black Lotus",
  newsUrl: "news.json",
  client: { url: "", sha256: "", size: "", version: "" }
};
