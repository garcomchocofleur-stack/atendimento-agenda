// Service Worker para Chocofleur Patisserie PWA
const CACHE_NAME = 'chocofleur-v1';
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './chocofleur-completo.html',
  './styles.css',
  './script.js',
  './manifest.json',
  './service-worker.js',
  './images/box-30-unidades-linha-clalssica.png',
  './images/box-30-unidades-linha-nobre.png',
  './images/cento-linhaclassica.jpg',
  './images/cento-misto.jpg',
  './images/centodocesfinos.jpg',
  './images/cento-linha-nobre.jpg',
  './images/torta-de-limao-mereng.jpg',
  './images/torta-choconinho.jpg',
  './images/torta-aurora.jpg',
  './images/torta-banoffe.jpg',
  './images/torta-chocofleur.jpg',
  './images/torta-cheesecake-de-morango.jpg'
];

// Instalar Service Worker
self.addEventListener('install', (event) => {
  console.log('[Service Worker] Instalando...');
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log('[Service Worker] Cacheando assets...');
      return cache.addAll(ASSETS_TO_CACHE).catch((error) => {
        console.warn('[Service Worker] Erro ao cachear alguns assets:', error);
        // Continuar mesmo se alguns assets não forem encontrados
        return Promise.resolve();
      });
    })
  );
  self.skipWaiting();
});

// Ativar Service Worker
self.addEventListener('activate', (event) => {
  console.log('[Service Worker] Ativando...');
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            console.log('[Service Worker] Deletando cache antigo:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
  self.clients.claim();
});

// Interceptar requisições
self.addEventListener('fetch', (event) => {
  // Ignorar requisições que não são GET
  if (event.request.method !== 'GET') {
    return;
  }

  // Ignorar requisições para domínios externos (como WhatsApp, Instagram, Google Maps)
  const url = new URL(event.request.url);
  if (url.origin !== location.origin) {
    return;
  }

  event.respondWith(
    caches.match(event.request).then((response) => {
      if (response) {
        console.log('[Service Worker] Servindo do cache:', event.request.url);
        return response;
      }

      return fetch(event.request).then((response) => {
        // Não cachear respostas inválidas
        if (!response || response.status !== 200 || response.type === 'error') {
          return response;
        }

        // Clonar a resposta
        const responseToCache = response.clone();

        caches.open(CACHE_NAME).then((cache) => {
          cache.put(event.request, responseToCache);
        });

        return response;
      }).catch(() => {
        console.log('[Service Worker] Offline - retornando cache:', event.request.url);
        // Retornar página de cache se disponível
        return caches.match(event.request);
      });
    })
  );
});

// Mensagens do cliente
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

console.log('[Service Worker] Carregado com sucesso');
