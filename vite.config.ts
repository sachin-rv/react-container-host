import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { federation } from '@module-federation/vite';


// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [
    react(),

    federation({
      name: 'container',

      remotes: {
        header: {
          type: 'module',
          name: 'header',
          entry: 'http://localhost:4001/remoteEntry.js',
          entryGlobalName: 'header',
          shareScope: 'default',
        },

        footer: {
          type: 'module',
          name: 'footer',
          entry: 'http://localhost:4002/remoteEntry.js',
          entryGlobalName: 'footer',
          shareScope: 'default',
        },

        product: {
          type: 'module',
          name: 'product',
          entry: 'http://localhost:4003/remoteEntry.js',
          entryGlobalName: 'product',
          shareScope: 'default',
        },
        cart: {
          type: 'module',
          name: 'cart',
          entry: 'http://localhost:4004/remoteEntry.js',
          entryGlobalName: 'cart',
          shareScope: 'default',
        },
      },

      dts: {
        consumeTypes: false, // Stops the host from trying to download @mf-types.zip
      },
      shared: {
        react: { singleton: true },
        'react-dom': { singleton: true },
        'react-router': { singleton: true },
        'react-router-dom': {
          singleton: true,
        },
        'react-redux': {
          singleton: true,
        },
        '@reduxjs/toolkit': {
          singleton: true,
        },
        '@shop/shared-state': {
          singleton: true,
        },
      },
    }),
  ],
  resolve: {
    dedupe: ['react', 'react-dom', 'react-router-dom'],
  },

  server: {
    port: 4000,
    strictPort: true,
  },
})
