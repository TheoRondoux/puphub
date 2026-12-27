import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';
import { defineConfig, loadEnv } from 'vite';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  return {
    resolve: {
      alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
    },
    plugins: [react(), tailwindcss()],
    server: {
      proxy: {
        // Locally there is no Authelia in front of the API: the proxy names the account itself.
        '/api': {
          target: env.API_URL || 'http://127.0.0.1:8080',
          headers: { 'Remote-User': env.DEV_REMOTE_USER || 'dev' },
        },
      },
    },
  };
});
