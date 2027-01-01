// Receives the reminders sent by puphub-back, even when the app is closed, and words them.
// Served as is: the labels repeat those of src/shared/dayStep.ts (e2e/push.spec.ts checks it).
const titles = {
  BREAKFAST: 'Petit-déjeuner',
  LUNCH: 'Repas du midi',
  DINNER: 'Repas du soir',
  MORNING_WALK: 'Sortie du matin',
  WALK: 'Sortie',
  LAST_WALK: 'Dernière sortie',
  SOLITUDE_SESSION: 'Séance seul',
};
const typeTitles = { WALK: 'Sortie', MEAL: 'Repas', SOLITUDE: 'Séance seul' };

self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('push', (event) => {
  // A push must always show something, or the browser may withdraw the permission.
  const { type, titleCode, title, date, plannedTime, puppyName } = event.data?.json() ?? {};
  event.waitUntil(
    self.registration.showNotification(title || titles[titleCode] || typeTitles[type] || 'Rappel', {
      body: [puppyName, plannedTime && `prévu à ${plannedTime.slice(0, 5)}`].filter(Boolean).join(' · '),
      icon: '/icons/icon-192.png',
      // Android draws the status bar icon from the shape of this one.
      badge: '/icons/badge-96.png',
      tag: `${type}-${date}-${plannedTime}`,
    }),
  );
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(
    self.clients
      .matchAll({ type: 'window', includeUncontrolled: true })
      // An open app is only brought forward: reloading it would lose what is being typed.
      .then(([client]) => (client ? client.focus() : self.clients.openWindow('/day'))),
  );
});
