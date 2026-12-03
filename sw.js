// Service worker: tiene l'app disponibile anche senza connessione.
// Ogni volta che si pubblica una nuova versione dell'app, aumentare il numero qui sotto.
const VERSION = "nicastro-app-v4";
const FILES = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./temi.js",
  "./assets/logo.png",
  "./assets/dottore.webp",
  "./assets/team.jpg",
  "./assets/clinica.jpg",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/apple-touch-icon.png"
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Pagine: prima la rete (per avere sempre la versione aggiornata), poi la copia salvata.
// Immagini e altri file: prima la copia salvata.
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  if (req.mode === "navigate") {
    e.respondWith(
      fetch(req)
        .then((res) => { const copy = res.clone(); caches.open(VERSION).then((c) => c.put("./index.html", copy)); return res; })
        .catch(() => caches.match("./index.html"))
    );
    return;
  }
  e.respondWith(caches.match(req).then((hit) => hit || fetch(req)));
});
