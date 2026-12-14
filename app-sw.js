// 대경 업무앱(app.html) 설치용 서비스워커. 저장(캐시) 없이 그대로 인터넷에서 받는다.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.mode !== 'navigate') return;
  e.respondWith(fetch(e.request).catch(() => new Response(
    '<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><body style="font-family:sans-serif;padding:24px">인터넷이 끊겨 업무앱을 열 수 없습니다. 연결 후 다시 열어 주세요.</body>',
    { headers: { 'Content-Type': 'text/html; charset=utf-8' } })));
});
