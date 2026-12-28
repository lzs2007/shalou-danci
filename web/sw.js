const SHELL = "shalou-web-app-v5";
const AUDIO = "shalou-web-audio-v1";
const scope = self.registration.scope;
const appURLs = [
  "./", "./index.html", "./style.css", "./app.js", "./icon.png", "./manifest.webmanifest",
  "./data/level4.json", "./data/level6.json", "./data/words.json", "./data/grammar.json",
  "./data/order-meta.json", "./audio/index.json",
].map((path) => new URL(path, scope).href);

self.addEventListener("install", (event) => {
  const requests = appURLs.map((url) => new Request(url, {cache:"reload"}));
  event.waitUntil(caches.open(SHELL).then((cache) => cache.addAll(requests)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith("shalou-web-shell-") || (key.startsWith("shalou-web-app-") && key !== SHELL)) {
        await caches.delete(key);
      }
    }
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET" || !request.url.startsWith(scope)) return;
  if (request.mode === "navigate") {
    event.respondWith(fetch(request).catch(async () => (await caches.open(SHELL)).match(appURLs[1])));
    return;
  }
  const url = new URL(request.url);
  if (url.pathname.endsWith("/app.js") || url.pathname.endsWith("/style.css")) url.search = "";
  if (appURLs.includes(url.href)) {
    event.respondWith(caches.open(SHELL).then(async (cache) => (await cache.match(url.href)) ?? fetch(request)));
    return;
  }
  if (/\/audio\/\d+\.mp3$/.test(url.pathname)) {
    event.respondWith(caches.open(AUDIO).then(async (cache) => {
      const existing = await cache.match(request);
      if (existing) return existing;
      const response = await fetch(request);
      if (response.ok) {
        try {
          await cache.put(request,response.clone());
        } catch {
          // Playback remains available when the browser cannot cache more sound.
        }
      }
      return response;
    }));
  }
});
