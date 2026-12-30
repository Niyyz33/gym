// The home screen version, for phones without the installed iPhone app: opens with no signal, keeps the screen on, listens, saves copies.
let app;
const SR=window.SpeechRecognition||window.webkitSpeechRecognition,ios=/iPhone|iPad/.test(navigator.userAgent),installed=()=>navigator.standalone||matchMedia('(display-mode: standalone)').matches;
export function start(o){app=o;if(!SR)document.body.classList.add('nomic');
 if('serviceWorker'in navigator&&(location.protocol=='https:'||location.search.includes('offline')))fresh();navigator.storage?.persist?.();
 if(o.DB.ready||o.DB.sessions.length||new URLSearchParams(location.search).has('test'))return;
 // the home screen app and Safari keep separate data, so get it on the home screen before anything is typed in
 if(ios&&!installed()){const s=document.getElementById('sheet');s.hidden=false;s.innerHTML=`<h2>Put Gym on your home screen</h2><p>Do this first. Your workouts are saved inside the home screen app, not in Safari.</p><ol style="margin:0;padding-left:22px;display:grid;gap:10px"><li>Tap the Share button in Safari. It may be behind the three dots.</li><li>Scroll down and tap Add to Home Screen.</li><li>Tap Add, then open Gym from your home screen.</li></ol><button class="q" id="here">Use it here instead</button>`;document.getElementById('here').onclick=()=>o.setup()}
 else o.setup()}
// food photos and barcodes, loaded the first time they are used
export async function cam(w){try{(await import('./cam.js'))[w](app)}catch(e){console.error(e);app.toast('That needs the internet the first time')}}
/* new versions load by themselves: looked for every time the app is opened, and never swapped in while something is being typed or added */
function fresh(){const sw=navigator.serviceWorker,had=!!sw.controller,t0=Date.now();let reg,due=false;
 const calm=()=>document.getElementById('sheet').hidden&&!app.busy()&&!document.activeElement?.matches('input,textarea,select'),go=()=>{if(due&&calm()){due=false;location.reload()}};
 /* this page came from the version in charge, so older saved copies can go */if(sw.controller)sw.ready.then(r=>{if(r.active==sw.controller&&!r.waiting&&!r.installing)setTimeout(()=>{if(!due&&!r.installing&&!r.waiting)sw.controller?.postMessage('clean')},8000)});sw.addEventListener('controllerchange',()=>{if(!had)return;due=true;if(Date.now()-t0<15e3||document.hidden)go()});
 sw.register('sw.js').then(r=>reg=r).catch(()=>{});document.addEventListener('visibilitychange',()=>{if(document.hidden)return;go();reg?.update().catch(()=>{})})}
let rec=null;
export function listen(food){if(rec)return rec.stop();if(!SR)return app.toast('This phone cannot listen here');let words='',err='',quiet;rec=new SR();rec.lang='en-AU';rec.continuous=true;rec.interimResults=true;
 const wait=ms=>{clearTimeout(quiet);quiet=setTimeout(()=>rec?.stop(),ms)};rec.onstart=()=>{onNative({t:'voice',on:true});wait(10e3)};
 rec.onresult=e=>{words=[...e.results].map(r=>r[0].transcript).join(' ').trim();onNative({t:'voice',on:true,text:words});wait(food?4e3:3e3)};
 rec.onerror=e=>{err=e.error=='not-allowed'?'Allow the microphone for this app first':e.error=='aborted'||e.error=='no-speech'?'':'Could not listen. Type it instead'};
 rec.onend=()=>{clearTimeout(quiet);rec=null;onNative({t:'voice',on:false,end:true,...(words?{text:words}:{err:err||'Did not hear anything'})})};
 try{rec.start()}catch{rec=null;app.toast('Could not listen. Type it instead')}}
export async function copy(){const f=new File([JSON.stringify(app.DB)],'Gym backup.json',{type:'application/json'});try{if(navigator.canShare?.({files:[f]}))return await navigator.share({files:[f]})}catch(e){if(e.name=='AbortError')return}const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;a.click()}
// keep the screen on while a workout is running, so the rest timer can be seen
let lock=null;setInterval(async()=>{const on=app?.DB.active&&!document.hidden;if(on&&!lock)try{lock=await navigator.wakeLock?.request('screen');lock?.addEventListener('release',()=>lock=null)}catch{}else if(!on&&lock){lock.release();lock=null}},4000);
