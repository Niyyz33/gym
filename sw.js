// The photo reader is big, so cam.js saves it on its own in 'gymphoto-1' the first time a photo is used. Updates leave it alone.
// Opens Gym with no signal. Everything the app needs is saved on the phone the first time.
const CACHE='gym-b0100344b7'; // stamped by release.sh
const SHELL=['./', 'app.css', 'app.js', 'body.js', 'cam.js', 'coach.js', 'food.js', 'foods.json', 'gym3d.js', 'icon-180.png', 'index.html', 'library.json', 'manifest.webmanifest', 'reader/ort-wasm.js', 'reader/ort.min.js', 'reader/read.js', 'reader/words.bin', 'reader/words.json', 'reader/zxing-share.js', 'reader/zxing.js', 'reader/zxing.wasm', 'vendor/post/EffectComposer.js', 'vendor/post/MaskPass.js', 'vendor/post/OutputPass.js', 'vendor/post/Pass.js', 'vendor/post/RenderPass.js', 'vendor/post/ShaderPass.js', 'vendor/post/UnrealBloomPass.js', 'vendor/saira.woff2', 'vendor/shaders/CopyShader.js', 'vendor/shaders/LuminosityHighPassShader.js', 'vendor/shaders/OutputShader.js', 'vendor/three-LICENSE.txt', 'vendor/three.core.min.js', 'vendor/three.module.min.js', 'vendor/x/Reflector.js', 'vendor/x/RoomEnvironment.js', 'web.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
const olds=async()=>(await caches.keys()).filter(x=>x.startsWith('gym-')&&x!=CACHE);
// Pages reload themselves (web.js fresh). Never reload them from here: iPhones get stuck half way. The old copy stays whole until a new page says it is up.
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('message',e=>{if(e.data=='clean')e.waitUntil(olds().then(l=>Promise.all(l.map(x=>caches.delete(x)))))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin)return;e.respondWith(caches.open(CACHE).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||caches.match(e.request)).then(r=>r||fetch(e.request)))});
