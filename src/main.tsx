import '@fontsource-variable/outfit';
import { MutationCache, QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter } from 'react-router';
import { RouterProvider } from 'react-router/dom';
import { ApiError } from './api/client';
import './index.css';
import { routes } from './routes';
import { Snackbars } from './shared/snackbar/Snackbars';
import { showSnack } from './shared/snackbar/store';

const router = createBrowserRouter(routes);

const queryClient = new QueryClient({
  // Confirms the changes whose form closes once they are saved.
  mutationCache: new MutationCache({
    onSuccess: (_data, _variables, _context, mutation) => {
      const message = mutation.meta?.success;
      if (typeof message === 'string') showSnack({ tone: 'success', text: message });
    },
  }),
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      // A client error (no puppy yet, not signed in…) will not fix itself.
      retry: (failureCount, error) => !(error instanceof ApiError && error.status < 500) && failureCount < 2,
    },
  },
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
      <Snackbars />
    </QueryClientProvider>
  </StrictMode>,
);
