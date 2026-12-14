import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'prevent-private-data-bundling',
        generateBundle() {
          for (const id of this.getModuleIds()) {
            const normalized = id.replace(/\\/g, '/');
            if (/\/backend\//.test(normalized) || /\/src\/data\/mock[^/]*\.[cm]?[jt]sx?$/.test(normalized)) {
              this.error(`Data backend/mock tidak boleh masuk bundle frontend: ${id}`);
            }
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      fs: { deny: ['.env', '.env.*', '*.{crt,pem}', '**/tmp/**', '**/backend/**'] },
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : { ignored: ['**/tmp/**', '**/backend/**'] },
    },
  };
});
