```javascript
// ক্যাশের নাম ও ভার্সন
const CACHE_NAME = 'bangla-compass-v1';

// অফলাইনে সেভ রাখার জন্য ফাইলগুলোর তালিকা
const urlsToCache = [
    './',
    './index.html',
    './sw.js'
];

// ইনস্টল ইভেন্ট: ফাইলগুলো ফোনের মেমোরিতে ক্যাশ করা
self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => {
            return cache.addAll(urlsToCache);
        })
    );
    self.skipWaiting();
});

// অ্যাক্টিভেট ইভেন্ট: পুরোনো ক্যাশ পরিষ্কার করা
self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((cacheNames) => {
            return Promise.all(
                cacheNames.map((cacheName) => {
                    if (cacheName !== CACHE_NAME) {
                        return caches.delete(cacheName);
                    }
                })
            );
        })
    );
    self.clients.claim();
});

// ফেচ ইভেন্ট: ইন্টারনেট না থাকলে ক্যাশ থেকে অ্যাপ লোড করা
self.addEventListener('fetch', (event) => {
    event.respondWith(
        caches.match(event.request).then((response) => {
            return response || fetch(event.request).catch(() => caches.match('./index.html'));
        })
    );
});
```
