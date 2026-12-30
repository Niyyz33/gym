// Looks at one photo on the phone itself. Runs on its own thread and is thrown away afterwards, so the memory comes back.
import*as ort from'./ort.min.js';
let S,W,L;const from=async u=>{const r=await caches.match(new URL(u,import.meta.url).href).catch(()=>0)||await fetch(new URL(u,import.meta.url));if(!r.ok)throw Error(u+' '+r.status);return r};
async function load(){const[w,l,rt,m]=await Promise.all([from('words.bin').then(r=>r.arrayBuffer()),from('words.json').then(r=>r.json()),from('ort.wasm').then(r=>r.arrayBuffer()),from('eyes.onnx').then(r=>r.arrayBuffer())]);
 L=l;const q=new Int8Array(w);W=l.map((_,i)=>{const v=q.subarray(i*768,i*768+768),h=Math.hypot(...v);return[v,h]});
 ort.env.wasm.numThreads=1;ort.env.wasm.wasmBinary=rt;ort.env.wasm.wasmPaths={mjs:new URL('ort-wasm.js',import.meta.url).href};
 S=await ort.InferenceSession.create(new Uint8Array(m),{executionProviders:['wasm'],enableCpuMemArena:false})}
onmessage=async e=>{try{S||await load();const p=new Uint8ClampedArray(e.data),d=new Float32Array(3*50176);for(let i=0;i<50176;i++)for(let c=0;c<3;c++)d[c*50176+i]=p[i*4+c]/127.5-1;
 const o=await S.run({[S.inputNames[0]]:new ort.Tensor('float32',d,[1,3,224,224])},['pooler_output']),v=o.pooler_output.data,h=Math.hypot(...v);
 postMessage({r:W.map(([w,n],i)=>{let s=0;for(let j=0;j<768;j++)s+=w[j]*v[j];return{s:s/n/h,n:L[i][0],l:L[i][1]}}).sort((a,b)=>b.s-a.s).slice(0,8)})}catch(x){postMessage({err:String(x&&x.message||x)})}};
