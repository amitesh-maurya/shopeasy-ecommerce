const CACHE_NAME = 'shopeasy-v1.0.0';
const STATIC_CACHE_URLS = [
  '/',
  '/products',
  '/categories',
  '/deals',
  '/cart',
  '/about',
  '/contact',
  '/logo-horizontal.svg',
  '/icon.svg',
  '/favicon.svg',
  '/manifest.json'
];

const API_CACHE_URLS = [
  '/api/products',
  '/api/categories',
  '/api/auth/session'
];

// Install event - cache static assets
self.addEventListener('install', (event) => {
  console.log('Service Worker: Installing...');
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('Service Worker: Caching static assets');
        return cache.addAll(STATIC_CACHE_URLS);
      })
      .then(() => {
        console.log('Service Worker: Static assets cached');
        return self.skipWaiting();
      })
      .catch((error) => {
        console.error('Service Worker: Cache failed', error);
      })
  );
});

// Activate event - clean up old caches
self.addEventListener('activate', (event) => {
  console.log('Service Worker: Activating...');
  event.waitUntil(
    caches.keys()
      .then((cacheNames) => {
        return Promise.all(
          cacheNames.map((cacheName) => {
            if (cacheName !== CACHE_NAME) {
              console.log('Service Worker: Deleting old cache', cacheName);
              return caches.delete(cacheName);
            }
          })
        );
      })
      .then(() => {
        console.log('Service Worker: Activated');
        return self.clients.claim();
      })
  );
});

// Fetch event - serve from cache, fallback to network
self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // Handle different types of requests
  if (request.method === 'GET') {
    event.respondWith(
      caches.match(request)
        .then((cachedResponse) => {
          if (cachedResponse) {
            // Serve from cache
            return cachedResponse;
          }

          // Network request with cache update
          return fetch(request)
            .then((response) => {
              // Don't cache non-successful responses
              if (!response || response.status !== 200 || response.type !== 'basic') {
                return response;
              }

              // Clone the response
              const responseToCache = response.clone();

              // Cache API responses and static assets
              if (
                url.pathname.startsWith('/api/') ||
                STATIC_CACHE_URLS.includes(url.pathname) ||
                url.pathname.match(/\.(js|css|png|jpg|jpeg|gif|svg|ico|woff|woff2)$/)
              ) {
                caches.open(CACHE_NAME)
                  .then((cache) => {
                    cache.put(request, responseToCache);
                  });
              }

              return response;
            })
            .catch(() => {
              // Offline fallback
              if (url.pathname.startsWith('/')) {
                return caches.match('/');
              }
              
              // Return a custom offline page or response
              return new Response(
                JSON.stringify({
                  error: 'Network unavailable',
                  message: 'This feature requires an internet connection'
                }),
                {
                  status: 503,
                  statusText: 'Service Unavailable',
                  headers: new Headers({
                    'Content-Type': 'application/json'
                  })
                }
              );
            });
        })
    );
  }
});

// Background sync for offline actions
self.addEventListener('sync', (event) => {
  console.log('Service Worker: Background sync', event.tag);
  
  if (event.tag === 'cart-sync') {
    event.waitUntil(syncCartData());
  }
  
  if (event.tag === 'order-sync') {
    event.waitUntil(syncOrderData());
  }
});

// Push notification handler
self.addEventListener('push', (event) => {
  console.log('Service Worker: Push received', event);
  
  let notificationData = {};
  
  if (event.data) {
    notificationData = event.data.json();
  }
  
  const options = {
    title: notificationData.title || 'ShopEasy Notification',
    body: notificationData.body || 'You have a new update from ShopEasy',
    icon: '/icon.svg',
    badge: '/favicon-32x32.svg',
    tag: notificationData.tag || 'general',
    data: {
      url: notificationData.url || '/',
      timestamp: Date.now()
    },
    actions: [
      {
        action: 'view',
        title: 'View',
        icon: '/icon.svg'
      },
      {
        action: 'dismiss',
        title: 'Dismiss'
      }
    ],
    requireInteraction: false,
    silent: false
  };
  
  event.waitUntil(
    self.registration.showNotification(options.title, options)
  );
});

// Notification click handler
self.addEventListener('notificationclick', (event) => {
  console.log('Service Worker: Notification clicked', event);
  
  event.notification.close();
  
  if (event.action === 'view' || !event.action) {
    const urlToOpen = event.notification.data?.url || '/';
    
    event.waitUntil(
      clients.matchAll({ type: 'window', includeUncontrolled: true })
        .then((clientList) => {
          // Check if there's already a window/tab open with the target URL
          for (const client of clientList) {
            if (client.url === urlToOpen && 'focus' in client) {
              return client.focus();
            }
          }
          
          // Open a new window/tab with the target URL
          if (clients.openWindow) {
            return clients.openWindow(urlToOpen);
          }
        })
    );
  }
});

// Helper functions for background sync
async function syncCartData() {
  try {
    // Implement cart synchronization logic
    console.log('Service Worker: Syncing cart data');
    // Add your cart sync implementation here
  } catch (error) {
    console.error('Service Worker: Cart sync failed', error);
  }
}

async function syncOrderData() {
  try {
    // Implement order synchronization logic
    console.log('Service Worker: Syncing order data');
    // Add your order sync implementation here
  } catch (error) {
    console.error('Service Worker: Order sync failed', error);
  }
}

console.log('Service Worker: Loaded');