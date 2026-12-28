// Keeps a complete copy of the game on the device and always opens that copy first, so it starts with no signal.
// Change the version to send out an update. Other games share this web address, so only touch this game's own copies.
const C='canyon-3',F=['index.html','three.min.js','world.js','jet.js','audio.js','fight.js','game.js','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
const FONT='https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@600;700&display=swap';
async function font(c){const r=await fetch(FONT,{mode:'cors'});if(!r.ok)return;const t=await r.clone().text();await c.put(FONT,r);await Promise.all([...t.matchAll(/url\((https:[^)]+)\)/g)].map(async m=>{const f=await fetch(m[1],{mode:'cors'});if(f.ok)await c.put(m[1],f)}))}
async function fill(){const c=await caches.open(C);await c.addAll(F.map(u=>new Request(u,{cache:'reload'})));await Promise.race([font(c).catch(()=>{}),new Promise(r=>setTimeout(r,5000))]);await c.put('saved',new Response('yes'))}
addEventListener('install',e=>e.waitUntil(fill().then(()=>skipWaiting())));
addEventListener('message',e=>{if(e.data==='fill')e.waitUntil(fill().catch(()=>{}))});
addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k!==C&&k.startsWith('canyon-'))await caches.delete(k);await clients.claim()})()));
addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;e.respondWith((async()=>{const c=await caches.open(C),here=new URL(q.url).origin===location.origin;
 const hit=q.mode==='navigate'?await c.match('index.html'):await c.match(q.url,{ignoreSearch:here});if(hit)return hit;
 try{return await fetch(q)}catch(err){return new Response('',{status:504})}})())});
