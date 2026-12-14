// Service worker du Suivi VO Villeneuve-Loubet
// Reçoit les notifications envoyées par Supabase (même page fermée, téléphone verrouillé)
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>{
  let d={};try{d=e.data?e.data.json():{};}catch(x){d={title:'Tableau des commandes Villeneuve',body:e.data?e.data.text():''};}
  e.waitUntil(self.registration.showNotification(d.title||'Tableau des commandes Villeneuve',{body:d.body||'',icon:'icon-192.png',badge:'icon-192.png',tag:d.tag||undefined,data:{url:d.url||'./'}}));
});
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  const url=(e.notification.data&&e.notification.data.url)||'./';
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{
    for(const c of l){if('focus' in c)return c.focus();}
    return self.clients.openWindow(url);
  }));
});
