// Anti-framing (clickjacking) guard — runs first, before React mounts (blocking same-origin script from
// index.html, allowed by the page's CSP script-src 'self'). Same guard as Harmony's UI.
//
// The UI is served by GitHub Pages, which can't send frame-ancestors / X-Frame-Options headers (and
// browsers ignore frame-ancestors in a <meta> CSP). If another site loads Fusion inside a frame, the page
// stays hidden and tries to break out. A frame that blocks scripts (sandbox) can't run the app at all,
// so it shows nothing either.
(function () {
  if (window.top === window.self) return;
  document.documentElement.style.display = 'none';
  try { window.top.location = window.self.location.href; } catch { /* a cross-origin parent blocks it: the page stays hidden */ }
})();
