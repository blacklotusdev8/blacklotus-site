/* Public site settings.
   client.url is the download switch: while it is empty the hero shows no download
   and the install section says the client is coming. Set it only to a release asset that was
   fetched from a plain request and hashed, and record that digest in client.sha256
   so the page can print it.

   client.mode picks the install steps: "direct" when the build already knows its
   server address, "switcher" when the player sets it with the IP Switcher app.
   client.switcher is used only by "switcher".

   signupUrl is the account endpoint the form posts JSON to, {name, email, password}.
   Empty means the account page says signup is closed and shows no form.

   client.server is the address the build is baked with, shown in step 3. Leave it
   empty and step 3 makes no claim about finding a server. */
window.SITE = {
  name: "Black Lotus",
  newsUrl: "news.json",
  signupUrl: "",
  client: {
    mode: "direct",
    url: "", sha256: "", size: "", version: "", server: "",
    switcher: { url: "", sha256: "", size: "" }
  }
};
