import { resolve } from 'path';
import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        tie: resolve(import.meta.dirname, 'tie/index.html'),
        polypary: resolve(import.meta.dirname, 'polypary/index.html'),
        bo: resolve(import.meta.dirname, 'bo/index.html'),
        goblin: resolve(import.meta.dirname, 'goblin/index.html'),
      },
    },
  },
});
