/* épice WMS: permite instalar o app. Não guarda dados: tudo vem sempre do servidor. */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () {});
