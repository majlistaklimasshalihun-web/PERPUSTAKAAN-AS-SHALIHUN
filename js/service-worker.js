const CACHE_NAME = 'asshalihun-v3'; // Versi cache. Ubah ini jika ada update aset.

// Daftar aset inti yang harus di-cache
const urlsToCache = [
  '/',
  '/index.html',
  '/perpustakaan.html',
  '/style.css', // Atau perpustakaan.css
  '/script.js', // Atau perpustakaan.js
  '/manifest.json',
  
  // Aset Eksternal Kritis (Ambil dari file HTML Anda)
  'https://cdn.jsdelivr.net/npm/remixicon@4.2.0/fonts/remixicon.css',
  'https://unpkg.com/aos@2.3.1/dist/aos.css',
  'https://unpkg.com/aos@2.3.1/dist/aos.js',
  
  // Ikon (Pastikan Anda membuatnya)
  '/icons/icon-192x192.png' 
];

// 1. Fase INSTALL: Meng-cache semua aset inti
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('Service Worker: Meng-cache aset inti...');
        return cache.addAll(urlsToCache);
      })
  );
  self.skipWaiting(); // Memastikan Service Worker baru segera aktif
});

// 2. Fase FETCH: Menyajikan aset dari cache (Cache-First Strategy)
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request)
      .then((response) => {
        // Jika ada di cache, segera sajikan dari cache
        if (response) {
          return response;
        }
        
        // Jika tidak ada, ambil dari jaringan (network)
        return fetch(event.request).then(
          (response) => {
            // Cek apakah response valid
            if(!response || response.status !== 200 || response.type !== 'basic') {
              return response;
            }

            // Kloning response karena Response adalah stream dan hanya bisa dipakai sekali
            const responseToCache = response.clone();

            caches.open(CACHE_NAME)
              .then((cache) => {
                // Hanya cache permintaan GET (non-API) dan dari origin yang sama
                if (event.request.method === 'GET' && response.type === 'basic') {
                    cache.put(event.request, responseToCache);
                }
              });

            return response;
          }
        );
      })
  );
});

// 3. Fase ACTIVATE: Menghapus cache lama
self.addEventListener('activate', (event) => {
  const cacheWhitelist = [CACHE_NAME];
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheWhitelist.indexOf(cacheName) === -1) {
            console.log('Service Worker: Menghapus cache lama:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});