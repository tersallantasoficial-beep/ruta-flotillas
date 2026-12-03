// Ruta Flotillas · service worker: solo muestra las notificaciones web push (no guarda la página en caché).
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("push", e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (x) { d = { cuerpo: e.data ? e.data.text() : "" }; }
  e.waitUntil(self.registration.showNotification(d.titulo || "Ruta Flotillas", {
    body: d.cuerpo || "", icon: "icono-192.png", badge: "icono-96.png", tag: d.tag || undefined,
    data: { url: d.url || "./" } }));
});
// al tocarla: abre (o enfoca) Ruta Flotillas en el cliente del aviso
self.addEventListener("notificationclick", e => {
  e.notification.close();
  const url = e.notification.data && e.notification.data.url || "./";
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(cs => {
    for (const c of cs) if ("focus" in c) { if ("navigate" in c) c.navigate(url); return c.focus(); }
    return self.clients.openWindow(url);
  }));
});
