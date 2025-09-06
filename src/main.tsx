import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'react-hot-toast';
import { store } from './store';
import { bootstrapAuthSession } from './auth/bootstrapAuthSession';
import { App } from './App';

import './index.css';

import { applyTheme, getInitialTheme } from './common/theme';
applyTheme(getInitialTheme());

const qc = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
    mutations: {
      retry: 0,
    },
  },
});

const container = document.getElementById('root') as HTMLElement;
const root = createRoot(container);

bootstrapAuthSession(store.dispatch, qc);

root.render(
  <Provider store={store}>
    <QueryClientProvider client={qc}>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3500,
        }}
      />
      <App />
    </QueryClientProvider>
  </Provider>
);
