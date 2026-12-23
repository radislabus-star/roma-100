'use strict';
const prefix='rominy-slova-'+self.registration.scope+'-';
const current=prefix+'65dfc5e448f187';
const root=new URL(self.registration.scope);
// SHA-256 of each offline file. Reuse an existing response only when its bytes match.
const digests={
  "index.html": "6386f72753faca192f4e2b3d0b0918c5ae0cf7ff64e431a1a5b453acd95eca12",
  "mama.js": "e473debf1366316d16eed69db93b05a2b364cb9e6343e68793963448d6d3b102",
  "tasks-ru.js": "553ff5d06b40f7d31c0c022364fb21aa84fbc133ee68a1d96680d2bb948fe6e7",
  "director.js": "b6ce0ab2ad32c78581010c95ee9c1eeff36a74ae8db2c4d7ed2c4c0e4314a3ae",
  "director.css": "4c89bfcc7e622c6b3c01cc6332fe7b6e7531dbaaf182c81520523292f5519d41",
  "director.html": "64595f2d63c51c43c30b57dd617e4233b08c4aa11c429c740872593d541b54cc",
  "director-audio.js": "7edc861252d7eb8115920210b4d8e74fd6045b3bddeec45c9529ae6439bc8f9c",
  "sounds.js": "d0ac235c42e8050bc46453cbf5af55be4ad7b1ec4b40ec5987c828519d0ead82",
  "voice-ru.js": "f5ad752e165d42e4606448b307c65097a652018edc0fbdcd2c92f8bac98563fc",
  "Roma-Sea.html": "7f8541ae5460c737520aa274e1a9bf9e1cf9b1a1d12a3ac8b1e52f3030e27b18",
  "manifest.webmanifest": "7fa8bd58c0cc4043bdc916078916cca1c82a97e62e0b959aa3725f26d6791643",
  "whale-192.png": "e2156f7e4e99919e17eb7409718f133ad760cf3c2e0072d6193eef00f35e4c2c",
  "whale-512.png": "3274edb638e00e83a68732d0154253d7593d143425a7b49547c1473c35e67dfc",
  "questions-ru.js": "196707ccd5cdc55899d9e2c84ee4098a47c0986dd7c04ad67ab8b15933bc3c12",
  "audio/01.mp3": "b543dbd2652b50d20aaeb536d549271d39a7ffc34245216762be13371a010c7d",
  "audio/02.mp3": "58b22460ef33774a302fb73f22dc6b2b79ce593327e187ad4124775140a92825",
  "audio/03.mp3": "bdaa806d4ad66fd2d2bacdb39309d5c92a2d6d31d4128a0a4e5c526d920ed8d2",
  "audio/04.mp3": "f9cec26dacd75272ad6e00abb817b8e56f1f4621924fb1a347e9f0e801a32438",
  "audio/05.mp3": "96af193c4939aa9a3f3fcf8799ade8d854a4a2da4a1d3c6e8228b396fcc11ef6",
  "audio/06.mp3": "aaacaf2b1e225ad07f4fc499396733add779c5b7b3afd0a3118c2e0d7e2808ac",
  "audio/07.mp3": "a6c8b47b0bb4062c1b8731008110290525b800d92e5dfc78c3882f8332c05407",
  "audio/08.mp3": "d95cb355f7cf39d5ed576d276b3752151fafef68383c377e6501be8e292bee63",
  "audio/09.mp3": "972c33c89d4fa80d0e893f01da3d83f376cd29bfca5d085b23bdb0724b95cbde",
  "audio/10.mp3": "f07d4a176c48bcf0e0da20d4c1296fcfdba4963922d7867ee4beb097c85dd186",
  "audio/11.mp3": "e232b1065e8676fe542a04be680d02e9661f089d0ac706aa46f1d7fa2e1385c2",
  "audio/12.mp3": "fa3bbe5ac6397f6a2df054a0b35d549d2401e16a31e3a727b2776735539188f1",
  "audio/13.mp3": "92d5c64f34dc2b37e80a07e2ce22b1768332feb191f70007eee3f9a4b840371c",
  "audio/14.mp3": "4b753f656fadc1accb1f7d1f85e433b95c688ff00660a8f829e23035c4c0c491",
  "audio/15.mp3": "b130fbb9262344455973a1897b7c73e4d620734610e0555dc3036caf45f780b4",
  "islands.js": "84bedc0bf8f4607f864656025d6992db56a0ccc82644926159eed858a6016b57",
  "islands.css": "fef9c8a9f84a39f8a82ec5fc09beed6648fa8b033f9339b052da2963a0f4c338",
  "islands-voice.js": "c2ce6c82195436893a1df6ed860a49a06221f64094e1018f63e500b01b86106f",
  "adventures.js": "4cac668e5bae3f297ec6b35a33cd00c657d217b9f21e6a5a4304639db95eebac",
  "adventures.css": "127af0d8d4858af4e5cc291956514e69d957c77d000814aabc5137b304e0550c",
  "aquarium.js": "a3c3fd06ba5925d8b506cfa1eead242e8ee79e1cb0d40d13b486ba9cc7b8d2e8",
  "aquarium.css": "c67e6678cbbe648362c6b3708356b7d588ebedf5644f07dc049c3831822ff42b",
  "journey.js": "4286791307aa8d7018b655c45d229db6f563065a182a24f92273bb43865ad8de",
  "journey.css": "74ac0bda073610e63abca99fdebabaabda017772f4e539b496ad53b6b95c7e75",
  "adventure-voice.js": "967707c9ecd09114f0134ad6164b0e90aa0208e9fc1b8fb5a1970b39d69e6bb1",
  "discover.js": "0f95069bd12f968e9aa1d0c3456f8ab401b12c061e60d621b666c29555277354",
  "discover.css": "7117d07befd8db0c63f050e77bf12775795d35f450390661e96c4b4c348818dd"
};
const files=Object.keys(digests);
async function matches(response,name){
  if(!response?.ok)return false;
  const bytes=await crypto.subtle.digest('SHA-256',await response.clone().arrayBuffer());
  return Array.from(new Uint8Array(bytes),b=>b.toString(16).padStart(2,'0')).join('')===digests[name];
}
// Safari may first ask for only two bytes. A cached full file is always a 200
// response, so construct a partial response without replacing the stored copy.
async function audioPart(full,range){
 if(!range)return full;
 const part=/^bytes=(\d*)-(\d*)$/i.exec(range.trim());
 if(!part||(!part[1]&&!part[2]))return full;
 const data=await full.arrayBuffer(),size=data.byteLength;
 const first=part[1]?Number(part[1]):Math.max(0,size-Number(part[2]));
 const last=part[1]&&part[2]?Math.min(size-1,Number(part[2])):size-1;
 if(first>last||first>=size)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+size}});
 return new Response(data.slice(first,last+1),{status:206,headers:{
  'Content-Type':'audio/mpeg','Accept-Ranges':'bytes','Content-Length':String(last-first+1),
  'Content-Range':'bytes '+first+'-'+last+'/'+size
 }})
}
async function installFile(cache,previous,name){
  const url=new URL(name,root);
  let response=await previous?.match(url);
  if(!await matches(response,name)){
    response=await fetch(url,{cache:'force-cache'});
    if(!await matches(response,name)){
      // Some mobile HTTP caches and CDN edges may still return the old
      // response. Fetch the exact revision and store under the normal URL.
      const fresh=new URL(url);
      fresh.searchParams.set('rev',digests[name].slice(0,16));
      response=await fetch(fresh,{cache:'no-store'});
      if(!await matches(response,name))throw new Error('Incomplete game update: '+name);
    }
  }
  await cache.put(url,response)
}
const local=new Map(files.map(name=>[new URL(name,root).pathname,name]));
local.set(root.pathname,'index.html');
local.set(new URL('world.html',root).pathname,'index.html');
local.set(new URL('sound.html',root).pathname,'index.html');
local.set(new URL('welcome.html',root).pathname,'index.html');
local.set(new URL('voice.html',root).pathname,'index.html');
local.set(new URL('play.html',root).pathname,'index.html');
local.set(new URL('start.html',root).pathname,'index.html');
self.addEventListener('install',event=>{
  event.waitUntil((async()=>{
    const cache=await caches.open(current);
    const old=(await caches.keys()).reverse().find(k=>k.startsWith(prefix)&&k!==current);
    const previous=old?await caches.open(old):null;
    // Bound the number of large audio files decoded and hashed at once.
    const pending=files.slice();
    await Promise.all(Array.from({length:4},async()=>{
      while(pending.length)await installFile(cache,previous,pending.shift());
    }));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    await self.clients.claim();
    for(const k of await caches.keys()){
      if(k.startsWith(prefix)&&k!==current)await caches.delete(k);
    }
  })());
});
// update.html is intentionally outside the offline routing table. An old
// controller can serve the old index for *any* query string on the home URL.
self.addEventListener('message',event=>{
  if(event.data==='roma:check-islands'&&event.ports[0]){
    event.ports[0].postMessage({type:'roma:islands-ready',build:digests['index.html']})
  }
});
self.addEventListener('fetch',event=>{
  const u=new URL(event.request.url),name=local.get(u.pathname);
  if(event.request.method!=='GET'||u.origin!==root.origin||!name)return;
  event.respondWith((async()=>{
    const cache=await caches.open(current);
    const cached=await cache.match(new URL(name,root));
    if(cached)return name.startsWith('audio/')?audioPart(cached,event.request.headers.get('Range')):cached;
    const reply=await fetch(event.request);
    if(reply.status===200)await cache.put(new URL(name,root),reply.clone());
    return reply;
  })());
});
