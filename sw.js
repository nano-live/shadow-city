/* SHADOW CITY — عامل الخدمة انتهى دوره.
   النسخة القديمة من اللعبة كانت بتتخزن وتتعرض من الكاش، فبعد ما اللعبة اتغيّرت كان لازم
   نضمن إن اللينك يفتح على الجديد. العامل ده بيمسح كل الكاشات اللي اتخزنت، وبيشيل نفسه،
   وبيسيب كل الطلبات تعدي على الشبكة زي ما هي. */
const CACHE = 'shadow-city-v3';

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.map((k) => caches.delete(k))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(keys.map((k) => caches.delete(k)));
      await self.clients.claim();
      try { await self.registration.unregister(); } catch (_) {}
    })()
  );
});

// لا كاش ولا اعتراض: كل حاجة من الشبكة، عشان أي نسخة جديدة تظهر على طول.
self.addEventListener('fetch', () => {});
