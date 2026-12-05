// Service worker sederhana: hanya menyimpan kerangka (shell). Data tetap butuh internet.
importScripts("config.js");
const CACHE = "pwa-" + APP_CONFIG.id + "-v" + (APP_CONFIG.versi || 1);
const FILES = ["./", "./index.html", "./manifest.json", "./config.js", "./icons/icon-192.png", "./icons/icon-512.png", "./icons/apple-touch-icon.png", "./icons/favicon-32.png", "./manifest-pc.json", "./icons/logo-splash.png"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => Promise.all(FILES.map((f) => c.add(f).catch(() => {})))));
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  // Jaringan dulu, cache sebagai cadangan
  e.respondWith(fetch(req).catch(() => caches.match(req)));
});
