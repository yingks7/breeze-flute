// keeps the whole app on the phone, so it opens without a connection
const C='breeze-a19d41bc18',F=["./", "app.js", "awake.js", "book.js", "ear.js", "fonts/fig400.woff2", "fonts/fig600.woff2", "fonts/fig700.woff2", "fonts/gab5.woff2", "fonts/gab7.woff2", "icon180.png", "icon192.png", "icon512.png", "index.html", "jam.js", "manifest.json", "mic-worklet.js", "more.js", "score.js", "sound.js", "sounds.json", "style.css", "tunes.js", "vexflow.js"];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
