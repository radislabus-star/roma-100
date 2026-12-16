'use strict';
const prefix='rominy-slova-'+self.registration.scope+'-';
const current=prefix+'1e5685925555f3';
const root=new URL(self.registration.scope);
// SHA-256 of each offline file. Reuse an existing response only when its bytes match.
const digests={
  "index.html": "d700e4c1d36924c9eb0211dc7bcd9ad79925572983a4c6b67de493931f3248b8",
  "mama.js": "e473debf1366316d16eed69db93b05a2b364cb9e6343e68793963448d6d3b102",
  "mama-pcm.js": "24336bda0012e66f03b027521b24fa1dcafe3af70e31f3ff2b20a3a739f3c13b",
  "tasks-ru.js": "553ff5d06b40f7d31c0c022364fb21aa84fbc133ee68a1d96680d2bb948fe6e7",
  "director.js": "b6ce0ab2ad32c78581010c95ee9c1eeff36a74ae8db2c4d7ed2c4c0e4314a3ae",
  "director.css": "4c89bfcc7e622c6b3c01cc6332fe7b6e7531dbaaf182c81520523292f5519d41",
  "director.html": "64595f2d63c51c43c30b57dd617e4233b08c4aa11c429c740872593d541b54cc",
  "director-audio.js": "7edc861252d7eb8115920210b4d8e74fd6045b3bddeec45c9529ae6439bc8f9c",
  "sounds.js": "758183bca681a94995b2d350a9afc33c42cf9276afc90babafced005157ed00a",
  "voice-ru.js": "f5ad752e165d42e4606448b307c65097a652018edc0fbdcd2c92f8bac98563fc",
  "Roma-Sea.html": "7f8541ae5460c737520aa274e1a9bf9e1cf9b1a1d12a3ac8b1e52f3030e27b18",
  "manifest.webmanifest": "fe7e21b78fffbcd1c9991660f889c9f2f89cf4003f4e523163ff9ba82a3cc7d7",
  "whale-192.png": "e2156f7e4e99919e17eb7409718f133ad760cf3c2e0072d6193eef00f35e4c2c",
  "whale-512.png": "3274edb638e00e83a68732d0154253d7593d143425a7b49547c1473c35e67dfc",
  "questions-ru.js": "196707ccd5cdc55899d9e2c84ee4098a47c0986dd7c04ad67ab8b15933bc3c12"
};
const files=Object.keys(digests);
async function matches(response,name){
  if(!response?.ok)return false;
  const bytes=await crypto.subtle.digest('SHA-256',await response.clone().arrayBuffer());
  return Array.from(new Uint8Array(bytes),b=>b.toString(16).padStart(2,'0')).join('')===digests[name];
}
async function installFile(cache,previous,name){
  const url=new URL(name,root);
  let response=await previous?.match(url);
  if(previous&&(name==='mama.js'||name==='mama-pcm.js')&&!await matches(response,name)){
    // Older games stored both arrays together. Read that copy even on a slow connection.
    const combined=await previous.match(new URL('mama.js',root));
    const text=combined?await combined.text():'';
    const split=text.indexOf('// For browsers without');
    if(split>0){
      response=new Response(name==='mama.js'?text.slice(0,split):text.slice(split),
        {headers:{'Content-Type':'text/javascript; charset=utf-8'}})
    }
  }
  if(!await matches(response,name)){
    response=await fetch(url);
    if(!await matches(response,name)){
      response=await fetch(url,{cache:'reload'});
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
    await Promise.all(files.map(name=>installFile(cache,previous,name)));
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
self.addEventListener('fetch',event=>{
  const u=new URL(event.request.url),name=local.get(u.pathname);
  if(event.request.method!=='GET'||u.origin!==root.origin||!name)return;
  event.respondWith((async()=>{
    const cache=await caches.open(current);
    const cached=await cache.match(new URL(name,root));
    if(cached)return cached;
    const reply=await fetch(event.request);
    if(reply.ok)await cache.put(new URL(name,root),reply.clone());
    return reply;
  })());
});
