self.addEventListener("install", (event) => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

// Deliberately do not intercept requests: authentication, profile data,
// payments, Supabase calls and server-rendered pages must always stay live.
