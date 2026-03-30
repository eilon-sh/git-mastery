import VitePluginPrettier from 'vite-plugin-prettier';
import solidPlugin from 'vite-plugin-solid';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [
    solidPlugin(),
    VitePluginPrettier({
      singleQuote: true,
      semi: true,
      tabWidth: 2,
      useTabs: false,
      ignore: ['dist/**'],
    }),
  ],
  resolve: {
    tsconfigPaths: true,
  },
  server: {
    port: 3000,
    open: true,
  },
  build: {
    target: 'esnext',
  },
});
