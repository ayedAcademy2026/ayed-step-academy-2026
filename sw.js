/* =============================================
   Service Worker — أكاديمية عايد الرسمية
   PWA Offline Support & Caching Strategy
   ============================================= */

'use strict';

const CACHE_NAME = 'ayed-academy-v1.2';
const STATIC_ASSETS = [
  '/',
  '/index.html',
  '/level-test.html',
  '/results.html',
  '/register.html',
  '/faq.html',
  '/testimonials.html',
  '/course-content.html',
  '/privacy.html',
  '/terms.html',
  '/refund.html',
  '/assets/css/main.css',
  '/assets/js/main.js',
  '/data/questions.json',
  '/manifest.json',
];

// ==========================================
// Install: تخزين الملفات الأساسية
// ==========================================
self.addEventListener('install', (event) => {
  console.log('[SW] Installing service worker...');
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log('[SW] Caching static assets');
      return cache.addAll(STATIC_ASSETS);
    }).then(() => {
      console.log('[SW] All assets cached successfully');
      return self.skipWaiting();
    }).catch((err) => {
      console.warn('[SW] Cache addAll failed (some assets may not exist yet):', err);
      return self.skipWaiting();
    })
  );
});

// ==========================================
// Activate: حذف الكاش القديم
// ==========================================
self.addEventListener('activate', (event) => {
  console.log('[SW] Activating service worker...');
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames
          .filter((name) => name !== CACHE_NAME)
          .map((name) => {
            console.log('[SW] Deleting old cache:', name);
            return caches.delete(name);
          })
      );
    }).then(() => {
      console.log('[SW] Service worker activated');
      return self.clients.claim();
    })
  );
});

// ==========================================
// Fetch: استراتيجية Cache-First مع Fallback
// ==========================================
self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);

  // تجاهل طلبات غير GET
  if (event.request.method !== 'GET') return;

  // تجاهل طلبات خارجية (تيليجرام وغيرها)
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      if (cachedResponse) {
        // إرجاع من الكاش + تحديث خلفي
        const fetchPromise = fetch(event.request).then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            const responseToCache = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(event.request, responseToCache);
            });
          }
          return networkResponse;
        }).catch(() => cachedResponse);

        return cachedResponse;
      }

      // لا يوجد في الكاش — محاولة الشبكة
      return fetch(event.request).then((networkResponse) => {
        if (!networkResponse || networkResponse.status !== 200 || networkResponse.type === 'opaque') {
          return networkResponse;
        }

        const responseToCache = networkResponse.clone();
        caches.open(CACHE_NAME).then((cache) => {
          cache.put(event.request, responseToCache);
        });

        return networkResponse;
      }).catch(() => {
        // Fallback للصفحات HTML
        if (event.request.destination === 'document') {
          return caches.match('/index.html');
        }
        return new Response('Offline', { status: 503, statusText: 'Service Unavailable' });
      });
    })
  );
});

// ==========================================
// Background Sync (للطلبات المؤجلة)
// ==========================================
self.addEventListener('sync', (event) => {
  if (event.tag === 'sync-registration') {
    console.log('[SW] Background sync: sync-registration');
  }
});

// ==========================================
// Push Notifications (جاهز للمستقبل)
// ==========================================
self.addEventListener('push', (event) => {
  if (!event.data) return;

  const data = event.data.json();
  const options = {
    body: data.body || 'رسالة جديدة من أكاديمية عايد',
    icon: '/assets/images/icon-192.png',
    badge: '/assets/images/badge.png',
    dir: 'rtl',
    lang: 'ar',
    vibrate: [100, 50, 100],
    data: { url: data.url || '/' },
  };

  event.waitUntil(
    self.registration.showNotification(data.title || 'أكاديمية عايد', options)
  );
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const url = event.notification.data?.url || '/';
  event.waitUntil(
    clients.matchAll({ type: 'window' }).then((clientList) => {
      for (const client of clientList) {
        if (client.url === url && 'focus' in client) return client.focus();
      }
      if (clients.openWindow) return clients.openWindow(url);
    })
  );
});

console.log('[SW] Service Worker script loaded — أكاديمية عايد v1.2');
