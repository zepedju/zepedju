/* AutoPlac service worker – prima push notifikacije i otvara oglas na klik. Stavi ga u isti folder kao index.html. */
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("push",e=>{let d={};try{d=e.data?e.data.json():{}}catch(_){d={body:e.data&&e.data.text()}}
  e.waitUntil(self.registration.showNotification(d.title||"AutoPlac",{body:d.body||"",icon:d.icon||"favicon-192.png",image:d.image||undefined,tag:d.tag||undefined,data:{url:d.url||"./"}}))});
self.addEventListener("notificationclick",e=>{e.notification.close();const url=new URL((e.notification.data&&e.notification.data.url)||"./",self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({type:"window",includeUncontrolled:true}).then(ws=>{for(const w of ws){if("focus" in w){w.navigate?w.navigate(url).catch(()=>{}):0;return w.focus()}}return self.clients.openWindow(url)}))});
