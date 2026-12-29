// 주소가 metavoca로 바뀌어 옛 저장 화면을 정리함
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.registration.unregister()));
