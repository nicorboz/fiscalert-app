// Applique le thème du système avant le premier rendu (fichier externe : compatible avec une CSP sans script en ligne).
// Le choix manuel a laissé place à la bascule de langue : le mode sombre suit désormais le réglage de l'appareil.
// Refus d'être affichée dans le cadre d'un autre site (GitHub Pages n'envoie pas X-Frame-Options ni frame-ancestors).
if (window.top !== window.self) {
  try { window.top.location.replace(window.self.location.href); } catch (e) { document.documentElement.style.display = 'none'; }
}
(function () {
  var q = matchMedia('(prefers-color-scheme: dark)');
  var apply = function () { document.documentElement.dataset.theme = q.matches ? 'dark' : 'light'; };
  apply();
  if (q.addEventListener) q.addEventListener('change', apply);
  try { localStorage.removeItem('taxlens-theme'); } catch (e) {}
})();
