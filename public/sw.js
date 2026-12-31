// The app that used this worker moved to chat.bedda.ai. This version clears its saved pages and removes itself.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((names) => Promise.all(names.map((name) => caches.delete(name))))
      .then(() => self.registration.unregister())
      .then(() => self.clients.matchAll({ type: "window" }))
      .then((windows) => {
        for (const w of windows) {
          w.navigate(w.url);
        }
      })
  );
});
