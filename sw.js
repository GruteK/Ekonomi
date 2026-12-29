// Gamla ekonomiappen är stängd: ta bort dess cache och avregistrera.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.delete('ekonomi-app-v1').then(function () { return self.registration.unregister(); }));
});
