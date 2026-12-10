const CACHE_PREFIX = "sembunly-portfolio-";
const CACHE_NAME = `${CACHE_PREFIX}v6`;
const IS_LOCAL_PREVIEW = ["localhost", "127.0.0.1", "[::1]"].includes(self.location.hostname);
const APP_SHELL = [
  "/",
  "/manifest.webmanifest",
  "/icons/icon-32.png",
  "/icons/icon-180.png",
  "/icons/icon-192.png",
  "/icons/icon-512.png",
  "/profile.jpg"
];

self.addEventListener("install", (event) => {
  if (!IS_LOCAL_PREVIEW) {
    event.waitUntil(
      caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL))
    );
  }
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys
          .filter((key) => key.startsWith(CACHE_PREFIX) && (IS_LOCAL_PREVIEW || key !== CACHE_NAME))
          .map((key) => caches.delete(key))
      );

      if (IS_LOCAL_PREVIEW) {
        // Retire workers installed by older previews, even if their cached JS is still running.
        await self.registration.unregister();
        const windows = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
        await Promise.all(windows.map((client) => client.navigate(client.url).catch(() => null)));
        return;
      }

      await self.clients.claim();
    })()
  );
});

self.addEventListener("fetch", (event) => {
  if (IS_LOCAL_PREVIEW || event.request.method !== "GET") return;

  // Always request current HTML so a new Vercel deployment is discoverable.
  // Versioned Next.js assets remain safely cached by the strategy below.
  if (event.request.mode === "navigate") {
    event.respondWith(
      fetch(event.request)
        .then((response) => {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put("/", copy));
          return response;
        })
        .catch(() => caches.match("/"))
    );
    return;
  }

  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;

      return fetch(event.request)
        .then((response) => {
          if (response.ok) {
            const copy = response.clone();
            caches
              .open(CACHE_NAME)
              .then((cache) => cache.put(event.request, copy));
          }
          return response;
        })
        .catch(() => {
          if (event.request.mode === "navigate") {
            return caches.match("/");
          }

          return Response.error();
        });
    })
  );
});
