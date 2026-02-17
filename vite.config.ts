import path from 'path';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
    dedupe: ['react', 'react-dom'],
  },
  build: {
    chunkSizeWarningLimit: 1200, // Increased limit for the larger vendor chunk
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            // Group React, Three.js, and their respective ecosystems into one chunk.
            // This is the definitive fix for the production race condition.
            if (
              id.includes('react') ||
              id.includes('react-dom') ||
              id.includes('three') ||
              id.includes('@react-three/fiber') ||
              id.includes('@react-three/drei')
            ) {
              return 'react-vendor';
            }
            // Keep other heavy libraries in their own chunks for better caching.
            if (id.includes('@apollo/client')) {
              return 'apollo-vendor';
            }
            if (id.includes('recharts')) {
              return 'recharts-vendor';
            }
            // All other node_modules go into a general vendor chunk.
            return 'vendor';
          }
        },
      },
    },
  },
});
