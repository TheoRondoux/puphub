/**
 * Self-contained build of the app, published as a shareable preview page.
 * No service worker or server is available there, so `fetch` answers from the
 * mock handlers, and the router keeps the location in memory.
 */
import '@fontsource-variable/outfit';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { getResponse } from 'msw';
import { StrictMode, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { MemoryRouter } from 'react-router';
import { App } from '../src/App';
import { Modal } from '@/shared/components/ui/Modal';
import '../src/index.css';
import { formatDate } from '@/shared/lib/format';
import { handlers } from '@/mocks/handlers';
import { changelog } from './changelog';

const networkFetch = window.fetch.bind(window);
window.fetch = async (input, init) => {
  const request =
    input instanceof Request ? input : new Request(new URL(input, window.location.href), init);
  return (await getResponse(handlers, request)) ?? networkFetch(input, init);
};

function PreviewBar() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 bg-caramel px-4 py-2 text-sm font-bold">
      <span>Aperçu · données fictives, remises à zéro au rechargement</span>
      <button type="button" onClick={() => setIsOpen(true)} className="underline">
        Voir les modifications
      </button>
      {isOpen && (
        <Modal title="Modifications" onClose={() => setIsOpen(false)}>
          {changelog.map((entry) => (
            <section key={entry.title}>
              <h3 className="font-extrabold">{entry.title}</h3>
              <p className="text-sm">{formatDate(entry.date)}</p>
              <ul className="mt-1 list-disc pl-5">
                {entry.changes.map((change) => (
                  <li key={change}>{change}</li>
                ))}
              </ul>
            </section>
          ))}
        </Modal>
      )}
    </div>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={new QueryClient()}>
      <PreviewBar />
      <MemoryRouter>
        <App />
      </MemoryRouter>
    </QueryClientProvider>
  </StrictMode>,
);
