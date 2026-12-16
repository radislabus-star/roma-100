'use strict';
const prefix='rominy-slova-'+self.registration.scope+'-';
const current=prefix+'09da3b70171169';
const root=new URL(self.registration.scope);
const files=["index.html", "mama.js", "director.js", "director.css", "director.html", "director-audio.js", "sounds.js", "voice-ru.js", "Roma-Sea.html", "manifest.webmanifest", "whale-192.png", "whale-512.png"];
const local=new Map(files.map(name=>[new URL(name,root).pathname,name]));
local.set(root.pathname,'index.html');
local.set(new URL('mama.html',root).pathname,'index.html');
local.set(new URL('world.html',root).pathname,'index.html');
local.set(new URL('sound.html',root).pathname,'index.html');
local.set(new URL('welcome.html',root).pathname,'index.html');
local.set(new URL('voice.html',root).pathname,'index.html');
local.set(new URL('play.html',root).pathname,'index.html');
local.set(new URL('start.html',root).pathname,'index.html');
self.addEventListener('install',event=>{
  event.waitUntil((async()=>{
    const cache=await caches.open(current);
    await cache.addAll(files.map(n=>new Request(new URL(n,root),{cache:'reload'})));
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
