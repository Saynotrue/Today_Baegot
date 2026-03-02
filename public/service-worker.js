self.addEventListener("install", (event) => {
  console.log("Service Worker installed.");
  event.waitUntil(
      caches.open("app-cache").then((cache) => {
          return cache.addAll([
              "/",
              "/meals",
              "/upload",
              "/login",
              "/signup",
              "/stylesheets/style.css",
              "/scripts.js",
              "/icons/icon-light.png",
              "/icons/icon-dark.png",
              "/index.html" // 오프라인 대비 메인 페이지 캐싱
          ]);
      })
  );
});

self.addEventListener("fetch", (event) => {
  console.log("Intercepting fetch request for:", event.request.url);

  // 네비게이션 요청일 경우 (HTML 페이지 요청)
  if (event.request.mode === "navigate") {
      event.respondWith(
          fetch(event.request).catch(() => caches.match("/index.html"))
      );
      return;
  }

  // 기타 리소스 요청
  event.respondWith(
      caches.match(event.request).then((response) => {
          return response || fetch(event.request);
      })
  );
});
