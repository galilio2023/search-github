import path from 'path';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
    // This is a great safeguard against version conflicts.
    dedupe: ['react', 'react-dom'],
  },
  build: {
    chunkSizeWarningLimit: 1000, // Increased limit for the larger vendor chunk
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            // Group React and its ecosystem (Three.js libraries) into one chunk.
            // This is the definitive fix for the production race condition.
            if (
              id.includes('react') ||
              id.includes('react-dom') ||
              id.includes('@react-three/fiber') ||
              id.includes('@react-three/drei')
            ) {
              return 'react-vendor';
            }
            // Keep other heavy libraries in their own chunks for better caching.
            if (id.includes('three')) {
              return 'three-vendor';
            }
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
