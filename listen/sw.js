// Pathway to Life – Listen: offline support.
// Bump VERSION whenever you upload changed files so installed copies pick up the update.
const VERSION = "ptl-listen-2026-12-03b";
const CORE = [
  "./",
  "index.html",
  "manifest.webmanifest",
  "passages.json",
  "icons/icon-180.png",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/maskable-192.png",
  "icons/maskable-512.png"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith("ptl-listen-") && k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  const scope = new URL(self.registration.scope);

  if (req.mode === "navigate" && url.pathname.startsWith(scope.pathname)) {
    e.respondWith(
      fetch(req)
        .then(res => { const copy = res.clone(); caches.open(VERSION).then(c => c.put("index.html", copy)); return res; })
        .catch(() => caches.open(VERSION).then(c => c.match("index.html")))
    );
    return;
  }

  const mine = url.origin === location.origin && url.pathname.startsWith(scope.pathname);
  const fonts = url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com";
  if (!mine && !fonts) return;

  e.respondWith(
    caches.open(VERSION).then(c => c.match(req, {ignoreSearch: true}).then(hit => hit || fetch(req).then(res => {
      if (res && (res.ok || res.type === "opaque")) c.put(req, res.clone());
      return res;
    })))
  );
});
